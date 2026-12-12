/**
 * Generates an ECG waveform SVG path from rate (bpm), irregularity (0..1),
 * and hasPWave (boolean) on a 320 x 72 coordinate system.
 */
export function generateEcgPath({
  rate = 70,
  irregularity = 0,
  hasPWave = true,
  width = 320,
  height = 72,
}) {
  const baseline = height * 0.62;
  const pxPerSecond = 80; // Scaled 25 mm/s style for compact mobile card
  const totalSeconds = width / pxPerSecond; // 4.0 seconds visible

  const avgRR = 60 / Math.max(30, Math.min(180, rate));
  // Deterministic irregular pattern for AFib so renders are stable
  const irregularFactors = [0.58, 1.18, 0.72, 1.32, 0.64, 1.05, 0.82, 1.24];

  const beatTimes = [];
  let t = 0.28;
  let idx = 0;
  while (t < totalSeconds - 0.15) {
    beatTimes.push(t);
    const factor =
      irregularity > 0
        ? 1 + (irregularFactors[idx % irregularFactors.length] - 0.94) * (irregularity * 1.7)
        : 1;
    t += Math.max(0.32, avgRR * factor);
    idx += 1;
  }

  const samples = 240;
  const points = [];

  for (let i = 0; i <= samples; i++) {
    const x = (i / samples) * width;
    const time = (i / samples) * totalSeconds;
    let yOffset = 0;

    // Fine fibrillatory baseline for AFib (no P waves)
    if (!hasPWave && irregularity > 0) {
      yOffset += Math.sin(time * 38) * 1.4 + Math.cos(time * 61) * 1.0;
    }

    for (const bt of beatTimes) {
      const dt = time - bt;
      if (dt < -0.22 || dt > 0.34) continue;

      // P wave
      if (hasPWave && dt >= -0.17 && dt <= -0.07) {
        const pPhase = (dt + 0.17) / 0.1;
        yOffset -= Math.sin(pPhase * Math.PI) * 5.2;
      }

      // Q dip
      if (dt >= -0.025 && dt < -0.006) {
        const qPhase = (dt + 0.025) / 0.019;
        yOffset += Math.sin(qPhase * Math.PI) * 4.5;
      }

      // R spike
      if (dt >= -0.006 && dt <= 0.024) {
        const rPhase = (dt + 0.006) / 0.03;
        yOffset -= Math.sin(rPhase * Math.PI) * 32;
      }

      // S dip
      if (dt > 0.024 && dt <= 0.05) {
        const sPhase = (dt - 0.024) / 0.026;
        yOffset += Math.sin(sPhase * Math.PI) * 7.5;
      }

      // T wave
      if (dt >= 0.11 && dt <= 0.27) {
        const tPhase = (dt - 0.11) / 0.16;
        yOffset -= Math.sin(tPhase * Math.PI) * 8.2;
      }
    }

    const y = Math.max(6, Math.min(height - 6, baseline + yOffset));
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return points.join(' ');
}
