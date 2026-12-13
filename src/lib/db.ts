import { promises as fs } from 'node:fs';
import path from 'node:path';
import { MongoClient, type Db } from 'mongodb';
import { SEED_COURSES, SEED_EXPERIENCES, SEED_SITE_SETTINGS } from '@/lib/seed-data';
import { slugify } from '@/lib/format';
import type {
  ConsultationSubmission,
  Course,
  Experience,
  SiteSettings,
} from '@/types';

interface LocalDatabase {
  courses: Course[];
  experiences: Experience[];
  settings: SiteSettings;
  consultations: ConsultationSubmission[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

declare global {
  // eslint-disable-next-line no-var
  var _tdMongoClientPromise: Promise<MongoClient> | undefined;
  // eslint-disable-next-line no-var
  var _tdWriteQueue: Promise<void> | undefined;
}

function getMongoConfig(): { uri: string; dbName: string } | null {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    if (process.env.VERCEL) {
      throw new Error('MONGODB_URI must be configured in the Vercel environment.');
    }
    return null;
  }

  let uriDbName = '';
  try {
    uriDbName = decodeURIComponent(new URL(uri).pathname.replace(/^\/+|\/+$/g, ''));
  } catch {
    throw new Error('MONGODB_URI must be a valid MongoDB connection URI.');
  }

  const dbName = process.env.MONGODB_DB_NAME?.trim() || uriDbName;
  if (!dbName) {
    throw new Error('Set MONGODB_DB_NAME or include a database name in MONGODB_URI.');
  }

  return { uri, dbName };
}

async function getMongoDb(): Promise<Db | null> {
  const cfg = getMongoConfig();
  if (!cfg) return null;

  if (!globalThis._tdMongoClientPromise) {
    const client = new MongoClient(cfg.uri);
    globalThis._tdMongoClientPromise = client.connect();
  }
  const client = await globalThis._tdMongoClientPromise;
  return client.db(cfg.dbName);
}

function createInitialDb(): LocalDatabase {
  return {
    courses: SEED_COURSES.map((c) => ({ ...c })),
    experiences: SEED_EXPERIENCES.map((e) => ({ ...e })),
    settings: { ...SEED_SITE_SETTINGS },
    consultations: [],
  };
}

async function ensureLocalDbFile(): Promise<LocalDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<LocalDatabase>;
    return {
      courses: Array.isArray(parsed.courses) ? parsed.courses : SEED_COURSES,
      experiences: Array.isArray(parsed.experiences) ? parsed.experiences : SEED_EXPERIENCES,
      settings: parsed.settings ? { ...SEED_SITE_SETTINGS, ...parsed.settings } : SEED_SITE_SETTINGS,
      consultations: Array.isArray(parsed.consultations) ? parsed.consultations : [],
    };
  } catch {
    const initial = createInitialDb();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
}

