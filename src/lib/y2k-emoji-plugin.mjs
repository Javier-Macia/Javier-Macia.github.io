// Sätteri mdast plugin to replace Y2K shortcodes (:star:) and ASCII emoticons (:), <3, XD) with pixel-art SVGs.
// Related: @src/lib/y2k-emojis/index.mjs, @astro.config.mjs
import { ASCII_EMOTICONS, renderY2kEmoji, resolveShortcode } from './y2k-emojis/index.mjs';

const ASCII_MAP = new Map(ASCII_EMOTICONS);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const ASCII_PATTERN = ASCII_EMOTICONS.map(([token]) => escapeRegex(token)).join('|');
const TOKEN_REGEX = new RegExp(
  `(^|[\\s(\\["'¡¿])(${ASCII_PATTERN})(?=$|[\\s.,!?;:)\\]"'])|:([a-z0-9_+-]+):`,
  'g'
);

export function splitTextNode(value) {
  TOKEN_REGEX.lastIndex = 0;
  const nodes = [];
  let cursor = 0;
  let match;

  while ((match = TOKEN_REGEX.exec(value)) !== null) {
    const [, lead = '', asciiToken, shortcodeName] = match;
    const key = asciiToken ? ASCII_MAP.get(asciiToken) : resolveShortcode(shortcodeName);
    if (!key) continue;

    const html = renderY2kEmoji(key, asciiToken ?? `:${shortcodeName}:`);
    if (!html) continue;

    const textBefore = value.slice(cursor, match.index) + lead;
    if (textBefore) nodes.push({ type: 'text', value: textBefore });
    nodes.push({ type: 'html', value: html });
    cursor = match.index + match[0].length;
  }

  if (nodes.length === 0) return null;
  if (cursor < value.length) nodes.push({ type: 'text', value: value.slice(cursor) });
  return nodes;
}

export const y2kEmojiPlugin = {
  name: 'y2k-emoji',
  text(node, ctx) {
    const parts = splitTextNode(node.value);
    if (parts) ctx.replaceNode(node, parts);
  },
};
