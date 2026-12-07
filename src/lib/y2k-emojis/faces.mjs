// 16x16 pixel-art Y2K face emoticons. Related: @src/lib/y2k-emojis/index.mjs

const BASE_FACE =
  '<rect x="5" y="1" width="6" height="1" fill="#1b1f2a"/>' +
  '<rect x="3" y="2" width="2" height="1" fill="#1b1f2a"/><rect x="11" y="2" width="2" height="1" fill="#1b1f2a"/>' +
  '<rect x="2" y="3" width="1" height="2" fill="#1b1f2a"/><rect x="13" y="3" width="1" height="2" fill="#1b1f2a"/>' +
  '<rect x="1" y="5" width="1" height="6" fill="#1b1f2a"/><rect x="14" y="5" width="1" height="6" fill="#1b1f2a"/>' +
  '<rect x="2" y="11" width="1" height="2" fill="#1b1f2a"/><rect x="13" y="11" width="1" height="2" fill="#1b1f2a"/>' +
  '<rect x="3" y="13" width="2" height="1" fill="#1b1f2a"/><rect x="11" y="13" width="2" height="1" fill="#1b1f2a"/>' +
  '<rect x="5" y="14" width="6" height="1" fill="#1b1f2a"/>' +
  '<rect x="5" y="2" width="6" height="12" fill="#ffd93b"/>' +
  '<rect x="3" y="3" width="10" height="10" fill="#ffd93b"/>' +
  '<rect x="2" y="5" width="12" height="6" fill="#ffd93b"/>' +
  '<rect x="5" y="2" width="4" height="1" fill="#fff59d"/><rect x="3" y="3" width="3" height="2" fill="#fff59d"/>' +
  '<rect x="4" y="3" width="1" height="1" fill="#ffffff"/>' +
  '<rect x="12" y="6" width="2" height="5" fill="#f4a62a"/><rect x="10" y="11" width="3" height="2" fill="#f4a62a"/>' +
  '<rect x="4" y="12" width="7" height="1" fill="#f4a62a"/><rect x="5" y="13" width="6" height="1" fill="#e5941a"/>';

const EYES =
  '<rect x="5" y="5" width="2" height="3" fill="#1b1f2a"/><rect x="9" y="5" width="2" height="3" fill="#1b1f2a"/>' +
  '<rect x="5" y="5" width="1" height="1" fill="#ffffff"/><rect x="9" y="5" width="1" height="1" fill="#ffffff"/>';