async function writeLocalDb(db: LocalDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpFile = `${DB_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  await fs.rename(tmpFile, DB_FILE);
}

async function withLocalWriteLock<T>(fn: (db: LocalDatabase) => Promise<T>): Promise<T> {
  const prev = globalThis._tdWriteQueue ?? Promise.resolve();
  let release!: () => void;
  const next = new Promise<void>((resolve) => {
    release = resolve;
  });
  globalThis._tdWriteQueue = prev.then(() => next);
  await prev;

  try {
    const db = await ensureLocalDbFile();
    const result = await fn(db);
    await writeLocalDb(db);
    return result;
  } finally {
    release();
  }
}

async function ensureMongoSeeded(mongoDb: Db): Promise<void> {
  const coursesCol = mongoDb.collection<Course>('courses');
  if ((await coursesCol.countDocuments()) === 0) {
    await coursesCol.insertMany(SEED_COURSES);
  }
  const expCol = mongoDb.collection<Experience>('experiences');
  if ((await expCol.countDocuments()) === 0) {
    await expCol.insertMany(SEED_EXPERIENCES);
  }
  const settingsCol = mongoDb.collection<SiteSettings & { _key: string }>('site_settings');
  const existing = await settingsCol.findOne({ _key: 'default' });
  if (!existing) {
    await settingsCol.insertOne({ _key: 'default', ...SEED_SITE_SETTINGS });
  }
}

function stripMongoId<T extends Record<string, unknown>>(doc: T): Omit<T, '_id' | '_key'> {
  const { _id, _key, ...rest } = doc;
  void _id;
  void _key;
  return rest;
}

// ---------- SITE SETTINGS ----------

export async function getSiteSettings(): Promise<SiteSettings> {
  const mongoDb = await getMongoDb();
  if (mongoDb) {
    await ensureMongoSeeded(mongoDb);
    const doc = await mongoDb.collection('site_settings').findOne({ _key: 'default' });
    if (doc) {
      return { ...SEED_SITE_SETTINGS, ...(stripMongoId(doc) as Partial<SiteSettings>) };
    }
  }
  const local = await ensureLocalDbFile();
  return local.settings;
}

export async function updateSiteSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const nextSettings: SiteSettings = {
    ...(await getSiteSettings()),
    ...patch,
    updatedAt: new Date().toISOString(),
  };

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    await mongoDb.collection('site_settings').updateOne(
      { _key: 'default' },
      { $set: { _key: 'default', ...nextSettings } },
      { upsert: true }
    );
    return nextSettings;
  }

  return withLocalWriteLock(async (db) => {
    db.settings = nextSettings;
    return nextSettings;
  });
}

// ---------- COURSES ----------

export async function getCourses(options?: { publishedOnly?: boolean }): Promise<Course[]> {
  const publishedOnly = options?.publishedOnly ?? false;
  const mongoDb = await getMongoDb();

  let list: Course[];
  if (mongoDb) {
    await ensureMongoSeeded(mongoDb);
    const filter = publishedOnly ? { isPublished: true } : {};
    const rows = await mongoDb
      .collection<Course>('courses')
      .find(filter)
      .sort({ sortOrder: 1, createdAt: 1 })
      .toArray();
    list = rows.map((row) => stripMongoId(row as unknown as Record<string, unknown>) as unknown as Course);
  } else {
    const local = await ensureLocalDbFile();
    list = local.courses
      .filter((c) => (publishedOnly ? c.isPublished : true))
      .sort((a, b) => a.sortOrder - b.sortOrder || a.createdAt.localeCompare(b.createdAt));
  }

  return list;
}

export async function getCourseBySlug(slug: string, options?: { publishedOnly?: boolean }): Promise<Course | null> {
  const courses = await getCourses(options);
  return courses.find((c) => c.slug === slug) ?? null;
}

export async function getCourseById(id: string): Promise<Course | null> {
  const courses = await getCourses({ publishedOnly: false });
  return courses.find((c) => c.id === id) ?? null;
}

export async function createCourse(
  input: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Course> {
  const now = new Date().toISOString();
  const baseSlug = slugify(input.slug || input.title) || `khoa-hoc-${Date.now()}`;
  const existing = await getCourses({ publishedOnly: false });

  let uniqueSlug = baseSlug;
  let counter = 2;
  while (existing.some((c) => c.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const course: Course = {
    ...input,
    id: `course-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    slug: uniqueSlug,
    createdAt: now,
    updatedAt: now,
  };

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    await mongoDb.collection<Course>('courses').insertOne(course);
    return course;
  }

  return withLocalWriteLock(async (db) => {
    db.courses.push(course);
    return course;
  });
}

export async function updateCourse(id: string, patch: Partial<Course>): Promise<Course | null> {
  const current = await getCourseById(id);
  if (!current) return null;

  const existing = await getCourses({ publishedOnly: false });
  let nextSlug = patch.slug !== undefined ? slugify(patch.slug) || current.slug : current.slug;
  if (nextSlug !== current.slug && existing.some((c) => c.id !== id && c.slug === nextSlug)) {
    nextSlug = `${nextSlug}-${Date.now().toString().slice(-4)}`;
  }

  const updated: Course = {
    ...current,
    ...patch,
    id: current.id,
    slug: nextSlug,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  };

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    await mongoDb.collection<Course>('courses').updateOne({ id }, { $set: updated });
    return updated;
  }

  return withLocalWriteLock(async (db) => {
    const idx = db.courses.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    db.courses[idx] = updated;
    return updated;
  });
}

export async function deleteCourse(id: string): Promise<boolean> {
  const mongoDb = await getMongoDb();
  if (mongoDb) {
    const res = await mongoDb.collection<Course>('courses').deleteOne({ id });
    return res.deletedCount > 0;
  }

  return withLocalWriteLock(async (db) => {
    const before = db.courses.length;
    db.courses = db.courses.filter((c) => c.id !== id);
    return db.courses.length < before;
  });
}

// ---------- EXPERIENCES (ARTICLES) ----------

