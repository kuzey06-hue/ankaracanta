import { useRef, useEffect, useCallback, useState } from 'react';

export interface BagDimensions {
  width: number;
  height: number;
  gusset: number;
  topFold: number;
  bottomFold: number;
}

interface Props {
  image: HTMLImageElement | null;
  dimensions: BagDimensions;
  showHandles: boolean;
  showShadow: boolean;
  backgroundColor: string;
  handleColor: string;
  realistic: boolean;
}

const INNER_COLOR = '#f0ebe3'; // white interior lip
const DEFAULT_RGB = { r: 214, g: 210, b: 204 };

type RGB = { r: number; g: number; b: number };

const clamp = (v: number) => Math.min(255, Math.max(0, Math.round(v)));
const shade = (c: RGB, f: number) => `rgb(${clamp(c.r * f)},${clamp(c.g * f)},${clamp(c.b * f)})`;
const lum = (c: RGB) => (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;

export default function BagMockupCanvas({ image, dimensions, showHandles, showShadow, backgroundColor, handleColor, realistic }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const noiseRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ w: 1000, h: 750 });
  const [palette, setPalette] = useState<RGB>(DEFAULT_RGB);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!image) { setPalette(DEFAULT_RGB); return; }
    try {
      const s = 24;
      const oc = document.createElement('canvas');
      oc.width = s; oc.height = s;
      const octx = oc.getContext('2d');
      if (!octx) return;
      octx.drawImage(image, 0, 0, s, s);
      const d = octx.getImageData(0, 0, s, s).data;
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      setPalette({ r: r / n, g: g / n, b: b / n });
    } catch { setPalette(DEFAULT_RGB); }
  }, [image]);

  const getNoise = useCallback(() => {
    if (noiseRef.current) return noiseRef.current;
    const n = document.createElement('canvas');
    n.width = n.height = 140;
    const nc = n.getContext('2d');
    if (nc) {
      const id = nc.createImageData(140, 140);
      for (let i = 0; i < id.data.length; i += 4) {
        const v = 120 + Math.random() * 135;
        id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
        id.data[i + 3] = 255;
      }
      nc.putImageData(id, 0, 0);
    }
    noiseRef.current = n;
    return n;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CW = size.w, CH = size.h;
    if (CW < 2 || CH < 2) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(CW * dpr);
    canvas.height = Math.round(CH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, CW, CH);

    const faceLum = lum(palette);
    const isLight = faceLum > 0.6;
    const borderCol = shade(palette, 0.42);
    const bgRgb = hexToRgb(backgroundColor);

    // ---------- LAYOUT ----------
    const { width: bw, height: bh, gusset } = dimensions;
    const depthK = 0.42, depthKy = 0.28;
    const projW = bw + gusset * depthK;
    const projH = bh + gusset * depthKy;
    const availW = CW * 0.6, availH = CH * 0.62;
    const scale = Math.min(availW / projW, availH / projH);

    const fw = bw * scale, fh = bh * scale;
    const depth = gusset * scale;
    const dxv = -depth * depthK, dyv = -depth * depthKy;

    const silW = fw - dxv, silH = fh - dyv;
    const fx = (CW - silW) / 2 - dxv;
    const fy = (CH - silH) / 2 - dyv + CH * 0.03;

    const FTLx = fx, FTLy = fy;
    const FTRx = fx + fw, FTRy = fy;
    const FBRx = fx + fw, FBRy = fy + fh;
    const FBLx = fx, FBLy = fy + fh;
    const BTLx = fx + dxv, BTLy = fy + dyv;
    const BTRx = fx + fw + dxv, BTRy = fy + dyv;
    const BBLx = fx + dxv, BBLy = fy + fh + dyv;

    const holeInset = fw * 0.3;
    const fHoleLx = fx + holeInset, fHoleLy = fy + fh * 0.035;
    const fHoleRx = fx + fw - holeInset, fHoleRy = fy + fh * 0.035;
    const bHoleLx = fHoleLx + dxv, bHoleLy = fHoleLy + dyv;
    const bHoleRx = fHoleRx + dxv, bHoleRy = fHoleRy + dyv;
    const ropeW = Math.max(5, fw * 0.026);
    const ropeDark = mixHex(handleColor, '#000000', 0.45);
    const ropeMid = handleColor;
    const baseY = fy + fh;

    const paperTexture = (c: CanvasRenderingContext2D, alpha: number) => {
      if (!realistic) return;
      const pat = c.createPattern(getNoise(), 'repeat');
      if (!pat) return;
      c.save();
      c.globalAlpha = alpha;
      c.globalCompositeOperation = 'soft-light';
      c.fillStyle = pat;
      c.fillRect(FTLx - fw, BTLy - fh, fw * 3, fh * 3);
      c.restore();
    };

    // ================= BAG PAINTER =================
    const paintBag = (c: CanvasRenderingContext2D) => {
      const rope = (x1: number, y1: number, cx: number, cy: number, x2: number, y2: number) => {
        c.lineCap = 'round';
        c.strokeStyle = 'rgba(0,0,0,0.22)';
        c.lineWidth = ropeW * 1.2;
        c.beginPath(); c.moveTo(x1 + 2, y1 + 2); c.quadraticCurveTo(cx + 2, cy + 2, x2 + 2, y2 + 2); c.stroke();
        const g = c.createLinearGradient(0, Math.min(y1, cy, y2), 0, Math.max(y1, cy, y2));
        g.addColorStop(0, ropeMid); g.addColorStop(0.5, ropeDark); g.addColorStop(1, ropeMid);
        c.strokeStyle = g; c.lineWidth = ropeW;
        c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = ropeW * 0.3;
        c.beginPath(); c.moveTo(x1, y1 - ropeW * 0.15); c.quadraticCurveTo(cx, cy - ropeW * 0.15, x2, y2 - ropeW * 0.15); c.stroke();
      };

      // back handle
      if (showHandles) rope(bHoleLx, bHoleLy, (bHoleLx + bHoleRx) / 2, BTLy - fh * 0.24, bHoleRx, bHoleRy);

      // left side (from design)
      c.save();
      c.beginPath();
      c.moveTo(FTLx, FTLy); c.lineTo(BTLx, BTLy); c.lineTo(BBLx, BBLy); c.lineTo(FBLx, FBLy); c.closePath();
      c.clip();
      if (image) {
        const iw = image.naturalWidth || image.width;
        const ih = image.naturalHeight || image.height;
        const stripW = Math.max(1, iw * 0.14);
        c.save();
        c.transform(dxv / stripW, dyv / stripW, 0, fh / ih, fx, fy);
        c.drawImage(image, 0, 0, stripW, ih, 0, 0, stripW, ih);
        c.restore();
      } else {
        c.fillStyle = shade(palette, 0.72);
        c.fillRect(BTLx - 2, BTLy - 2, fw + 4, fh + depth + 4);
      }
      const sideShade = c.createLinearGradient(FTLx, 0, BTLx, 0);
      sideShade.addColorStop(0, 'rgba(0,0,0,0.28)');
      sideShade.addColorStop(0.5, 'rgba(0,0,0,0.42)');
      sideShade.addColorStop(1, 'rgba(0,0,0,0.55)');
      c.fillStyle = sideShade;
      c.beginPath();
      c.moveTo(FTLx, FTLy); c.lineTo(BTLx, BTLy); c.lineTo(BBLx, BBLy); c.lineTo(FBLx, FBLy); c.closePath();
      c.fill();
      paperTexture(c, 0.05);
      c.restore();

      // top opening (white)
      c.save();
      const topGrad = c.createLinearGradient((FTLx + FTRx) / 2, FTLy, (BTLx + BTRx) / 2, BTLy);
      topGrad.addColorStop(0, INNER_COLOR);
      topGrad.addColorStop(1, adjustHex(INNER_COLOR, -38));
      c.fillStyle = topGrad;
      c.beginPath();
      c.moveTo(FTLx, FTLy); c.lineTo(FTRx, FTRy); c.lineTo(BTRx, BTRy); c.lineTo(BTLx, BTLy); c.closePath();
      c.fill();
      c.restore();

      // front face
      c.save();
      c.beginPath();
      c.moveTo(FTLx, FTLy); c.lineTo(FTRx, FTRy); c.lineTo(FBRx, FBRy); c.lineTo(FBLx, FBLy); c.closePath();
      c.clip();
      c.fillStyle = shade(palette, 1);
      c.fillRect(FTLx - 1, FTLy - 1, fw + 2, fh + 2);
      if (image) {
        const s = Math.max(fw / image.width, fh / image.height);
        const dw = image.width * s, dh = image.height * s;
        c.drawImage(image, FTLx + (fw - dw) / 2, FTLy + (fh - dh) / 2, dw, dh);
      } else {
        c.fillStyle = shade(palette, isLight ? 0.94 : 1.12);
        c.fillRect(FTLx, FTLy, fw, fh);
        const gap = Math.max(24, fw * 0.09), r = Math.max(2.5, fw * 0.006);
        c.fillStyle = shade(palette, isLight ? 0.86 : 1.25);
        for (let x = FTLx + gap; x < FTRx - gap * 0.5; x += gap)
          for (let y = FTLy + gap; y < FBLy - gap * 0.5; y += gap) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
        c.fillStyle = isLight ? '#8a847a' : 'rgba(255,255,255,0.6)';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = `500 ${Math.max(13, fw * 0.05)}px "Inter", sans-serif`;
        c.fillText('Tasarımınızı yükleyin', fx + fw / 2, fy + fh / 2);
        c.font = `400 ${Math.max(11, fw * 0.032)}px "Inter", sans-serif`;
        c.fillText('(çanta rengi tasarıma göre oluşur)', fx + fw / 2, fy + fh / 2 + fw * 0.06);
        c.textBaseline = 'alphabetic';
      }
      // lighting
      const faceLight = c.createLinearGradient(FTLx, 0, FTRx, 0);
      faceLight.addColorStop(0, 'rgba(0,0,0,0.22)');
      faceLight.addColorStop(0.18, 'rgba(0,0,0,0.07)');
      faceLight.addColorStop(0.55, 'rgba(255,255,255,0)');
      faceLight.addColorStop(1, 'rgba(255,255,255,0.05)');
      c.fillStyle = faceLight;
      c.fillRect(FTLx, FTLy, fw, fh);
      const faceTop = c.createLinearGradient(0, FTLy, 0, FTLy + fh * 0.1);
      faceTop.addColorStop(0, 'rgba(255,255,255,0.06)');
      faceTop.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = faceTop;
      c.fillRect(FTLx, FTLy, fw, fh * 0.1);
      const faceBot = c.createLinearGradient(0, FBLy - fh * 0.14, 0, FBLy);
      faceBot.addColorStop(0, 'rgba(0,0,0,0)');
      faceBot.addColorStop(1, 'rgba(0,0,0,0.14)');
      c.fillStyle = faceBot;
      c.fillRect(FTLx, FBLy - fh * 0.14, fw, fh * 0.14);
      paperTexture(c, 0.045);
      c.restore();

      // edges
      c.save();
      c.strokeStyle = borderCol;
      c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(FTLx, FTLy); c.lineTo(FTRx, FTRy); c.lineTo(FBRx, FBRy); c.lineTo(FBLx, FBLy); c.closePath();
      c.stroke();
      c.beginPath();
      c.moveTo(FTLx, FTLy); c.lineTo(BTLx, BTLy); c.lineTo(BBLx, BBLy);
      c.moveTo(FTRx, FTRy); c.lineTo(BTRx, BTRy);
      c.moveTo(BTLx, BTLy); c.lineTo(BTRx, BTRy);
      c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.20)';
      c.lineWidth = 1;
      c.beginPath(); c.moveTo(FTLx, FTLy + 1); c.lineTo(FTRx, FTRy + 1); c.stroke();
      c.restore();

      // holes + front handle
      if (showHandles) {
        [[fHoleLx, fHoleLy], [fHoleRx, fHoleRy]].forEach(([hx, hy]) => {
          c.save();
          c.fillStyle = 'rgba(0,0,0,0.35)';
          c.beginPath(); c.ellipse(hx, hy, ropeW * 0.55, ropeW * 0.4, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        });
        rope(fHoleLx, fHoleLy, (fHoleLx + fHoleRx) / 2, fy + fh * 0.4, fHoleRx, fHoleRy);
      }
    };

    // ================= COMPOSITE =================
    // Background
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, CW, CH);
    if (realistic) {
      // studio wall -> floor cyclorama
      const wall = ctx.createLinearGradient(0, 0, 0, CH);
      wall.addColorStop(0, rgba(lightenRgb(bgRgb, 22), 1));
      wall.addColorStop(0.52, rgba(bgRgb, 1));
      wall.addColorStop(1, rgba(darkenRgb(bgRgb, 26), 1));
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, CW, CH);
      // light pool behind the bag
      const pool = ctx.createRadialGradient(CW * 0.5, baseY - fh * 0.55, 0, CW * 0.5, baseY - fh * 0.55, Math.max(CW, CH) * 0.7);
      pool.addColorStop(0, rgba(lightenRgb(bgRgb, 40), 0.55));
      pool.addColorStop(0.55, rgba(bgRgb, 0));
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, CW, CH);
    } else {
      const bgGlow = ctx.createRadialGradient(CW * 0.5, CH * 0.12, 0, CW * 0.5, CH * 0.12, Math.max(CW, CH) * 0.95);
      bgGlow.addColorStop(0, 'rgba(255,255,255,0.14)');
      bgGlow.addColorStop(0.5, 'rgba(255,255,255,0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, CW, CH);
      const bgFloor = ctx.createLinearGradient(0, CH * 0.5, 0, CH);
      bgFloor.addColorStop(0, 'rgba(0,0,0,0)');
      bgFloor.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = bgFloor;
      ctx.fillRect(0, 0, CW, CH);
    }

    // Floor reflection (realistic)
    if (realistic) {
      const off = document.createElement('canvas');
      off.width = canvas.width; off.height = canvas.height;
      const offctx = off.getContext('2d');
      if (offctx) {
        offctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintBag(offctx);
        ctx.save();
        ctx.globalAlpha = 0.2;
        try { ctx.filter = 'blur(1.6px)'; } catch { /* ignore */ }
        ctx.translate(0, baseY * 2);
        ctx.scale(1, -1);
        ctx.drawImage(off, 0, 0, CW, CH);
        ctx.restore();
        // fade reflection into the floor
        const rf = ctx.createLinearGradient(0, baseY, 0, baseY + fh * 0.7);
        rf.addColorStop(0, rgba(bgRgb, 0));
        rf.addColorStop(1, rgba(darkenRgb(bgRgb, 26), 1));
        ctx.fillStyle = rf;
        ctx.fillRect(0, baseY, CW, CH - baseY);
      }
    }

    // Contact shadow
    if (showShadow) {
      ctx.save();
      const cx = fx + fw / 2 + dxv / 2, cy = baseY + 6;
      const rx = silW * 0.62;
      ctx.fillStyle = 'rgba(0,0,0,0.30)';
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, fh * 0.05 + 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.13)';
      ctx.beginPath(); ctx.ellipse(cx + depth * 0.1, cy + 6, rx * 1.12, fh * 0.075 + 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Bag
    paintBag(ctx);

    // Global film grain
    if (realistic) {
      const pat = ctx.createPattern(getNoise(), 'repeat');
      if (pat) {
        ctx.save();
        ctx.globalAlpha = 0.045;
        ctx.globalCompositeOperation = 'overlay';
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, CW, CH);
        ctx.restore();
      }
      // gentle vignette
      const vig = ctx.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * 0.4, CW / 2, CH / 2, Math.max(CW, CH) * 0.72);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.16)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, CW, CH);
    }
  }, [image, dimensions, showHandles, showShadow, backgroundColor, handleColor, realistic, size, palette, getNoise]);

  useEffect(() => { draw(); }, [draw]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-background-800/60 shadow-2xl"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}

// ---- colour helpers ----
function hexToRgb(hex: string): RGB {
  const num = parseInt(hex.replace('#', ''), 16);
  return { r: (num >> 16) & 0xff, g: (num >> 8) & 0xff, b: num & 0xff };
}
const rgba = (c: RGB, a: number) => `rgba(${clamp(c.r)},${clamp(c.g)},${clamp(c.b)},${a})`;
const lightenRgb = (c: RGB, amt: number): RGB => ({ r: c.r + amt, g: c.g + amt, b: c.b + amt });
const darkenRgb = (c: RGB, amt: number): RGB => ({ r: c.r - amt, g: c.g - amt, b: c.b - amt });

function adjustHex(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = clamp((num >> 16) + amount);
  const g = clamp(((num >> 8) & 0xff) + amount);
  const b = clamp((num & 0xff) + amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function mixHex(hexA: string, hexB: string, t: number): string {
  const a = parseInt(hexA.replace('#', ''), 16);
  const b = parseInt(hexB.replace('#', ''), 16);
  const r = clamp(((a >> 16) & 0xff) * (1 - t) + ((b >> 16) & 0xff) * t);
  const g = clamp(((a >> 8) & 0xff) * (1 - t) + ((b >> 8) & 0xff) * t);
  const bl = clamp((a & 0xff) * (1 - t) + (b & 0xff) * t);
  return `#${((r << 16) | (g << 8) | bl).toString(16).padStart(6, '0')}`;
}
