/**
 * Lightweight HTML sanitizer for rich-text content authored in Admin.
 * Strips script/iframe/object tags, inline event handlers, and javascript: URIs.
 */
export function sanitizeRichHtml(input: string): string {
  if (!input) return '';

  let html = input
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea)[^>]*\/?>/gi, '');

  // Remove inline event handlers (onClick, onError, etc.)
  html = html.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // Neutralize javascript: or data:text/html URIs in href/src
  html = html.replace(
    /\b(href|src)\s*=\s*(["'])\s*(javascript:|vbscript:|data:text\/html)[\s\S]*?\2/gi,
    '$1="#"'
  );

  return html.trim();
}
