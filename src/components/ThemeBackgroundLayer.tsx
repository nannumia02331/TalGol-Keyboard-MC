import React, { useEffect, useId, useRef } from 'react';
import { LayoutBackgroundConfig, LiveWallpaperPreset } from '../types/keyboard';

interface ThemeBackgroundLayerProps {
  config: LayoutBackgroundConfig;
  className?: string;
  staticPreview?: boolean;
}

function LiveWallpaperCanvas({
  preset,
  staticPreview = false,
}: {
  preset: LiveWallpaperPreset;
  staticPreview?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let lastFrameTime = 0;
    let width = (canvas.width = canvas.offsetWidth || 400);
    let height = (canvas.height = canvas.offsetHeight || 260);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || 400;
      height = canvas.height = canvas.offsetHeight || 260;
    };
    window.addEventListener('resize', handleResize);

    // Particles state
    const dots = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 47) % width,
      y: (i * 31) % height,
      r: 4 + (i % 5) * 4,
      vx: ((i % 3) - 1) * 0.45 + 0.15,
      vy: (((i + 1) % 3) - 1) * 0.35 - 0.1,
      hue: 165 + (i % 6) * 14,
    }));

    const cols = Math.max(12, Math.floor(width / 18));
    const drops = Array.from({ length: cols }, (_, i) => (i * 13) % height);
    let t = staticPreview ? 1.4 : 0;

    const drawFrame = () => {
      t += 0.024;
      if (preset === 'aurora_waves') {
        const g = ctx.createLinearGradient(0, 0, width, height);
        g.addColorStop(0, '#090D16');
        g.addColorStop(1, '#0F172A');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);

        for (let w = 0; w < 3; w++) {
          ctx.beginPath();
          ctx.moveTo(0, height);
          for (let x = 0; x <= width; x += 14) {
            const y =
              height * (0.35 + w * 0.18) +
              Math.sin(x * 0.014 + t * (1 + w * 0.35) + w) * 26 +
              Math.cos(x * 0.008 - t * 0.6) * 14;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          const colors = ['rgba(20, 184, 166, 0.22)', 'rgba(14, 165, 233, 0.16)', 'rgba(16, 185, 129, 0.18)'];
          ctx.fillStyle = colors[w];
          ctx.fill();
        }
      } else if (preset === 'floating_bokeh') {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0, 0, width, height);
        for (const d of dots) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < -30) d.x = width + 30;
          if (d.x > width + 30) d.x = -30;
          if (d.y < -30) d.y = height + 30;
          if (d.y > height + 30) d.y = -30;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${d.hue}, 78%, 55%, 0.16)`;
          ctx.fill();
        }
      } else if (preset === 'matrix_rain' || preset === 'neon_rain') {
        ctx.fillStyle = preset === 'neon_rain' ? 'rgba(9, 7, 26, 0.25)' : 'rgba(2, 6, 23, 0.22)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = '11px monospace';
        const chars =
          preset === 'neon_rain'
            ? '★✦◈⚡01TALGOLবাংলা'
            : 'অআইউএকখগঘচছজঝটঠডঢতথদধনপফবভমযরলশষসহ০১২৩৪৫৬৭৮৯';
        for (let i = 0; i < drops.length; i++) {
          ctx.fillStyle =
            preset === 'neon_rain'
              ? i % 2 === 0
                ? '#38BDF8'
                : '#F472B6'
              : '#14B8A6';
          const ch = chars[Math.floor((t * 15 + i * 7) % chars.length)];
          ctx.fillText(ch, i * 18, drops[i]);
          drops[i] += 4.2;
          if (drops[i] > height && Math.random() > 0.96) {
            drops[i] = 0;
          }
        }
      } else if (preset === 'cosmic_nebula') {
        const g = ctx.createLinearGradient(0, 0, width, height);
        g.addColorStop(0, '#0F0726');
        g.addColorStop(0.5, '#1E1B4B');
        g.addColorStop(1, '#311042');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
        for (let i = 0; i < 6; i++) {
          const cx = width * (0.15 + 0.7 * ((Math.sin(t * 0.6 + i * 1.3) + 1) / 2));
          const cy = height * (0.2 + 0.6 * ((Math.cos(t * 0.5 + i * 1.7) + 1) / 2));
          const rad = Math.min(width, height) * (0.28 + (i % 3) * 0.08);
          const rg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
          rg.addColorStop(0, i % 2 === 0 ? 'rgba(236, 72, 153, 0.25)' : 'rgba(56, 189, 248, 0.24)');
          rg.addColorStop(1, 'rgba(15, 23, 42, 0)');
          ctx.fillStyle = rg;
          ctx.fillRect(0, 0, width, height);
        }
      } else if (preset === 'sakura_drift') {
        const g = ctx.createLinearGradient(0, 0, width, height);
        g.addColorStop(0, '#2A1028');
        g.addColorStop(1, '#1E1B4B');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
        for (let i = 0; i < 18; i++) {
          const px = ((i * 53 + t * 22 + Math.sin(t + i) * 14) % (width + 20)) - 10;
          const py = ((i * 39 + t * 18) % (height + 20)) - 10;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(t * 0.9 + i);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(249, 168, 212, 0.65)' : 'rgba(251, 207, 232, 0.55)';
          ctx.beginPath();
          ctx.ellipse(0, 0, 5.5, 2.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (preset === 'starfield') {
        ctx.fillStyle = '#030712';
        ctx.fillRect(0, 0, width, height);
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const alpha = 0.35 + 0.55 * Math.abs(Math.sin(t * 1.6 + i));
          ctx.beginPath();
          ctx.arc((d.x + t * 8) % width, d.y, 1.4 + (i % 2), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
          ctx.fill();
        }
      } else {
        // ripple_grid
        ctx.fillStyle = '#0B132B';
        ctx.fillRect(0, 0, width, height);
        const step = 28;
        for (let x = step / 2; x < width; x += step) {
          for (let y = step / 2; y < height; y += step) {
            const dist = Math.hypot(x - width / 2, y - height / 2);
            const r = 2 + 2.2 * Math.sin(dist * 0.05 - t * 2.5);
            ctx.beginPath();
            ctx.arc(x, y, Math.max(0.8, r), 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(45, 212, 191, 0.32)';
            ctx.fill();
          }
        }
      }
    };

    drawFrame();
    if (staticPreview) {
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.02 }
      );
      observer.observe(canvas);
    }

    const render = (now: number) => {
      if (isVisible && now - lastFrameTime >= 32) {
        lastFrameTime = now;
        drawFrame();
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [preset, staticPreview]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />;
}

interface ParsedLottieDoc {
  w?: number;
  h?: number;
  fr?: number;
  ip?: number;
  op?: number;
  layers?: Array<Record<string, unknown>>;
}

function evalLottieProp(prop: unknown, frame: number, fallback: number[]): number[] {
  if (!prop || typeof prop !== 'object') return fallback;
  const p = prop as { a?: number; k?: unknown };
  if (p.a === 1 && Array.isArray(p.k)) {
    const keyframes = p.k as Array<{ t?: number; s?: number[]; e?: number[] }>;
    if (keyframes.length === 0) return fallback;
    if (frame <= (keyframes[0].t ?? 0)) return keyframes[0].s ?? fallback;
    for (let i = 0; i < keyframes.length - 1; i++) {
      const kf = keyframes[i];
      const nextKf = keyframes[i + 1];
      const t0 = kf.t ?? 0;
      const t1 = nextKf.t ?? t0 + 1;
      if (frame >= t0 && frame <= t1) {
        const s = kf.s ?? fallback;
        const e = kf.e ?? nextKf.s ?? s;
        const ratio = t1 > t0 ? (frame - t0) / (t1 - t0) : 0;
        return s.map((sv, idx) => sv + ((e[idx] ?? sv) - sv) * ratio);
      }
    }
    const last = keyframes[keyframes.length - 1];
    return last.s ?? last.e ?? fallback;
  }
  if (Array.isArray(p.k)) {
    return p.k.map((v) => (typeof v === 'number' ? v : 0));
  }
  if (typeof p.k === 'number') {
    return [p.k];
  }
  return fallback;
}

function lottieColorToCss(colorArr: number[] | undefined, alpha01 = 1): string {
  if (!colorArr || colorArr.length < 3) return `rgba(56, 189, 248, ${alpha01})`;
  const maxComp = Math.max(colorArr[0], colorArr[1], colorArr[2]);
  const scale = maxComp <= 1 ? 255 : 1;
  const r = Math.round(colorArr[0] * scale);
  const g = Math.round(colorArr[1] * scale);
  const b = Math.round(colorArr[2] * scale);
  const a = colorArr.length >= 4 && colorArr[3] <= 1 ? colorArr[3] * alpha01 : alpha01;
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, a))})`;
}