export async function getExperiences(options?: { publishedOnly?: boolean }): Promise<Experience[]> {
  const publishedOnly = options?.publishedOnly ?? false;
  const mongoDb = await getMongoDb();

  let list: Experience[];
  if (mongoDb) {
    await ensureMongoSeeded(mongoDb);
    const filter = publishedOnly ? { isPublished: true } : {};
    const rows = await mongoDb
      .collection<Experience>('experiences')
      .find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .toArray();
    list = rows.map(
      (row) => stripMongoId(row as unknown as Record<string, unknown>) as unknown as Experience
    );
  } else {
    const local = await ensureLocalDbFile();
    list = local.experiences
      .filter((e) => (publishedOnly ? e.isPublished : true))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.createdAt.localeCompare(a.createdAt));
  }

  return list;
}

export async function getExperienceBySlug(
  slug: string,
  options?: { publishedOnly?: boolean }
): Promise<Experience | null> {
  const items = await getExperiences(options);
  return items.find((e) => e.slug === slug) ?? null;
}

export async function getExperienceById(id: string): Promise<Experience | null> {
  const items = await getExperiences({ publishedOnly: false });
  return items.find((e) => e.id === id) ?? null;
}

export async function createExperience(
  input: Omit<Experience, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Experience> {
  const now = new Date().toISOString();
  const baseSlug = slugify(input.slug || input.title) || `kinh-nghiem-${Date.now()}`;
  const existing = await getExperiences({ publishedOnly: false });

  let uniqueSlug = baseSlug;
  let counter = 2;
  while (existing.some((e) => e.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${counter++}`;
  }

  const item: Experience = {
    ...input,
    id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    slug: uniqueSlug,
    createdAt: now,
    updatedAt: now,
  };

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    await mongoDb.collection<Experience>('experiences').insertOne(item);
    return item;
  }

  return withLocalWriteLock(async (db) => {
    db.experiences.push(item);
    return item;
  });
}

export async function updateExperience(
  id: string,
  patch: Partial<Experience>
): Promise<Experience | null> {
  const current = await getExperienceById(id);
  if (!current) return null;

  const existing = await getExperiences({ publishedOnly: false });
  let nextSlug = patch.slug !== undefined ? slugify(patch.slug) || current.slug : current.slug;
  if (nextSlug !== current.slug && existing.some((e) => e.id !== id && e.slug === nextSlug)) {
    nextSlug = `${nextSlug}-${Date.now().toString().slice(-4)}`;
  }

  const updated: Experience = {
    ...current,
    ...patch,
    id: current.id,
    slug: nextSlug,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  };

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    await mongoDb.collection<Experience>('experiences').updateOne({ id }, { $set: updated });
    return updated;
  }

  return withLocalWriteLock(async (db) => {
    const idx = db.experiences.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    db.experiences[idx] = updated;
    return updated;
  });
}

export async function deleteExperience(id: string): Promise<boolean> {
  const mongoDb = await getMongoDb();
  if (mongoDb) {
    const res = await mongoDb.collection<Experience>('experiences').deleteOne({ id });
    return res.deletedCount > 0;
  }

  return withLocalWriteLock(async (db) => {
    const before = db.experiences.length;
    db.experiences = db.experiences.filter((e) => e.id !== id);
    return db.experiences.length < before;
  });
}

// ---------- STATS & CONSULTATION ----------

export async function getAdminStats() {
  const [courses, experiences] = await Promise.all([
    getCourses({ publishedOnly: false }),
    getExperiences({ publishedOnly: false }),
  ]);

  return {
    totalCourses: courses.length,
    publishedCourses: courses.filter((c) => c.isPublished).length,
    hiddenCourses: courses.filter((c) => !c.isPublished).length,
    totalExperiences: experiences.length,
    publishedExperiences: experiences.filter((e) => e.isPublished).length,
    draftExperiences: experiences.filter((e) => !e.isPublished).length,
  };
}

export async function saveConsultation(
  input: Omit<ConsultationSubmission, 'id' | 'createdAt'>
): Promise<ConsultationSubmission> {
  const entry: ConsultationSubmission = {
    ...input,
    id: `consult-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };

  const mongoDb = await getMongoDb();
  if (mongoDb) {
    await mongoDb.collection<ConsultationSubmission>('consultations').insertOne(entry);
    return entry;
  }

  return withLocalWriteLock(async (db) => {
    db.consultations.unshift(entry);
    db.consultations = db.consultations.slice(0, 200);
    return entry;
  });
}
