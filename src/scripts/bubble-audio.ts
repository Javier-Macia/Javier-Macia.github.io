/* Web Audio API pop sound preloader and player for /blog/ bubbles. */
export function createPopPlayer(srcUrl: string, volume = 0.45): () => void {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  let ctx: AudioContext | null = null;
  let gainNode: GainNode | null = null;
  let popBuffer: AudioBuffer | null = null;
  let loadPromise: Promise<AudioBuffer | null> | null = null;

  const load = (): Promise<AudioBuffer | null> => {
    if (popBuffer) return Promise.resolve(popBuffer);
    if (loadPromise) return loadPromise;
    if (!AudioCtx) return Promise.resolve(null);
    ctx = new AudioCtx();
    gainNode = ctx.createGain();
    gainNode.gain.value = volume;
    gainNode.connect(ctx.destination);
    loadPromise = fetch(srcUrl)
      .then((res) => res.arrayBuffer())
      .then((data) => ctx!.decodeAudioData(data))
      .then((buf) => {
        popBuffer = buf;
        return buf;
      })
      .catch(() => null);
    return loadPromise;
  };

  // Preload and decode upfront so Web Audio plays the full 157ms sample without HTMLAudioElement clipping.
  load();

  return () => {
    if (!AudioCtx) return;
    const start = (buf: AudioBuffer | null) => {
      if (!buf || !ctx || !gainNode) return;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(gainNode);
      src.start(0);
    };
    if (popBuffer && ctx && ctx.state === 'running') {
      start(popBuffer);
      return;
    }
    load()
      .then((buf) => {
        if (!ctx || !buf) return null;
        return ctx.state === 'suspended' ? ctx.resume().then(() => buf) : buf;
      })
      .then(start)
      .catch(() => {});
  };
}