function LottieBackgroundCanvas({
  lottieJson,
  solidColor,
  gradientFrom,
  gradientTo,
  staticPreview = false,
}: {
  lottieJson?: string;
  solidColor: string;
  gradientFrom: string;
  gradientTo: string;
  staticPreview?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let doc: ParsedLottieDoc | null = null;
    if (lottieJson) {
      try {
        const parsed = JSON.parse(lottieJson) as ParsedLottieDoc;
        if (parsed && typeof parsed === 'object') {
          doc = parsed;
        }
      } catch {
        doc = null;
      }
    }

    let animId = 0;
    let isVisible = true;
    let lastFrameTime = 0;
    let width = (canvas.width = canvas.offsetWidth || 400);
    let height = (canvas.height = canvas.offsetHeight || 240);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || 400;
      height = canvas.height = canvas.offsetHeight || 240;
    };
    window.addEventListener('resize', handleResize);

    const startTime = performance.now();

    const drawShapeGroup = (
      items: Array<Record<string, unknown>>,
      frame: number,
      scaleX: number,
      scaleY: number
    ) => {
      let fillStyle: string | null = null;
      let strokeStyle: string | null = null;
      let strokeWidth = 2;

      for (const item of items) {
        if (item.ty === 'fl') {
          const c = evalLottieProp(item.c, frame, [0.22, 0.74, 0.97, 1]);
          const o = evalLottieProp(item.o, frame, [100])[0] / 100;
          fillStyle = lottieColorToCss(c, o);
        } else if (item.ty === 'st') {
          const c = evalLottieProp(item.c, frame, [1, 1, 1, 1]);
          const o = evalLottieProp(item.o, frame, [100])[0] / 100;
          strokeStyle = lottieColorToCss(c, o);
          strokeWidth = evalLottieProp(item.w, frame, [2])[0] * Math.min(scaleX, scaleY);
        }
      }

      for (const item of items) {
        if (item.ty === 'gr' && Array.isArray(item.it)) {
          const tr = (item.it as Array<Record<string, unknown>>).find((sub) => sub.ty === 'tr');
          ctx.save();
          if (tr) {
            const p = evalLottieProp(tr.p, frame, [0, 0]);
            const a = evalLottieProp(tr.a, frame, [0, 0]);
            const s = evalLottieProp(tr.s, frame, [100, 100]);
            const r = evalLottieProp(tr.r, frame, [0])[0];
            const o = evalLottieProp(tr.o, frame, [100])[0] / 100;
            ctx.globalAlpha *= Math.max(0, Math.min(1, o));
            ctx.translate(p[0] * scaleX, p[1] * scaleY);
            ctx.rotate((r * Math.PI) / 180);
            ctx.scale(s[0] / 100, s[1] / 100);
            ctx.translate(-a[0] * scaleX, -a[1] * scaleY);
          }
          drawShapeGroup(item.it as Array<Record<string, unknown>>, frame, scaleX, scaleY);
          ctx.restore();
        } else if (item.ty === 'el') {
          const pos = evalLottieProp(item.p, frame, [0, 0]);
          const size = evalLottieProp(item.s, frame, [60, 60]);
          ctx.beginPath();
          ctx.ellipse(
            pos[0] * scaleX,
            pos[1] * scaleY,
            Math.max(1, (size[0] / 2) * scaleX),
            Math.max(1, (size[1] / 2) * scaleY),
            0,
            0,
            Math.PI * 2
          );
          if (fillStyle) {
            ctx.fillStyle = fillStyle;
            ctx.fill();
          }
          if (strokeStyle) {
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = Math.max(1, strokeWidth);
            ctx.stroke();
          }
        } else if (item.ty === 'rc') {
          const pos = evalLottieProp(item.p, frame, [0, 0]);
          const size = evalLottieProp(item.s, frame, [80, 40]);
          const rx = evalLottieProp(item.r, frame, [8])[0] * Math.min(scaleX, scaleY);
          const rw = size[0] * scaleX;
          const rh = size[1] * scaleY;
          const x = pos[0] * scaleX - rw / 2;
          const y = pos[1] * scaleY - rh / 2;
          ctx.beginPath();
          ctx.roundRect(x, y, rw, rh, Math.min(rx, rw / 2, rh / 2));
          if (fillStyle) {
            ctx.fillStyle = fillStyle;
            ctx.fill();
          }
          if (strokeStyle) {
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = Math.max(1, strokeWidth);
            ctx.stroke();
          }
        } else if (item.ty === 'sr') {
          const pos = evalLottieProp(item.p, frame, [0, 0]);
          const pts = Math.max(3, Math.round(evalLottieProp(item.pt, frame, [5])[0]));
          const orad = evalLottieProp(item.or, frame, [32])[0] * Math.min(scaleX, scaleY);
          const irad = evalLottieProp(item.ir, frame, [14])[0] * Math.min(scaleX, scaleY);
          const rot = (evalLottieProp(item.r, frame, [0])[0] * Math.PI) / 180;
          ctx.beginPath();
          for (let i = 0; i < pts * 2; i++) {
            const rad = i % 2 === 0 ? orad : irad;
            const ang = rot + (i * Math.PI) / pts - Math.PI / 2;
            const px = pos[0] * scaleX + Math.cos(ang) * rad;
            const py = pos[1] * scaleY + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          if (fillStyle) {
            ctx.fillStyle = fillStyle;
            ctx.fill();
          }
          if (strokeStyle) {
            ctx.strokeStyle = strokeStyle;
            ctx.lineWidth = Math.max(1, strokeWidth);
            ctx.stroke();
          }
        }
      }
    };

    const drawAt = (now: number) => {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, gradientFrom || solidColor || '#0F172A');
      grad.addColorStop(1, gradientTo || '#1E1B4B');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const elapsedSec = staticPreview ? 1.2 : (now - startTime) / 1000;
      let drewVectorLayer = false;

      if (doc && Array.isArray(doc.layers) && doc.layers.length > 0) {
        const compW = doc.w || 400;
        const compH = doc.h || 240;
        const fr = doc.fr || 30;
        const ip = doc.ip ?? 0;
        const op = doc.op && doc.op > ip ? doc.op : ip + 90;
        const span = Math.max(1, op - ip);
        const frame = ip + ((elapsedSec * fr) % span);
        const scaleX = width / compW;
        const scaleY = height / compH;

        for (let i = doc.layers.length - 1; i >= 0; i--) {
          const layer = doc.layers[i];
          const lip = typeof layer.ip === 'number' ? layer.ip : ip;
          const lop = typeof layer.op === 'number' ? layer.op : op;
          if (frame < lip || frame > lop) continue;

          const ks = (layer.ks as Record<string, unknown> | undefined) || {};
          const pos = evalLottieProp(ks.p, frame, [compW / 2, compH / 2]);
          const anchor = evalLottieProp(ks.a, frame, [0, 0]);
          const scale = evalLottieProp(ks.s, frame, [100, 100]);
          const rot = evalLottieProp(ks.r, frame, [0])[0];
          const opacity = evalLottieProp(ks.o, frame, [100])[0] / 100;

          if (Array.isArray(layer.shapes)) {
            drewVectorLayer = true;
            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
            ctx.translate(pos[0] * scaleX, pos[1] * scaleY);
            ctx.rotate((rot * Math.PI) / 180);
            ctx.scale(scale[0] / 100, scale[1] / 100);
            ctx.translate(-anchor[0] * scaleX, -anchor[1] * scaleY);
            drawShapeGroup(layer.shapes as Array<Record<string, unknown>>, frame, scaleX, scaleY);
            ctx.restore();
          }
        }
      }

      if (!drewVectorLayer) {
        for (let i = 0; i < 10; i++) {
          const phase = elapsedSec * (0.7 + i * 0.08) + i * 0.9;
          const cx = ((Math.sin(phase) * 0.35 + 0.5) * width + i * 37) % width;
          const cy = (Math.cos(phase * 0.8) * 0.3 + 0.5) * height;
          const r = 16 + (i % 4) * 10 + Math.sin(phase * 1.4) * 4;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(6, r), 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(192, 132, 252, 0.20)';
          ctx.fill();
        }
      }
    };

    drawAt(startTime);
    if (staticPreview) {
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.02 }
      );
      observer.observe(canvas);
    }

    const render = (now: number) => {
      if (isVisible && now - lastFrameTime >= 32) {
        lastFrameTime = now;
        drawAt(now);
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [lottieJson, solidColor, gradientFrom, gradientTo, staticPreview]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />;
}

export const ThemeBackgroundLayer: React.FC<ThemeBackgroundLayerProps> = React.memo(({
  config,
  className = '',
  staticPreview = false,
}) => {
  const overlayAlpha = config.overlayOpacity ?? 0.3;
  const animStyle = config.animationStyle ?? 'aurora';

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {config.type === 'solid' && (
        <div className="absolute inset-0" style={{ backgroundColor: config.solidColor }} />
      )}

      {config.type === 'gradient' && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${config.gradientAngle}deg, ${config.gradientFrom}, ${config.gradientTo})`,
          }}
        />
      )}

      {(config.type === 'image' || config.type === 'gif') && (
        <>
          <div className="absolute inset-0" style={{ backgroundColor: config.solidColor }} />
          {config.mediaUrl && (
            <img
              src={config.mediaUrl}
              alt="Keyboard theme backdrop"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0,${overlayAlpha})` }} />
        </>
      )}

      {config.type === 'video' && (
        <>
          <div className="absolute inset-0" style={{ backgroundColor: config.solidColor }} />
          {config.mediaUrl && (
            <video
              src={config.mediaUrl}
              autoPlay={!staticPreview}
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0,${overlayAlpha})` }} />
        </>
      )}

      {config.type === 'lottie' && (
        <>
          <LottieBackgroundCanvas
            lottieJson={config.lottieJson}
            solidColor={config.solidColor}
            gradientFrom={config.gradientFrom}
            gradientTo={config.gradientTo}
            staticPreview={staticPreview}
          />
          <div className="absolute inset-0" style={{ backgroundColor: `rgba(0,0,0,${Math.min(0.45, overlayAlpha * 0.5)})` }} />
        </>
      )}

      {config.type === 'live_wallpaper' && (
        <LiveWallpaperCanvas
          preset={config.livePreset ?? 'aurora_waves'}
          staticPreview={staticPreview}
        />
      )}

      {config.type === 'animation' && (
        <>
          <div
            className={`absolute inset-0 ${
              staticPreview
                ? ''
                : animStyle === 'pulse'
                ? 'animate-pulse'
                : animStyle === 'nebula_spin'
                ? 'animate-talgol-bg-nebula'
                : animStyle === 'cyber_wave'
                ? 'animate-talgol-bg-cyber'
                : animStyle === 'prism_flow'
                ? 'animate-talgol-bg-prism'
                : animStyle === 'liquid_neon'
                ? 'animate-talgol-bg-liquid'
                : 'animate-talgol-aurora'
            }`}
            style={{
              background:
                animStyle === 'shimmer'
                  ? `linear-gradient(${config.gradientAngle}deg, ${config.gradientFrom}, rgba(255,255,255,0.28), ${config.gradientTo}, ${config.gradientFrom})`
                  : animStyle === 'nebula_spin'
                  ? `conic-gradient(from ${config.gradientAngle}deg at 50% 50%, #312E81, #7C3AED, #EC4899, #06B6D4, #312E81)`
                  : animStyle === 'cyber_wave'
                  ? `linear-gradient(135deg, #090D24 0%, #312E81 30%, #EC4899 65%, #06B6D4 100%)`
                  : animStyle === 'prism_flow'
                  ? `linear-gradient(125deg, #0EA5E9, #8B5CF6, #EC4899, #F59E0B, #10B981, #0EA5E9)`
                  : animStyle === 'liquid_neon'
                  ? `radial-gradient(circle at 22% 28%, rgba(34,211,238,0.68), transparent 55%), radial-gradient(circle at 78% 72%, rgba(236,72,153,0.68), transparent 55%), linear-gradient(140deg, ${config.gradientFrom}, ${config.gradientTo})`
                  : animStyle === 'sunset_glow'
                  ? `linear-gradient(135deg, #4C1D95 0%, #BE185D 45%, #F97316 80%, #FACC15 100%)`
                  : animStyle === 'starlight_drift'
                  ? `linear-gradient(160deg, #020617 0%, #1E1B4B 52%, #0F172A 100%)`
                  : `linear-gradient(${config.gradientAngle}deg, ${config.gradientFrom}, ${config.gradientTo}, ${config.solidColor})`,
              backgroundSize: animStyle === 'nebula_spin' ? '100% 100%' : '240% 240%',
            }}
          />
          {animStyle === 'starlight_drift' && (
            <div
              className={`absolute -inset-4 pointer-events-none ${staticPreview ? '' : 'animate-talgol-bg-starlight'}`}
              style={{
                backgroundImage:
                  'radial-gradient(circle at 18% 24%, rgba(255,255,255,0.92) 1.5px, transparent 2.5px), radial-gradient(circle at 52% 18%, rgba(125,211,252,0.88) 1.8px, transparent 3px), radial-gradient(circle at 82% 34%, rgba(244,114,182,0.85) 1.4px, transparent 2.4px), radial-gradient(circle at 30% 72%, rgba(254,240,138,0.85) 1.6px, transparent 2.6px), radial-gradient(circle at 72% 76%, rgba(255,255,255,0.9) 1.5px, transparent 2.5px)',
                backgroundSize: '120px 100px',
              }}
            />
          )}
        </>
      )}

      {config.backdropPattern && config.backdropPattern !== 'none' && (
        <BackdropPatternOverlay pattern={config.backdropPattern} />
      )}
    </div>
  );
});

