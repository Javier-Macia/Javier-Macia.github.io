/* Reusable 3D spin physics: quaternion rotation, vector force impulse/cancellation,
   tap-vs-hold grab, flick-to-spin, friction decay, and forward-only homing.
   Related: @src/lib/quat.ts */

import { IDENTITY, fromAxis, mul, norm, toMatrix3d, type Quat } from './quat';

export interface Spin3DOptions {
  stage?: HTMLElement;
  interactive?: boolean;
  hoverTilt?: boolean;
  introSpin?: boolean;
  baseSpeed?: number;
  boost?: number;
  maxSpeed?: number;
  friction?: number;
  returnSpeed?: number;
  onHit?: () => void;
  onShake?: () => void;
}

const HOLD_MS = 300;
const DRAG_PX = 14;

export function mountSpin3D(target: HTMLElement, opts: Spin3DOptions = {}): () => void {
  if (target.dataset.spinBound) return () => {};
  target.dataset.spinBound = '1';
  const ac = new AbortController();
  const { signal } = ac;

  const stage = opts.stage ?? target;
  const interactive = opts.interactive ?? (target.dataset.spin3d !== 'hover');
  const hoverTilt = opts.hoverTilt ?? true;
  const baseSpeed = opts.baseSpeed ?? 145;
  const boost = opts.boost ?? 175;
  const maxSpeed = opts.maxSpeed ?? 680;
  const friction = opts.friction ?? 0.45;
  const returnSpeed = opts.returnSpeed ?? 45;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = window.matchMedia('(hover: hover)').matches;
  let q: Quat = { ...IDENTITY }, targetW = 1, wx = 0, wy = 1, speed = 0, homing = false;
  let down = false, grabbed = false, dragged = false, keyDir = 1;
  let downX = 0, downY = 0, lastX = 0, lastY = 0, lastMove = 0, flickVx = 0, flickVy = 0;
  let shakeX = 0, shakeY = 0, prevSdx = 0, prevSdy = 0, lastShake = 0, shakeEnergy = 0;
  let lastTime = 0, raf = 0, holdTimer: number | undefined;
  let io: IntersectionObserver | undefined;
  let introTimer: number | undefined;
  let spin360Timer: number | undefined;

  const stopLoop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } lastTime = 0; };
  const cleanup = () => {
    ac.abort();
    io?.disconnect();
    stopLoop();
    clearTimeout(holdTimer);
    clearTimeout(introTimer);
    clearTimeout(spin360Timer);
    target.style.transform = '';
    target.style.transition = '';
    delete target.dataset.spinBound;
  };
  const startLoop = () => { if (!raf) { lastTime = 0; raf = requestAnimationFrame(tick); } };

  const beginHoming = () => {
    if (speed === 0) return;
    homing = true;
    const dot = -q.x * wx - q.y * wy;
    const s = q.w >= 0 ? 1 : -1;
    targetW = dot * s >= -0.05 ? s : -s;
  };

  function tick(now: number) {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (grabbed || (speed === 0 && !homing)) { raf = 0; return; }
    if (!homing) {
      q = norm(mul(fromAxis(wx, wy, 0, speed * dt), q));
      speed *= Math.exp(-friction * dt);
      if (speed <= returnSpeed) beginHoming();
    } else {
      const remDeg = (2 * Math.acos(Math.min(1, Math.max(-1, q.w * targetW))) * 180) / Math.PI;
      if (remDeg < 0.8) {
        q = { ...IDENTITY }; speed = 0; homing = false;
        target.style.transform = ''; raf = 0; return;
      }
      const stepDeg = Math.min(remDeg, Math.max(70, Math.min(Math.max(speed, 95), remDeg * 3.0)) * dt);
      q = norm(mul(fromAxis(-q.x * targetW, -q.y * targetW, -q.z * targetW, stepDeg), q));
      speed = Math.max(70, speed * (1 - 1.1 * dt * (stepDeg / remDeg)));
    }
    target.style.transform = toMatrix3d(q);
    raf = requestAnimationFrame(tick);
  }

  const startSpin = (nx: number, ny: number, addSpeed: number) => {
    if (reduce) return;
    target.style.transition = 'none';
    homing = false;
    if (speed > 0) {
      const rx = wx * speed + nx * addSpeed, ry = wy * speed + ny * addSpeed;
      const mag = Math.hypot(rx, ry);
      if (mag < 20) { speed = 80; beginHoming(); startLoop(); return; }
      wx = rx / mag; wy = ry / mag; speed = Math.min(maxSpeed, mag);
    } else {
      wx = nx; wy = ny; speed = Math.min(maxSpeed, addSpeed);
    }
    startLoop();
  };

  if (hoverTilt && hover && !reduce) {
    let rect: DOMRect | null = null;
    stage.addEventListener('pointerenter', () => { rect = stage.getBoundingClientRect(); }, { passive: true, signal });
    stage.addEventListener('pointermove', (e) => {
      if (grabbed || speed > 0 || homing) return;
      if (!rect) rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5, py = (e.clientY - rect.top) / rect.height - 0.5;
      target.style.transform = `perspective(900px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg) scale3d(1.01,1.01,1.01)`;
    }, { passive: true, signal });
    stage.addEventListener('pointerleave', () => {
      rect = null;
      if (!grabbed && speed === 0 && !homing) target.style.transform = '';
    }, { signal });
  }

  if (!interactive) return cleanup;

  const engageGrab = () => {
    if (!down || grabbed) return;
    grabbed = true; homing = false; speed = 0;
    shakeX = lastX; shakeY = lastY; prevSdx = prevSdy = shakeEnergy = 0;
    lastShake = performance.now();
    stopLoop();
    target.style.transition = 'none';
  };

  target.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    down = true; grabbed = false; dragged = false;
    downX = lastX = e.clientX; downY = lastY = e.clientY;
    lastMove = performance.now(); flickVx = flickVy = shakeEnergy = 0;
    target.setPointerCapture(e.pointerId);
    clearTimeout(holdTimer);
    holdTimer = window.setTimeout(engageGrab, HOLD_MS);
  }, { signal });

  target.addEventListener('pointermove', (e) => {
    if (!down || reduce) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY, now = performance.now(), dt = Math.max(now - lastMove, 8);
    lastX = e.clientX; lastY = e.clientY; lastMove = now;
    if (!dragged && Math.hypot(e.clientX - downX, e.clientY - downY) > DRAG_PX) { dragged = true; engageGrab(); }
    if (!grabbed || !dragged) return;
    flickVx = (dx / dt) * 16; flickVy = (dy / dt) * 16;
    q = norm(mul(fromAxis(-dy, dx, 0, Math.hypot(dx, dy) * 0.65), q));
    target.style.transform = toMatrix3d(q);

    shakeEnergy = Math.max(0, shakeEnergy - dt * 0.45);
    const sdx = e.clientX - shakeX, sdy = e.clientY - shakeY, sDist = Math.hypot(sdx, sdy), sDt = Math.max(now - lastShake, 8);
    if (sDist >= 16 && sDt >= 80) {
      if (sDist / sDt >= 0.35 && (prevSdx !== 0 || prevSdy !== 0) && prevSdx * sdx + prevSdy * sdy < 0) {
        shakeEnergy += 340;
        if (shakeEnergy >= 1350) { shakeEnergy = 0; opts.onShake?.(); }
      }
      prevSdx = sdx; prevSdy = sdy; shakeX = e.clientX; shakeY = e.clientY; lastShake = now;
    }
  }, { signal });

  const release = (e: PointerEvent, cancelled: boolean) => {
    if (!down) return;
    down = false; shakeEnergy = 0; clearTimeout(holdTimer);
    const wasGrabbed = grabbed; grabbed = false;
    if (target.hasPointerCapture(e.pointerId)) target.releasePointerCapture(e.pointerId);
    if (cancelled) { speed = 90; beginHoming(); startLoop(); return; }
    if (dragged || wasGrabbed) {
      const fMag = Math.hypot(flickVx, flickVy);
      if (fMag > 2.5 && performance.now() - lastMove < 90) {
        startSpin(-flickVy / fMag, flickVx / fMag, Math.min(maxSpeed, Math.max(baseSpeed, fMag * 16)));
      } else { wx = 0; wy = 1; speed = 95; beginHoming(); startLoop(); }
      return;
    }
    let vx = 0, vy = 1;
    const r = target.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
    const len = Math.hypot(dx, dy);
    if (len > 0.04) { vx = -dy / len; vy = dx / len; }
    startSpin(vx, vy, speed > 0 ? boost : baseSpeed);
    opts.onHit?.();
  };

  target.addEventListener('pointerup', (e) => release(e, false), { signal });
  target.addEventListener('pointercancel', (e) => release(e, true), { signal });
  target.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    startSpin(0, keyDir, speed > 0 ? boost : baseSpeed);
    keyDir *= -1;
    opts.onHit?.();
  }, { signal });

  if (opts.introSpin && !reduce && 'IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io?.disconnect();
      if (grabbed || speed > 0) return;
      startSpin(0, 1, 270);
      introTimer = window.setTimeout(() => { if (!grabbed && speed > 0) beginHoming(); }, 850);
    }, { threshold: 0.35 });
    io.observe(stage);
  }

  target.addEventListener('spin:360', () => {
    if (reduce || grabbed || speed > 0) return;
    startSpin(0, 1, 285);
    spin360Timer = window.setTimeout(() => { if (!grabbed && speed > 0) beginHoming(); }, 820);
  }, { signal });

  return cleanup;
}

export function mountAllSpin3D(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-spin-3d]').forEach((el) => mountSpin3D(el));
}
