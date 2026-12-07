// Registry and HTML renderer for 16x16 pixel-art Y2K emojis.
// Related: @src/lib/y2k-emoji-plugin.mjs
import { FACES } from './faces.mjs';
import { OBJECTS } from './objects.mjs';
import { EXTRAS } from './extras.mjs';

export const Y2K_EMOJIS = { ...FACES, ...OBJECTS, ...EXTRAS };

export const SHORTCODE_ALIASES = {
  xd: 'laugh',
};

// Ordered longest-first so multi-char sequences match before shorter prefixes.
export const ASCII_EMOTICONS = [
  ['</3', 'broken_heart'],
  ['<3', 'heart'],
  ['>:-(', 'angry'],
  ['>:(', 'angry'],
  [":'(", 'cry'],
  [':’(', 'cry'],
  [':-)', 'smile'],
  [':)', 'smile'],
  [':-D', 'grin'],
  [':D', 'grin'],
  [';-)', 'wink'],
  [';)', 'wink'],
  [':-P', 'tongue'],
  [':P', 'tongue'],
  [':-p', 'tongue'],
  [':p', 'tongue'],
  [':-O', 'shock'],
  [':O', 'shock'],
  [':-o', 'shock'],
  [':o', 'shock'],
  [':-(', 'sad'],
  [':(', 'sad'],
  [':-*', 'kiss'],
  [':*', 'kiss'],
  ['B-)', 'cool'],
  ['8-)', 'cool'],
  ['^_^', 'blush'],
  ['XD', 'laugh'],
  ['xD', 'laugh'],
  [':3', 'cat'],
];

function escapeAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function resolveShortcode(name) {
  const key = SHORTCODE_ALIASES[name] ?? name;
  return Y2K_EMOJIS[key] ? key : null;
}

export function renderY2kEmoji(key, rawToken) {
  const emoji = Y2K_EMOJIS[key];
  if (!emoji) return null;
  const label = escapeAttr(emoji.label);
  const title = escapeAttr(rawToken);
  return (
    `<span class="y2k-emoji" role="img" aria-label="${label}" title="${title}">` +
    `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${emoji.svg}</svg>` +
    `</span>`
  );
}
