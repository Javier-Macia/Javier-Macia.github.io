// 16x16 pixel-art Y2K objects & symbols. Related: @src/lib/y2k-emojis/index.mjs

export const OBJECTS = {
  heart: {
    label: 'corazón',
    svg:
      '<rect x="3" y="2" width="3" height="1" fill="#1b1f2a"/><rect x="10" y="2" width="3" height="1" fill="#1b1f2a"/>' +
      '<rect x="2" y="3" width="1" height="1" fill="#1b1f2a"/><rect x="6" y="3" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="9" y="3" width="1" height="1" fill="#1b1f2a"/><rect x="13" y="3" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="4" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="1" y="4" width="1" height="4" fill="#1b1f2a"/><rect x="14" y="4" width="1" height="4" fill="#1b1f2a"/>' +
      '<rect x="2" y="8" width="1" height="2" fill="#1b1f2a"/><rect x="13" y="8" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="3" y="10" width="2" height="1" fill="#1b1f2a"/><rect x="11" y="10" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="11" width="2" height="1" fill="#1b1f2a"/><rect x="9" y="11" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="12" width="2" height="2" fill="#1b1f2a"/>' +
      '<rect x="3" y="3" width="3" height="7" fill="#ff2e63"/><rect x="10" y="3" width="3" height="7" fill="#ff2e63"/>' +
      '<rect x="2" y="4" width="12" height="4" fill="#ff2e63"/><rect x="6" y="5" width="4" height="6" fill="#ff2e63"/>' +
      '<rect x="5" y="10" width="6" height="1" fill="#ff2e63"/><rect x="7" y="11" width="2" height="1" fill="#be123c"/>' +
      '<rect x="12" y="5" width="2" height="3" fill="#be123c"/><rect x="10" y="9" width="2" height="1" fill="#be123c"/>' +
      '<rect x="3" y="4" width="2" height="2" fill="#ff9eb5"/><rect x="4" y="4" width="1" height="1" fill="#ffffff"/>',
  },
  broken_heart: {
    label: 'corazón roto',
    svg:
      '<rect x="3" y="2" width="3" height="1" fill="#1b1f2a"/><rect x="10" y="2" width="3" height="1" fill="#1b1f2a"/>' +
      '<rect x="2" y="3" width="1" height="1" fill="#1b1f2a"/><rect x="6" y="3" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="9" y="3" width="1" height="2" fill="#1b1f2a"/><rect x="13" y="3" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="1" y="4" width="1" height="4" fill="#1b1f2a"/><rect x="14" y="4" width="1" height="4" fill="#1b1f2a"/>' +
      '<rect x="7" y="5" width="2" height="2" fill="#1b1f2a"/><rect x="6" y="7" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="9" y="7" width="1" height="2" fill="#1b1f2a"/><rect x="7" y="9" width="2" height="3" fill="#1b1f2a"/>' +
      '<rect x="2" y="8" width="1" height="2" fill="#1b1f2a"/><rect x="13" y="8" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="3" y="10" width="2" height="1" fill="#1b1f2a"/><rect x="11" y="10" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="5" y="11" width="2" height="1" fill="#1b1f2a"/><rect x="9" y="11" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="12" width="2" height="2" fill="#1b1f2a"/>' +
      '<rect x="3" y="3" width="3" height="7" fill="#e0315a"/><rect x="10" y="3" width="3" height="7" fill="#e0315a"/>' +
      '<rect x="2" y="4" width="4" height="4" fill="#e0315a"/><rect x="10" y="4" width="4" height="4" fill="#e0315a"/>' +
      '<rect x="6" y="5" width="1" height="2" fill="#e0315a"/><rect x="9" y="5" width="1" height="2" fill="#e0315a"/>' +
      '<rect x="5" y="9" width="2" height="2" fill="#be123c"/><rect x="9" y="9" width="2" height="2" fill="#be123c"/>' +
      '<rect x="3" y="4" width="2" height="2" fill="#ff9eb5"/><rect x="4" y="4" width="1" height="1" fill="#ffffff"/>',
  },
  star: {
    label: 'estrella',
    svg:
      '<rect x="7" y="1" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="6" y="2" width="1" height="2" fill="#1b1f2a"/><rect x="9" y="2" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="5" y="4" width="1" height="1" fill="#1b1f2a"/><rect x="10" y="4" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="1" y="5" width="5" height="1" fill="#1b1f2a"/><rect x="10" y="5" width="5" height="1" fill="#1b1f2a"/>' +
      '<rect x="1" y="6" width="1" height="1" fill="#1b1f2a"/><rect x="14" y="6" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="2" y="7" width="1" height="1" fill="#1b1f2a"/><rect x="13" y="7" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="3" y="8" width="1" height="1" fill="#1b1f2a"/><rect x="12" y="8" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="4" y="9" width="1" height="2" fill="#1b1f2a"/><rect x="11" y="9" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="3" y="11" width="1" height="2" fill="#1b1f2a"/><rect x="7" y="11" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="12" y="11" width="1" height="2" fill="#1b1f2a"/><rect x="6" y="12" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="9" y="12" width="1" height="1" fill="#1b1f2a"/><rect x="2" y="13" width="3" height="1" fill="#1b1f2a"/>' +
      '<rect x="11" y="13" width="3" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="2" width="2" height="9" fill="#ffd93b"/><rect x="6" y="4" width="4" height="7" fill="#ffd93b"/>' +
      '<rect x="2" y="6" width="12" height="1" fill="#ffd93b"/><rect x="3" y="7" width="10" height="1" fill="#ffd93b"/>' +
      '<rect x="4" y="8" width="8" height="1" fill="#ffd93b"/><rect x="5" y="9" width="6" height="2" fill="#ffd93b"/>' +
      '<rect x="4" y="11" width="3" height="2" fill="#f59e0b"/><rect x="9" y="11" width="3" height="2" fill="#f59e0b"/>' +
      '<rect x="7" y="4" width="1" height="2" fill="#ffffff"/><rect x="5" y="6" width="2" height="1" fill="#fff59d"/>',
  },
  sparkles: {
    label: 'brillos',
    svg:
      '<rect x="6" y="1" width="1" height="9" fill="#0284c7"/><rect x="2" y="5" width="9" height="1" fill="#0284c7"/>' +
      '<rect x="5" y="3" width="3" height="5" fill="#38bdf8"/><rect x="4" y="4" width="5" height="3" fill="#38bdf8"/>' +
      '<rect x="6" y="3" width="1" height="5" fill="#ffffff"/><rect x="4" y="5" width="5" height="1" fill="#ffffff"/>' +
      '<rect x="12" y="8" width="1" height="6" fill="#d97706"/><rect x="10" y="11" width="5" height="1" fill="#d97706"/>' +
      '<rect x="11" y="10" width="3" height="3" fill="#ffd93b"/><rect x="12" y="10" width="1" height="3" fill="#ffffff"/>' +
      '<rect x="2" y="11" width="1" height="3" fill="#d97706"/><rect x="1" y="12" width="3" height="1" fill="#ffd93b"/>',
  },
  fire: {
    label: 'fuego',
    svg:
      '<rect x="7" y="1" width="2" height="1" fill="#9a3412"/><rect x="6" y="2" width="1" height="2" fill="#9a3412"/>' +
      '<rect x="9" y="2" width="1" height="2" fill="#9a3412"/><rect x="4" y="4" width="1" height="3" fill="#9a3412"/>' +
      '<rect x="11" y="4" width="1" height="3" fill="#9a3412"/><rect x="3" y="7" width="1" height="5" fill="#9a3412"/>' +
      '<rect x="12" y="7" width="1" height="5" fill="#9a3412"/><rect x="4" y="12" width="2" height="1" fill="#9a3412"/>' +
      '<rect x="10" y="12" width="2" height="1" fill="#9a3412"/><rect x="6" y="13" width="4" height="1" fill="#9a3412"/>' +
      '<rect x="7" y="2" width="2" height="11" fill="#ff5722"/><rect x="5" y="4" width="6" height="8" fill="#ff5722"/>' +
      '<rect x="4" y="7" width="8" height="5" fill="#ff5722"/><rect x="6" y="7" width="4" height="5" fill="#ffb300"/>' +
      '<rect x="5" y="9" width="6" height="3" fill="#ffb300"/><rect x="7" y="9" width="2" height="3" fill="#fff176"/>',
  },
  music: {
    label: 'música',
    svg:
      '<rect x="5" y="1" width="9" height="1" fill="#1b1f2a"/><rect x="5" y="2" width="1" height="9" fill="#1b1f2a"/>' +
      '<rect x="13" y="2" width="1" height="8" fill="#1b1f2a"/><rect x="7" y="4" width="5" height="1" fill="#1b1f2a"/>' +
      '<rect x="6" y="2" width="7" height="2" fill="#6366f1"/><rect x="6" y="4" width="1" height="7" fill="#6366f1"/>' +
      '<rect x="12" y="4" width="1" height="6" fill="#6366f1"/>' +
      '<rect x="3" y="10" width="4" height="4" fill="#1b1f2a"/><rect x="9" y="9" width="4" height="4" fill="#1b1f2a"/>' +
      '<rect x="3" y="11" width="3" height="2" fill="#38bdf8"/><rect x="9" y="10" width="3" height="2" fill="#38bdf8"/>' +
      '<rect x="4" y="11" width="1" height="1" fill="#ffffff"/><rect x="10" y="10" width="1" height="1" fill="#ffffff"/>',
  },
  cd: {
    label: 'CD',
    svg:
      '<rect x="5" y="1" width="6" height="1" fill="#1b1f2a"/><rect x="5" y="14" width="6" height="1" fill="#1b1f2a"/>' +
      '<rect x="3" y="2" width="2" height="1" fill="#1b1f2a"/><rect x="11" y="2" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="3" y="13" width="2" height="1" fill="#1b1f2a"/><rect x="11" y="13" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="1" y="5" width="1" height="6" fill="#1b1f2a"/><rect x="14" y="5" width="1" height="6" fill="#1b1f2a"/>' +
      '<rect x="5" y="2" width="6" height="12" fill="#e2e8f0"/><rect x="3" y="3" width="10" height="10" fill="#e2e8f0"/>' +
      '<rect x="2" y="5" width="12" height="6" fill="#e2e8f0"/><rect x="4" y="3" width="3" height="3" fill="#7ce8ff"/>' +
      '<rect x="9" y="9" width="3" height="3" fill="#f472b6"/><rect x="10" y="4" width="2" height="2" fill="#a78bfa"/>' +
      '<rect x="6" y="6" width="4" height="4" fill="#64748b"/><rect x="7" y="7" width="2" height="2" fill="#ffffff"/>',
  },
  pc: {
    label: 'ordenador',
    svg:
      '<rect x="2" y="2" width="12" height="9" fill="#1b1f2a"/><rect x="3" y="3" width="10" height="7" fill="#cbd5e1"/>' +
      '<rect x="4" y="4" width="8" height="5" fill="#0ea5e9"/><rect x="4" y="8" width="8" height="1" fill="#0369a1"/>' +
      '<rect x="5" y="5" width="2" height="1" fill="#7ce8ff"/><rect x="6" y="11" width="4" height="2" fill="#64748b"/>' +
      '<rect x="4" y="13" width="8" height="2" fill="#1b1f2a"/><rect x="5" y="13" width="6" height="1" fill="#94a3b8"/>',
  },
  mail: {
    label: 'correo',
    svg:
      '<rect x="1" y="3" width="14" height="10" fill="#1b1f2a"/><rect x="2" y="4" width="12" height="8" fill="#ffffff"/>' +
      '<rect x="2" y="11" width="12" height="1" fill="#e2e8f0"/>' +
      '<rect x="2" y="4" width="2" height="1" fill="#38bdf8"/><rect x="12" y="4" width="2" height="1" fill="#38bdf8"/>' +
      '<rect x="4" y="5" width="2" height="1" fill="#38bdf8"/><rect x="10" y="5" width="2" height="1" fill="#38bdf8"/>' +
      '<rect x="6" y="6" width="4" height="2" fill="#38bdf8"/><rect x="7" y="7" width="2" height="1" fill="#ff2e63"/>',
  },
  game: {
    label: 'videojuego',
    svg:
      '<rect x="2" y="5" width="12" height="7" fill="#1b1f2a"/><rect x="3" y="6" width="10" height="5" fill="#475569"/>' +
      '<rect x="1" y="7" width="2" height="5" fill="#1b1f2a"/><rect x="13" y="7" width="2" height="5" fill="#1b1f2a"/>' +
      '<rect x="4" y="7" width="1" height="3" fill="#ffffff"/><rect x="3" y="8" width="3" height="1" fill="#ffffff"/>' +
      '<rect x="10" y="7" width="1" height="1" fill="#ff2e63"/><rect x="11" y="9" width="1" height="1" fill="#38bdf8"/>' +
      '<rect x="9" y="9" width="1" height="1" fill="#ffd93b"/><rect x="11" y="7" width="1" height="1" fill="#4ade80"/>',
  },
  bolt: {
    label: 'rayo',
    svg:
      '<rect x="7" y="1" width="5" height="1" fill="#1b1f2a"/><rect x="6" y="2" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="11" y="2" width="1" height="2" fill="#1b1f2a"/><rect x="5" y="4" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="10" y="4" width="1" height="2" fill="#1b1f2a"/><rect x="4" y="6" width="1" height="1" fill="#1b1f2a"/>' +
      '<rect x="9" y="6" width="4" height="1" fill="#1b1f2a"/><rect x="3" y="7" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="12" y="7" width="1" height="2" fill="#1b1f2a"/><rect x="4" y="9" width="3" height="1" fill="#1b1f2a"/>' +
      '<rect x="10" y="9" width="2" height="1" fill="#1b1f2a"/><rect x="6" y="10" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="9" y="10" width="1" height="2" fill="#1b1f2a"/><rect x="5" y="12" width="1" height="2" fill="#1b1f2a"/>' +
      '<rect x="7" y="12" width="2" height="2" fill="#1b1f2a"/><rect x="5" y="14" width="2" height="1" fill="#1b1f2a"/>' +
      '<rect x="7" y="2" width="4" height="2" fill="#ffd93b"/><rect x="6" y="4" width="4" height="2" fill="#ffd93b"/>' +
      '<rect x="5" y="6" width="4" height="1" fill="#ffd93b"/><rect x="4" y="7" width="8" height="2" fill="#ffd93b"/>' +
      '<rect x="7" y="9" width="3" height="1" fill="#f59e0b"/><rect x="7" y="10" width="2" height="2" fill="#f59e0b"/>' +
      '<rect x="6" y="12" width="1" height="2" fill="#f59e0b"/><rect x="8" y="2" width="2" height="2" fill="#ffffff"/>',
  },
};