const BackdropPatternOverlay: React.FC<{ pattern: NonNullable<LayoutBackgroundConfig['backdropPattern']> }> = ({
  pattern,
}) => {
  const uid = useId().replace(/:/g, '');
  if (pattern === 'snowflakes') {
    return (
      <div
        className="absolute inset-0 opacity-65 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 14% 20%, rgba(255,255,255,0.85) 1.5px, transparent 2px), radial-gradient(circle at 42% 12%, rgba(255,255,255,0.65) 1px, transparent 1.6px), radial-gradient(circle at 78% 26%, rgba(255,255,255,0.8) 1.5px, transparent 2px), radial-gradient(circle at 26% 64%, rgba(255,255,255,0.6) 1.2px, transparent 1.8px), radial-gradient(circle at 65% 74%, rgba(255,255,255,0.75) 1.5px, transparent 2px), radial-gradient(circle at 88% 58%, rgba(255,255,255,0.7) 1.2px, transparent 1.8px)',
          backgroundSize: '120px 110px',
        }}
      />
    );
  }

  if (pattern === 'polka_pink') {
    return (
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 138, 178, 0.55) 4px, transparent 4.5px)',
          backgroundSize: '26px 26px',
        }}
      />
    );
  }

  if (pattern === 'starlight') {
    return (
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 18%, rgba(254, 240, 138, 0.85) 1.3px, transparent 2px), radial-gradient(circle at 54% 14%, rgba(255, 255, 255, 0.9) 1.4px, transparent 2px), radial-gradient(circle at 82% 24%, rgba(254, 240, 138, 0.8) 1.6px, transparent 2.2px), radial-gradient(circle at 32% 48%, rgba(255, 255, 255, 0.65) 1px, transparent 1.6px), radial-gradient(circle at 74% 68%, rgba(254, 240, 138, 0.7) 1.2px, transparent 1.8px)',
          backgroundSize: '130px 100px',
        }}
      />
    );
  }

  if (pattern === 'fireflies') {
    return (
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 16% 24%, rgba(253, 224, 71, 0.45) 0px, transparent 18px), radial-gradient(circle at 52% 45%, rgba(253, 224, 71, 0.35) 0px, transparent 22px), radial-gradient(circle at 84% 28%, rgba(167, 243, 208, 0.35) 0px, transparent 20px), radial-gradient(circle at 30% 78%, rgba(253, 224, 71, 0.32) 0px, transparent 18px), radial-gradient(circle at 74% 82%, rgba(250, 204, 21, 0.38) 0px, transparent 24px)',
        }}
      />
    );
  }

  if (pattern === 'lucky_coins') {
    return (
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(251, 191, 36, 0.75) 5px, rgba(217, 119, 6, 0.35) 7px, transparent 8px)',
          backgroundSize: '64px 56px',
          backgroundPosition: '12px 8px',
        }}
      />
    );
  }

  if (pattern === 'tropical_beach') {
    return (
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-x-0 top-[44%] h-[18%] opacity-75"
          style={{ background: 'linear-gradient(180deg, #06B6D4 0%, #0284C7 100%)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[38%] opacity-90"
          style={{ background: 'linear-gradient(180deg, #FDE68A 0%, #FCD34D 100%)' }}
        />
        <div className="absolute top-3 right-6 w-8 h-8 rounded-full bg-yellow-300/80 blur-[1px]" />
      </div>
    );
  }

  if (pattern === 'cyber_grid') {
    return (
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(236, 72, 153, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.22) 1px, transparent 1px)',
          backgroundSize: '28px 24px',
        }}
      />
    );
  }

  if (pattern === 'daisy_meadow') {
    return (
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
        aria-hidden="true"
      >
        {/* Top-left large white daisy */}
        <g transform="translate(28, 36)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-22"
              rx="10"
              ry="20"
              fill="#FFFFFF"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="11" fill="#FBBF24" />
        </g>
        {/* Top-right flower */}
        <g transform="translate(295, 22)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-16"
              rx="8"
              ry="15"
              fill="#FFFFFF"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="8" fill="#F59E0B" />
        </g>
        {/* Bottom-right mid flower */}
        <g transform="translate(210, 148)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-14"
              rx="6.5"
              ry="13"
              fill="#FFFFFF"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="7" fill="#FBBF24" />
        </g>
      </svg>
    );
  }

  if (pattern === 'plaid_red') {
    return (
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(10, 5, 5, 0.55) 0 26px, transparent 26px 52px), repeating-linear-gradient(0deg, rgba(10, 5, 5, 0.55) 0 26px, transparent 26px 52px)',
        }}
      />
    );
  }

  if (pattern === 'omnom_green') {
    return (
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <circle cx="242" cy="72" r="24" fill="#FFFFFF" stroke="#1F2937" strokeWidth="3" />
        <circle cx="286" cy="74" r="25" fill="#FFFFFF" stroke="#1F2937" strokeWidth="3" />
        <circle cx="248" cy="74" r="7.5" fill="#111827" />
        <circle cx="280" cy="75" r="7.5" fill="#111827" />
        <path d="M210 112 Q265 135 320 110" fill="none" stroke="#1F2937" strokeWidth="3" />
        <polygon points="222,116 232,126 240,118" fill="#FFFFFF" stroke="#1F2937" strokeWidth="1.5" />
      </svg>
    );
  }

  if (pattern === 'scrapbook_pastel') {
    return (
      <div
        className="absolute inset-0 pointer-events-none opacity-55"
        style={{
          backgroundImage:
            'linear-gradient(12deg, rgba(191, 219, 254, 0.65) 0 18%, transparent 18%), radial-gradient(circle at 82% 18%, rgba(244, 114, 182, 0.55) 3px, transparent 4px), radial-gradient(circle at 18% 24%, rgba(96, 165, 250, 0.55) 2.5px, transparent 3.5px)',
          backgroundSize: '100% 100%, 72px 72px, 84px 84px',
        }}
      />
    );
  }

  if (pattern === 'petal_hearts') {
    return (
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 28%, rgba(244, 63, 94, 0.45) 4px, transparent 5px), radial-gradient(circle at 74% 68%, rgba(251, 113, 133, 0.5) 5px, transparent 6px), radial-gradient(circle at 48% 18%, rgba(225, 29, 72, 0.35) 3px, transparent 4px)',
          backgroundSize: '96px 76px',
        }}
      />
    );
  }

  if (pattern === 'nature_crystal_dew') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Multi-zone nature atmosphere: Sunny blue sky -> lush green bokeh meadow -> turquoise water + gold sun reflection */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 38% 26% at 55% 92%, rgba(254, 240, 138, 0.72) 0%, rgba(250, 204, 21, 0.25) 45%, transparent 78%),
              radial-gradient(ellipse 95% 42% at 50% 48%, rgba(74, 222, 128, 0.92) 0%, rgba(34, 197, 94, 0.85) 48%, transparent 82%),
              radial-gradient(circle at 18% 42%, rgba(190, 242, 100, 0.65) 0%, transparent 28%),
              radial-gradient(circle at 82% 52%, rgba(163, 230, 53, 0.55) 0%, transparent 32%),
              linear-gradient(180deg, #38BDF8 0%, #60A5FA 14%, #93C5FD 26%, #4ADE80 46%, #16A34A 66%, #0EA5E9 82%, #0284C7 100%)
            `,
          }}
        />
        <svg
          viewBox="0 0 400 280"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`ncd-cloud-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#E0F2FE" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`ncd-leaf-bright-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BEF264" />
              <stop offset="55%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id={`ncd-leaf-wet-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#84CC16" />
              <stop offset="55%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
            <radialGradient id={`ncd-pink-petal-${uid}`} cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FBCFE8" />
              <stop offset="45%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#BE185D" />
            </radialGradient>
            <linearGradient id={`ncd-morpho-blue-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="45%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>

          {/* Soft sky clouds */}
          <ellipse cx="62" cy="18" rx="75" ry="20" fill={`url(#ncd-cloud-${uid})`} />
          <ellipse cx="195" cy="14" rx="95" ry="22" fill={`url(#ncd-cloud-${uid})`} />
          <ellipse cx="322" cy="20" rx="72" ry="18" fill={`url(#ncd-cloud-${uid})`} />

          {/* Lush bokeh light orbs in meadow */}
          <circle cx="52" cy="128" r="24" fill="#BEF264" fillOpacity="0.28" />
          <circle cx="145" cy="148" r="30" fill="#FEF08A" fillOpacity="0.24" />
          <circle cx="255" cy="130" r="26" fill="#86EFAC" fillOpacity="0.3" />
          <circle cx="348" cy="154" r="28" fill="#A3E635" fillOpacity="0.26" />
          <circle cx="96" cy="94" r="14" fill="#FFFFFF" fillOpacity="0.22" />
          <circle cx="305" cy="96" r="16" fill="#FEF9C3" fillOpacity="0.25" />

          {/* Calm turquoise water shimmer ripples at bottom */}
          <ellipse cx="225" cy="252" rx="140" ry="18" fill="#FDE047" fillOpacity="0.26" />
          <ellipse cx="235" cy="264" rx="100" ry="12" fill="#FEF9C3" fillOpacity="0.32" />
          <path d="M130 246 Q210 242 290 247" stroke="#E0F2FE" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
          <path d="M165 259 Q235 255 315 260" stroke="#FEF08A" strokeOpacity="0.55" strokeWidth="1.6" fill="none" />

          {/* Upper-right sunlit leaves overhanging */}
          <g transform="translate(318, -4) scale(1.12)">
            <path d="M12 2 C32 10, 58 14, 74 3 C60 22, 34 26, 12 2 Z" fill={`url(#ncd-leaf-bright-${uid})`} />
            <path d="M22 15 C46 22, 66 34, 76 50 C54 46, 32 32, 22 15 Z" fill={`url(#ncd-leaf-bright-${uid})`} />
            <path d="M42 26 C58 42, 68 60, 68 82 C52 66, 40 48, 42 26 Z" fill="#22C55E" fillOpacity="0.95" />
            <circle cx="48" cy="22" r="2.4" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="58" cy="40" r="1.8" fill="#E0F2FE" fillOpacity="0.88" />
          </g>

          {/* Bottom-left dewdrop leaves elevated slightly to frame bottom row and spacebar */}
          <g transform="translate(-8, 198)">
            <path d="M0 82 C16 32, 58 16, 94 28 C68 58, 38 78, 0 82 Z" fill={`url(#ncd-leaf-wet-${uid})`} />
            <path d="M18 82 C44 42, 104 30, 154 48 C114 72, 66 82, 18 82 Z" fill={`url(#ncd-leaf-bright-${uid})`} />
            <path d="M72 82 C100 40, 160 28, 212 48 C176 72, 122 82, 72 82 Z" fill={`url(#ncd-leaf-wet-${uid})`} />
            <path d="M148 82 C176 54, 224 46, 264 64 C228 78, 186 82, 148 82 Z" fill="#22C55E" />
            {/* Leaf veins */}
            <path d="M14 74 Q48 44 82 32" stroke="#ECFCCB" strokeOpacity="0.45" strokeWidth="1" fill="none" />
            <path d="M42 74 Q94 48 142 48" stroke="#ECFCCB" strokeOpacity="0.45" strokeWidth="1" fill="none" />
            {/* Realistic dewdrops on leaves */}
            <circle cx="58" cy="44" r="3.6" fill="#E0F2FE" fillOpacity="0.9" stroke="#FFFFFF" strokeWidth="0.8" />
            <circle cx="56.6" cy="42.6" r="1.2" fill="#FFFFFF" />
            <circle cx="122" cy="52" r="4.5" fill="#E0F2FE" fillOpacity="0.9" stroke="#FFFFFF" strokeWidth="0.9" />
            <circle cx="120.4" cy="50.4" r="1.4" fill="#FFFFFF" />
            <circle cx="176" cy="56" r="3.2" fill="#E0F2FE" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="0.7" />
          </g>

          {/* Left pink cosmos/hibiscus blossom */}
          <g transform="translate(38, 246) scale(1.12)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-11.5"
                rx="7.4"
                ry="12.5"
                fill={`url(#ncd-pink-petal-${uid})`}
                stroke="#FDF2F8"
                strokeWidth="0.7"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#FDE047" stroke="#EA580C" strokeWidth="0.9" />
          </g>

          {/* Center-left second pink blossom beneath spacebar */}
          <g transform="translate(194, 250) scale(1.06)">
            {[15, 87, 159, 231, 303].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-11"
                rx="7"
                ry="12"
                fill={`url(#ncd-pink-petal-${uid})`}
                stroke="#FDF2F8"
                strokeWidth="0.7"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle cx="0" cy="0" r="4" fill="#FACC15" stroke="#D97706" strokeWidth="0.9" />
          </g>

          {/* Iridescent Blue Morpho Butterfly perched visibly at bottom-left */}
          <g transform="translate(102, 224) rotate(-14) scale(1.18)">
            {/* Left wing */}
            <path
              d="M0 0 C-10 -22, -30 -24, -28 -6 C-26 4, -14 10, 0 4 Z"
              fill={`url(#ncd-morpho-blue-${uid})`}
              stroke="#0F172A"
              strokeWidth="2.2"
            />
            <path
              d="M0 4 C-14 6, -24 14, -18 22 C-10 26, -2 18, 0 8 Z"
              fill="#0284C7"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {/* Right wing */}
            <path
              d="M2 0 C12 -22, 32 -22, 30 -4 C28 6, 14 10, 2 4 Z"
              fill={`url(#ncd-morpho-blue-${uid})`}
              stroke="#0F172A"
              strokeWidth="2.2"
            />
            <path
              d="M2 4 C16 6, 26 14, 20 22 C12 26, 4 18, 2 8 Z"
              fill="#0284C7"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {/* Wing highlights & dots */}
            <circle cx="-22" cy="-10" r="1.2" fill="#FFFFFF" />
            <circle cx="-24" cy="-4" r="1" fill="#FFFFFF" />
            <circle cx="24" cy="-9" r="1.2" fill="#FFFFFF" />
            <circle cx="26" cy="-3" r="1" fill="#FFFFFF" />
            {/* Body & antennae */}
            <ellipse cx="1" cy="5" rx="2.2" ry="9" fill="#0F172A" />
            <path d="M0 -3 Q-5 -11 -9 -12" stroke="#0F172A" strokeWidth="1.1" fill="none" />
            <path d="M2 -3 Q7 -11 11 -12" stroke="#0F172A" strokeWidth="1.1" fill="none" />
          </g>
        </svg>
      </div>
    );
  }

  return null;
};
