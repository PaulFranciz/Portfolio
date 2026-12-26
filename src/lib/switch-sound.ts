let context: AudioContext | undefined;

/** Wake the audio up as the finger goes down, so the sound is ready when it lifts. */
export function prepareSwitchSound() {
  try {
    context ??= new AudioContext();
    // Browsers start audio paused until a tap, and iOS pauses it again in the background.
    if (context.state !== "running") void context.resume().catch(() => {});
  } catch {
    // No audio here: the theme still switches.
  }
}

/** A soft light-switch click, then two notes: rising for light, falling for dark. */
export function playSwitchSound(mode: "light" | "dark") {
  prepareSwitchSound();
  const ctx = context;
  if (!ctx) return;
  const asked = performance.now();
  const before = ctx.currentTime;
  // Play once the audio clock is moving. If that takes too long, skip it: late is worse than silent.
  const attempt = () => {
    if (ctx.state === "running" && ctx.currentTime > before) schedule(ctx, mode);
    else if (performance.now() - asked < 500) setTimeout(attempt, 10);
  };
  attempt();
}

function schedule(ctx: AudioContext, mode: "light" | "dark") {
  const now = ctx.currentTime + 0.01;

  const length = Math.round(ctx.sampleRate * 0.02);
  const noise = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4;
  const click = ctx.createBufferSource();
  click.buffer = noise;
  const tone = ctx.createBiquadFilter();
  tone.type = "bandpass";
  tone.frequency.value = mode === "light" ? 2600 : 1500;
  const clickGain = ctx.createGain();
  clickGain.gain.value = 0.3;
  click.connect(tone).connect(clickGain).connect(ctx.destination);
  click.start(now);

  const notes = mode === "light" ? [659.25, 987.77] : [493.88, 329.63];
  notes.forEach((frequency, i) => {
    const start = now + 0.015 + i * 0.075;
    const osc = ctx.createOscillator();
    osc.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.09, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.34);
  });
}
