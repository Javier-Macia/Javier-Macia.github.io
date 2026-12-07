/* Minimal quaternion math for gimbal-lock-free 3D CSS transforms. */

export interface Quat { x: number; y: number; z: number; w: number }

export const IDENTITY: Quat = { x: 0, y: 0, z: 0, w: 1 };

export const norm = (q: Quat): Quat => {
  const l = Math.hypot(q.x, q.y, q.z, q.w) || 1;
  return { x: q.x / l, y: q.y / l, z: q.z / l, w: q.w / l };
};

export const fromAxis = (ax: number, ay: number, az: number, deg: number): Quat => {
  const h = (deg * Math.PI) / 360, s = Math.sin(h);
  const l = Math.hypot(ax, ay, az) || 1;
  return { x: (ax / l) * s, y: (ay / l) * s, z: (az / l) * s, w: Math.cos(h) };
};

export const mul = (a: Quat, b: Quat): Quat => ({
  w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
  x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
  y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
  z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
});

export const toMatrix3d = (q: Quat): string => {
  const { x, y, z, w } = q;
  const m = [
    1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 0,
    2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 0,
    2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), 0,
    0, 0, 0, 1,
  ];
  return `perspective(900px) matrix3d(${m.map((v) => v.toFixed(5)).join(',')})`;
};
