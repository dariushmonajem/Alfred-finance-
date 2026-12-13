import { useEffect, useRef } from 'react';

const BARS = 33;

/** Live bars driven by the microphone's loudness at different frequencies. */
export function Waveform({ stream }: { stream: MediaStream | null }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bars = box.current?.children;
    if (!stream || !bars) return;

    const context = new AudioContext();
    void context.resume(); // some phones create it paused
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    context.createMediaStreamSource(stream).connect(analyser); // not connected to the speakers
    const data = new Uint8Array(analyser.frequencyBinCount);
    let frame = 0;

    const draw = () => {
      analyser.getByteFrequencyData(data);
      for (let i = 0; i < bars.length; i++) {
        // low frequencies (where speech is) in the middle, mirrored to both sides
        const level = data[Math.abs(i - (BARS - 1) / 2) + 1] / 255;
        (bars[i] as HTMLElement).style.transform = `scaleY(${Math.max(0.06, level)})`;
      }
      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      void context.close();
      for (const bar of bars) (bar as HTMLElement).style.transform = 'scaleY(0.06)';
    };
  }, [stream]);

  return (
    <div ref={box} className="flex h-28 w-full items-center justify-center gap-1" aria-hidden>
      {Array.from({ length: BARS }, (_, i) => (
        <span key={i} className="h-full w-1 rounded-full bg-gradient-to-b from-primary to-info" style={{ transform: 'scaleY(0.06)' }} />
      ))}
    </div>
  );
}