export const FACES = {
  smile: {
    label: 'sonrisa',
    svg: BASE_FACE + EYES +
      '<rect x="4" y="9" width="1" height="1" fill="#1b1f2a"/><rect x="11" y="9" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="10" width="1" height="1" fill="#1b1f2a"/><rect x="10" y="10" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="6" y="11" width="4" height="1" fill="#1b1f2a"/>',
  },
  grin: {
    label: 'risa',
    svg: BASE_FACE + EYES +
      '<rect x="4" y="9" width="8" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="10" width="1" height="2" fill="#1b1f2a"/><rect x="11" y="10" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="5" y="10" width="6" height="2" fill="#ffffff"/><rect x="7" y="10" width="1" height="2" fill="#e2e8f0"/>' +
      '<rect x="5" y="12" width="6" height="1" fill="#1b1f2a"/>',
  },
  wink: {
    label: 'guiño',
    svg: BASE_FACE +
      '<rect x="5" y="5" width="2" height="3" fill="#1b1f2a"/><rect x="5" y="5" width="1" height="1" fill="#ffffff"/>' +
      '<rect x="9" y="6" width="3" height="1" fill="#1b1f2a"/><rect x="10" y="5" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="9" width="1" height="1" fill="#1b1f2a"/><rect x="11" y="9" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="10" width="6" height="1" fill="#1b1f2a"/>',
  },
  tongue: {
    label: 'lengua',
    svg: BASE_FACE + EYES +
      '<rect x="3" y="8" width="1" height="1" fill="#1b1f2a"/><rect x="12" y="8" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="9" width="8" height="1" fill="#1b1f2a"/>' +
      '<rect x="6" y="10" width="1" height="3" fill="#1b1f2a"/><rect x="10" y="10" width="1" height="3" fill="#1b1f2a"/>' +
      '<rect x="7" y="10" width="3" height="3" fill="#ff5c8a"/><rect x="8" y="10" width="1" height="2" fill="#be185d"/>' +
      '<rect x="7" y="10" width="1" height="1" fill="#ff9eb5"/><rect x="7" y="13" width="3" height="1" fill="#1b1f2a"/>',
  },
  laugh: {
    label: 'XD',
    svg: BASE_FACE +
      '<rect x="4" y="5" width="1" height="1" fill="#1b1f2a"/><rect x="5" y="6" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="7" width="1" height="1" fill="#1b1f2a"/><rect x="11" y="5" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="9" y="6" width="2" height="1" fill="#1b1f2a"/><rect x="11" y="7" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="3" y="8" width="1" height="1" fill="#ff9eb5"/><rect x="12" y="8" width="1" height="1" fill="#ff9eb5"/>' +
      '<rect x="4" y="9" width="8" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="10" width="1" height="2" fill="#1b1f2a"/><rect x="11" y="10" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="5" y="10" width="6" height="1" fill="#ffffff"/><rect x="5" y="11" width="6" height="1" fill="#be123c"/>' +
      '<rect x="7" y="11" width="2" height="1" fill="#ff5c8a"/><rect x="5" y="12" width="6" height="1" fill="#1b1f2a"/>',
  },
  cool: {
    label: 'cool',
    svg: BASE_FACE +
      '<rect x="2" y="5" width="12" height="1" fill="#1b1f2a"/>' +
      '<rect x="3" y="6" width="4" height="2" fill="#1b1f2a"/><rect x="9" y="6" width="4" height="2" fill="#1b1f2a"/>' +
      '<rect x="4" y="8" width="2" height="1" fill="#1b1f2a"/><rect x="10" y="8" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="6" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="6" width="1" height="1" fill="#7ce8ff"/><rect x="10" y="6" width="1" height="1" fill="#7ce8ff"/>' +
      '<rect x="5" y="7" width="1" height="1" fill="#38bdf8"/><rect x="11" y="7" width="1" height="1" fill="#38bdf8"/>' +
      '<rect x="5" y="10" width="6" height="1" fill="#1b1f2a"/><rect x="11" y="9" width="1" height="1" fill="#1b1f2a"/>',
  },
  sad: {
    label: 'triste',
    svg: BASE_FACE + EYES +
      '<rect x="6" y="9" width="4" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="10" width="1" height="1" fill="#1b1f2a"/><rect x="10" y="10" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="11" width="1" height="1" fill="#1b1f2a"/><rect x="11" y="11" width="1" height="1" fill="#1b1f2a"/>',
  },
  cry: {
    label: 'llorar',
    svg: BASE_FACE + EYES +
      '<rect x="5" y="8" width="2" height="5" fill="#38bdf8"/><rect x="9" y="8" width="2" height="5" fill="#38bdf8"/>' +
      '<rect x="5" y="9" width="1" height="2" fill="#bae6fd"/><rect x="9" y="9" width="1" height="2" fill="#bae6fd"/>' +
      '<rect x="6" y="10" width="4" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="11" width="1" height="1" fill="#1b1f2a"/><rect x="10" y="11" width="1" height="1" fill="#1b1f2a"/>',
  },
  shock: {
    label: 'sorpresa',
    svg: BASE_FACE +
      '<rect x="4" y="5" width="3" height="3" fill="#ffffff"/><rect x="9" y="5" width="3" height="3" fill="#ffffff"/>' +
      '<rect x="5" y="6" width="2" height="2" fill="#1b1f2a"/><rect x="9" y="6" width="2" height="2" fill="#1b1f2a"/>' +
      '<rect x="6" y="9" width="4" height="1" fill="#1b1f2a"/><rect x="6" y="12" width="4" height="1" fill="#1b1f2a"/>' +
      '<rect x="6" y="10" width="1" height="2" fill="#1b1f2a"/><rect x="9" y="10" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="7" y="10" width="2" height="2" fill="#7f1d1d"/>',
  },
  blush: {
    label: 'sonrojo',
    svg: BASE_FACE +
      '<rect x="4" y="6" width="1" height="1" fill="#1b1f2a"/><rect x="5" y="5" width="1" height="1" fill="#1b1f2a"/><rect x="6" y="6" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="9" y="6" width="1" height="1" fill="#1b1f2a"/><rect x="10" y="5" width="1" height="1" fill="#1b1f2a"/><rect x="11" y="6" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="3" y="8" width="2" height="2" fill="#ff6b9d"/><rect x="11" y="8" width="2" height="2" fill="#ff6b9d"/>' +
      '<rect x="6" y="10" width="4" height="1" fill="#1b1f2a"/>',
  },
  kiss: {
    label: 'beso',
    svg: BASE_FACE +
      '<rect x="5" y="5" width="2" height="3" fill="#1b1f2a"/><rect x="5" y="5" width="1" height="1" fill="#ffffff"/>' +
      '<rect x="9" y="6" width="3" height="1" fill="#1b1f2a"/><rect x="10" y="5" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="9" width="2" height="1" fill="#1b1f2a"/><rect x="8" y="10" width="2" height="1" fill="#1b1f2a"/><rect x="7" y="11" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="12" y="8" width="1" height="1" fill="#ff2e63"/><rect x="14" y="8" width="1" height="1" fill="#ff2e63"/>' +
      '<rect x="12" y="9" width="3" height="1" fill="#ff2e63"/><rect x="13" y="10" width="1" height="1" fill="#ff2e63"/>',
  },
  angry: {
    label: 'enfadado',
    svg: BASE_FACE.replace(/#ffd93b/g, '#ff7a45').replace(/#fff59d/g, '#ffb088').replace(/#f4a62a/g, '#e04826').replace(/#e5941a/g, '#c23616') +
      '<rect x="4" y="5" width="2" height="1" fill="#1b1f2a"/><rect x="6" y="6" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="10" y="5" width="2" height="1" fill="#1b1f2a"/><rect x="9" y="6" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="7" width="2" height="1" fill="#1b1f2a"/><rect x="9" y="7" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="10" width="6" height="1" fill="#1b1f2a"/><rect x="4" y="11" width="1" height="1" fill="#1b1f2a"/><rect x="11" y="11" width="1" height="1" fill="#1b1f2a"/>',
  },
  cat: {
    label: 'gato :3',
    svg: BASE_FACE +
      '<rect x="2" y="1" width="2" height="1" fill="#1b1f2a"/><rect x="12" y="1" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="2" y="2" width="1" height="2" fill="#1b1f2a"/><rect x="13" y="2" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="3" y="2" width="1" height="1" fill="#ff9eb5"/><rect x="12" y="2" width="1" height="1" fill="#ff9eb5"/>' +
      EYES +
      '<rect x="3" y="8" width="2" height="1" fill="#ff9eb5"/><rect x="11" y="8" width="2" height="1" fill="#ff9eb5"/>' +
      '<rect x="5" y="9" width="1" height="1" fill="#1b1f2a"/><rect x="10" y="9" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="6" y="10" width="1" height="1" fill="#1b1f2a"/><rect x="9" y="10" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="9" width="2" height="1" fill="#1b1f2a"/>',
  },
};
