import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto text-center py-24 px-4">
      <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#A87316]">Lỗi 404</p>
      <h1 className="mb-3 text-3xl font-extrabold text-[#0B1F3A] sm:text-4xl">
        Không Tìm Thấy Trang
      </h1>
      <p className="text-slate-600 mb-6 text-sm sm:text-base">
        Trang bạn đang tìm không tồn tại hoặc nội dung hiện đang được tạm ẩn.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="brand-cta-blue rounded-xl px-5 py-2.5 text-sm"
        >
          Về trang chủ
        </Link>
        <Link
          href="/khoa-hoc"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#0B1F3A] transition hover:border-[#123F73]"
        >
          Xem khóa học
        </Link>
      </div>
    </div>
  );
}
