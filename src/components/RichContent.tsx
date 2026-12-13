import { sanitizeRichHtml } from '@/lib/sanitize';

interface RichContentProps {
  html: string;
  className?: string;
}

export default function RichContent({ html, className = '' }: RichContentProps) {
  const safeHtml = sanitizeRichHtml(html);
  return (
    <div
      className={`prose-content ${className}`}
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
