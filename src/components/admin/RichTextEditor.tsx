'use client';

import { useEffect, useRef, useState } from 'react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Nhập nội dung bài viết...',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const [sourceMode, setSourceMode] = useState(false);
  const [linkMode, setLinkMode] = useState(false);
  const [imageMode, setImageMode] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');

  useEffect(() => {
    if (!sourceMode && editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value, sourceMode]);

  const emitChange = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const exec = (command: string, val?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, val);
    emitChange();
  };

  const insertLink = () => {
    const cleanUrl = linkUrl.trim();
    if (!cleanUrl) return;
    const label = linkText.trim() || cleanUrl;
    const safeHref = cleanUrl.replace(/"/g, '&quot;');
    const safeLabel = label.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    exec('insertHTML', `<a href="${safeHref}" target="_blank" rel="noopener noreferrer">${safeLabel}</a>`);
    setLinkUrl('');
    setLinkText('');
    setLinkMode(false);
  };

  const insertImage = () => {
    const cleanUrl = imageUrl.trim();
    if (!cleanUrl) return;
    const safeSrc = cleanUrl.replace(/"/g, '&quot;');
    const safeAlt = (imageAlt.trim() || 'Hình minh họa').replace(/"/g, '&quot;');
    exec('insertHTML', `<p><img src="${safeSrc}" alt="${safeAlt}" /></p>`);
    setImageUrl('');
    setImageAlt('');
    setImageMode(false);
  };

  return (
    <div className="border border-slate-300 rounded-xl overflow-hidden bg-white">
      <div className="bg-slate-50 border-b border-slate-200 p-2 flex flex-wrap items-center gap-1.5">
        {!sourceMode && (
          <>
            <button
              type="button"
              onClick={() => exec('formatBlock', '<h1>')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-bold text-slate-800"
            >
              H1
            </button>
            <button
              type="button"
              onClick={() => exec('formatBlock', '<h2>')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-bold text-slate-800"
            >
              H2
            </button>
            <button
              type="button"
              onClick={() => exec('formatBlock', '<h3>')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-bold text-slate-800"
            >
              H3
            </button>
            <button
              type="button"
              onClick={() => exec('formatBlock', '<p>')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-semibold text-slate-700"
            >
              Đoạn văn
            </button>
            <span className="w-px h-5 bg-slate-300 mx-0.5" />
            <button
              type="button"
              onClick={() => exec('bold')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-extrabold text-slate-900"
              title="In đậm"
            >
              B
            </button>
            <button
              type="button"
              onClick={() => exec('insertUnorderedList')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-semibold text-slate-700"
            >
              • Danh sách
            </button>
            <button
              type="button"
              onClick={() => exec('insertOrderedList')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-semibold text-slate-700"
            >
              1. Đánh số
            </button>
            <button
              type="button"
              onClick={() => {
                setImageMode(false);
                setLinkMode((prev) => !prev);
              }}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-semibold text-blue-700"
            >
              + Liên kết
            </button>
            <button
              type="button"
              onClick={() => {
                setLinkMode(false);
                setImageMode((prev) => !prev);
              }}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-900 text-xs font-semibold text-emerald-700"
            >
              + Hình ảnh
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => setSourceMode((prev) => !prev)}
          className="ml-auto px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800"
        >
          {sourceMode ? 'Chế độ soạn thảo' : 'Xem mã HTML'}
        </button>
      </div>

      {linkMode && !sourceMode && (
        <div className="bg-blue-50 border-b border-blue-200 p-2.5 flex flex-wrap gap-2 items-center">
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="URL liên kết (https://... hoặc /khoa-hoc)"
            className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-blue-200 text-xs bg-white"
          />
          <input
            type="text"
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
            placeholder="Chữ hiển thị (tùy chọn)"
            className="w-48 px-3 py-1.5 rounded-lg border border-blue-200 text-xs bg-white"
          />
          <button
            type="button"
            onClick={insertLink}
            className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold"
          >
            Chèn link
          </button>
          <button
            type="button"
            onClick={() => setLinkMode(false)}
            className="px-2.5 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-white"
          >
            Hủy
          </button>
        </div>
      )}

      {imageMode && !sourceMode && (
        <div className="bg-emerald-50 border-b border-emerald-200 p-2.5 flex flex-wrap gap-2 items-center">
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="URL ảnh (/images/... hoặc https://...)"
            className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-emerald-200 text-xs bg-white"
          />
          <input
            type="text"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            placeholder="Mô tả ảnh (Alt text SEO)"
            className="w-48 px-3 py-1.5 rounded-lg border border-emerald-200 text-xs bg-white"
          />
          <button
            type="button"
            onClick={insertImage}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
          >
            Chèn ảnh
          </button>
          <button
            type="button"
            onClick={() => setImageMode(false)}
            className="px-2.5 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-white"
          >
            Hủy
          </button>
        </div>
      )}

      {sourceMode ? (
        <textarea
          rows={12}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full p-4 text-xs font-mono text-slate-800 focus:outline-none"
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitChange}
          data-placeholder={placeholder}
          className="prose-content min-h-[260px] max-h-[520px] overflow-y-auto p-4 text-sm focus:outline-none"
        />
      )}
    </div>
  );
}
