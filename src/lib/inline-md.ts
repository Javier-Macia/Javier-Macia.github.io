// Lightweight inline Markdown renderer for UI strings: [label](url) links + Y2K emojis.
// Related: @src/lib/y2k-emoji-plugin.mjs, @src/data/ui.yaml
import { splitTextNode } from './y2k-emoji-plugin.mjs';

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const SAFE_URL_RE = /^(\/|\.\/|\.\.\/|#|https?:\/\/|mailto:)/i;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderTextSegment(text: string): string {
  const parts = splitTextNode(text);
  if (!parts) return escapeHtml(text);
  return parts.map((p) => (p.type === 'html' ? p.value : escapeHtml(p.value))).join('');
}

export function renderInlineMd(input: string): string {
  if (!input) return '';
  LINK_RE.lastIndex = 0;
  let out = '';
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = LINK_RE.exec(input)) !== null) {
    if (match.index > cursor) out += renderTextSegment(input.slice(cursor, match.index));
    const [raw, label, href] = match;
    if (SAFE_URL_RE.test(href)) {
      const external = /^https?:\/\//i.test(href);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      out += `<a href="${escapeHtml(href)}"${attrs}>${renderTextSegment(label)}</a>`;
    } else {
      out += escapeHtml(raw);
    }
    cursor = match.index + raw.length;
  }

  if (cursor < input.length) out += renderTextSegment(input.slice(cursor));
  return out;
}
