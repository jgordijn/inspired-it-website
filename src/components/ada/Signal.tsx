import React, { useEffect, useRef, useState } from 'react';
import { link } from './catalog';
import Icon from './Icon';
import Stories from './Stories';
import type { HomeProps } from './catalog';

function drawSignal(ctx: CanvasRenderingContext2D, phase: number): void {
  ctx.clearRect(0, 0, 860, 550);
  const spectrum = ctx.createLinearGradient(0, 0, 860, 0);
  spectrum.addColorStop(0, '#4ddbea00');
  spectrum.addColorStop(0.25, '#6591ff');
  spectrum.addColorStop(0.48, '#3c7cff');
  spectrum.addColorStop(0.69, '#65fadd');
  spectrum.addColorStop(0.89, '#49c5fa');
  spectrum.addColorStop(1, '#8562fd');
  ctx.strokeStyle = spectrum;
  ctx.lineWidth = 1.15;
  ctx.globalCompositeOperation = 'lighter';
  // A family of wave traces. Keep the peaks in the same place as the phase changes.
  for (let i = 0; i <= 88; i++) {
    const z = i / 88;
    ctx.beginPath();
    for (let x = 0; x <= 864; x += 3) {
      const t = x / 860;
      const envelope = Math.sin(Math.PI * t * 0.84) ** 2;
      const wave = Math.sin(t * 11 - z * 3.8 + 1.8 + 0.36 * Math.sin(phase));
      const ripple = Math.cos(t * 20 + z * 4 + phase * 0.85);
      const y = 282 + (z - 0.5) * 182 + envelope * (160 * wave + 28 * ripple) + 32 * Math.sin(z * 6 + phase);
      ctx.lineTo(x, y);
    }
    ctx.globalAlpha = 0.25 + 0.55 * (1 - z) + (i % 8 === 0 ? 0.18 : 0);
    ctx.stroke();
  }
}

function Wave() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const phase = useRef(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx || !visible) return;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    let frame = 0;
    let last = 0;
    function animate(now: number): void {
      if (!ctx) return;
      if (now - last >= 1000 / 30 || last === 0) {
        if (last) phase.current += Math.min(now - last, 60) * 0.00055;
        drawSignal(ctx, phase.current);
        last = now;
      }
      if (playing) frame = requestAnimationFrame(animate);
    }
    animate(0);
    ctx.canvas.style.backgroundImage = 'none';
    return () => cancelAnimationFrame(frame);
  }, [playing, visible]);

  return (
    <div className="relative mt-2 md:mt-0 md:absolute md:w-[61%] md:right-0 md:inset-y-0 flex items-center justify-center">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,#0f2c48_0%,transparent_65%)] opacity-70" />
      <div aria-hidden="true" className="absolute inset-0 [background-image:linear-gradient(to_right,#95bae513_1px,transparent_1px),linear-gradient(to_bottom,#95bae513_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:linear-gradient(90deg,transparent,black_42%)]" />
      <canvas ref={ref} aria-hidden="true" width="1720" height="1100" className="relative w-full bg-[url('/images/ada/wave.webp')] bg-cover" />
      <div className="absolute bottom-5 right-[6vw] flex items-center gap-3 text-xs font-mono text-[var(--muted)]">
        <span aria-hidden="true">FIG. 01</span>
        <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause wave' : 'Play wave'}
          className="grid place-items-center w-10 h-10 border border-[var(--rule)] rounded-full bg-[var(--paper)] hover:text-[var(--accent)]">
          <Icon name={playing ? 'pause' : 'play'} className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function Signal({ posts }: HomeProps) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--rule)] max-w-[1740px] mx-auto">
        <div className="ada-wrap relative z-[1] pt-14 md:py-[clamp(4rem,7.5vw,7.5rem)] pointer-events-none">
          <div className="flex items-center ada-micro text-[var(--accent)] gap-3">
            <span className="h-2 w-2 bg-current" /> Software architect
          </div>
          <h1 className="mt-5 ada-heading text-[clamp(4rem,15vw,6.6rem)] md:text-[clamp(4.5rem,8.7vw,8.5rem)] leading-[0.93] tracking-[-0.065em] font-medium">
            Jeroen<br />Gordijn<span className="text-[var(--accent)]">.</span>
          </h1>
          <p className="mt-6 md:w-[39%] max-w-[25em] text-base lg:text-lg text-[var(--muted)] leading-relaxed">
            I build distributed systems and help developers put AI to work. Here’s what I’ve learned.
          </p>
          <div className="mt-8 flex gap-4 sm:gap-7 items-center pointer-events-auto w-fit">
            <a href={link('signal', 'blog')} className="ada-button max-[350px]:px-4">Explore the blog <Icon name="arrow" /></a>
            <a href={link('signal', 'about')} className="ada-more">About me</a>
          </div>
        </div>
        <Wave />
      </section>
      <section className="ada-wrap pt-10 md:pt-14 pb-20">
        <div className="flex items-center justify-between mb-7">
          <h2 className="ada-heading text-3xl md:text-4xl"><span className="text-[var(--accent)]">/</span> Latest posts</h2>
          <a className="ada-more text-[var(--accent)]" href={link('signal', 'blog')}>All posts <Icon name="arrow" /></a>
        </div>
        <Stories posts={posts.slice(0, 5)} id="signal" />
      </section>
    </>
  );
}
