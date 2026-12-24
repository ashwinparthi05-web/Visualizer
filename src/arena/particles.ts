interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export function rgba(hex: string, alpha: number): string {
  if (hex.startsWith('hsl') || hex.startsWith('rgb')) return hex;
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export class ParticleSystem {
  private items: Particle[] = [];
  private readonly maxItems: number;

  constructor(maxItems = 260) {
    this.maxItems = maxItems;
  }

  public burst(x: number, y: number, color: string, count = 18, speed = 150): void {
    for (let i = 0; i < count; i++) {
      if (this.items.length >= this.maxItems) this.items.shift();
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = speed * (0.45 + Math.random() * 0.75);
      this.items.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 35,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.5,
        size: 2.5 + Math.random() * 3.5,
        color,
      });
    }
  }

  public sparks(x: number, y: number, color: string, count = 12): void {
    for (let i = 0; i < count; i++) {
      if (this.items.length >= this.maxItems) this.items.shift();
      this.items.push({
        x: x + (Math.random() - 0.5) * 40,
        y,
        vx: (Math.random() - 0.5) * 90,
        vy: -(80 + Math.random() * 140),
        life: 0,
        maxLife: 0.6 + Math.random() * 0.5,
        size: 2 + Math.random() * 3,
        color,
      });
    }
  }

  public update(dt: number): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const p = this.items[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.items.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 180 * dt;
      p.vx *= 0.98;
    }
  }

  public draw(ctx: CanvasRenderingContext2D): void {
    for (const p of this.items) {
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#1f1d2b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.6 + 0.5 * alpha), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
}

export function drawCyberGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  accent: string,
  spacing = 42
): void {
  // Sunny warm cream-to-pastel sky gradient
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#fffdf7');
  grad.addColorStop(1, rgba(accent, 0.14));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle playful graph-paper grid
  ctx.strokeStyle = rgba(accent, 0.16);
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= w; x += spacing) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += spacing) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

export function drawCornerPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  accent: string,
  title?: string
): void {
  ctx.save();
  // Hard comic drop shadow
  ctx.fillStyle = '#1f1d2b';
  ctx.fillRect(x + 3, y + 3, w, h);

  // Crisp white comic panel
  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#1f1d2b';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);

  if (title) {
    ctx.fillStyle = rgba(accent, 0.28);
    ctx.fillRect(x + 1, y + 1, w - 2, 23);
    ctx.strokeStyle = '#1f1d2b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y + 24);
    ctx.lineTo(x + w, y + 24);
    ctx.stroke();
    ctx.fillStyle = '#1f1d2b';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, x + 10, y + 12.5);
  }
  ctx.restore();
}

const LIGHT_TEXT_SET = new Set(['#f1f5f9', '#fff7ed', '#e2e8f0', '#ffe4e6', '#ffffff', '#f8fafc']);

export function drawGlowText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  color: string,
  align: CanvasTextAlign = 'center'
): void {
  const finalColor = LIGHT_TEXT_SET.has(color.toLowerCase()) ? '#1f1d2b' : color;
  ctx.save();
  ctx.font = `700 ${size}px "JetBrains Mono", monospace`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = finalColor;
  ctx.fillText(text, x, y);
  ctx.restore();
}
