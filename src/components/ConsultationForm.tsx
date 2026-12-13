'use client';

import { useState } from 'react';
import { toTelHref } from '@/lib/format';
import type { SiteSettings } from '@/types';

interface ConsultationFormProps {
  settings: SiteSettings;
  defaultArea?: string;
  defaultLicenseClass?: string;
  heading?: string;
}

export default function ConsultationForm({
  settings,
  defaultArea = 'Biên Hòa',
  defaultLicenseClass = 'B',
  heading = 'Đăng ký nhận tư vấn học lái xe',
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [licenseClass, setLicenseClass] = useState(defaultLicenseClass);
  const [area, setArea] = useState(defaultArea);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, phone, licenseClass, area, note }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Gửi thông tin thất bại.');
      }
      setStatus('success');
      setFullName('');
      setPhone('');
      setNote('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Vui lòng gọi trực tiếp ${settings.phone} để được hỗ trợ nhanh.`
      );
    }
  };

  return (
    <div className="brand-panel p-6 sm:p-8">
      <h2 className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl">{heading}</h2>
      <p className="text-sm text-slate-600 mt-1.5">
        Để lại số điện thoại, <strong>Trân Đặng</strong> sẽ gọi lại tư vấn lịch học, hồ sơ và học phí rõ ràng cho bạn.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="consult-name" className="block text-sm font-semibold text-slate-700 mb-1">
              Họ và tên <span className="text-red-600">*</span>
            </label>
            <input
              id="consult-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Văn An"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8C568]"
            />
          </div>
          <div>
            <label htmlFor="consult-phone" className="block text-sm font-semibold text-slate-700 mb-1">
              Số điện thoại / Zalo <span className="text-red-600">*</span>
            </label>
            <input
              id="consult-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ví dụ: 0908 xxx xxx"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8C568]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="consult-class" className="block text-sm font-semibold text-slate-700 mb-1">
              Hạng bằng quan tâm
            </label>
            <select
              id="consult-class"
              value={licenseClass}
              onChange={(e) => setLicenseClass(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8C568]"
            >
              <option value="B">Bằng B (Ô tô số tự động / số sàn)</option>
              <option value="C1">Bằng C1 (Xe tải đến 7.5 tấn)</option>
              <option value="C">Bằng C (Xe tải nặng trên 7.5 tấn)</option>
              <option value="Chưa rõ">Chưa rõ – Cần thầy tư vấn thêm</option>
            </select>
          </div>
          <div>
            <label htmlFor="consult-area" className="block text-sm font-semibold text-slate-700 mb-1">
              Khu vực của bạn
            </label>
            <select
              id="consult-area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8C568]"
            >
              <option value="Biên Hòa">TP. Biên Hòa</option>
              <option value="Long Thành">Huyện Long Thành</option>
              <option value="Nhơn Trạch">Huyện Nhơn Trạch</option>
              <option value="Đồng Nai">Khu vực khác tại Đồng Nai</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="consult-note" className="block text-sm font-semibold text-slate-700 mb-1">
            Nhu cầu hoặc khung giờ rảnh (không bắt buộc)
          </label>
          <textarea
            id="consult-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ví dụ: Em rảnh cuối tuần, muốn hỏi lịch khai giảng tháng này..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8C568]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="brand-cta-blue rounded-xl px-6 py-3 text-sm transition disabled:opacity-60"
          >
            {status === 'submitting' ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}
          </button>
          <a
            href={toTelHref(settings.phone)}
            className="brand-cta-gold rounded-xl px-5 py-3 text-sm"
          >
            Gọi nhanh: {settings.phone}
          </a>
        </div>

        {status === 'success' && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
            Đã ghi nhận thông tin! Trân Đặng sẽ liên hệ bạn sớm nhất. Nếu cần gấp, bạn có thể gọi trực tiếp{' '}
            <a href={toTelHref(settings.phone)} className="font-bold underline">
              {settings.phone}
            </a>
            .
          </div>
        )}

        {status === 'error' && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
            {errorMsg}
          </div>
        )}
      </form>
    </div>
  );
}
