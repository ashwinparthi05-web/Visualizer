import { ParticleSystem, drawCyberGrid, drawGlowText, rgba } from '../particles';
import { FeedbackCallback, WorldController } from './WorldCanvasEngine';

// ---------------------------------------------------------------------------
// 1. ARRAY FOREST
// ---------------------------------------------------------------------------
export function createArrayForest(emit: FeedbackCallback): WorldController {
  let arr: number[] = [23, 7, 45, 12, 89, 34, 56, 18];
  let colors: string[] = [];
  let t = 0;
  let mode: 'idle' | 'linear' | 'binary' | 'sort' = 'idle';
  let timer = 0;
  let target = 0;
  let cursor = -1;
  let bLo = 0, bHi = 0, bMid = -1;
  let sortI = 0, sortJ = 0;
  let lastOp = 'READY', lastTime = 'O(1)', lastSpace = 'O(1)';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  const resetColors = () => { colors = arr.map(() => '#10B981'); };
  const tileX = (i: number, w: number) => {
    const gap = 10;
    const ew = Math.min(68, Math.floor((w - 110 - gap * (arr.length - 1)) / Math.max(1, arr.length)));
    const total = arr.length * (ew + gap) - gap;
    return { x: (w - total) / 2 + i * (ew + gap), ew };
  };

  return {
    init(w, h) {
      lastW = w; lastH = h;
      arr = [23, 7, 45, 12, 89, 34, 56, 18];
      mode = 'idle'; cursor = -1; bMid = -1; lastOp = 'READY'; lastTime = 'O(1)'; lastSpace = 'O(1)';
      resetColors();
    },
    update(dt, w, h) {
      lastW = w; lastH = h; t += dt; particles.update(dt);
      if (mode === 'idle') return;
      timer -= dt;
      if (timer > 0) return;

      if (mode === 'linear') {
        timer = 0.34;
        if (cursor < arr.length) {
          resetColors();
          if (arr[cursor] === target) {
            colors[cursor] = '#F59E0B';
            const { x, ew } = tileX(cursor, lastW);
            particles.burst(x + ew / 2, lastH * 0.56, '#F59E0B', 24, 170);
            mode = 'idle';
            emit({ toast: `Found ${target} at index [${cursor}]!`, toastColor: '#10B981', scoreDelta: 60, xpDelta: 25, sound: 'success', triggers: ['array:linear'] });
          } else {
            colors[cursor] = '#06B6D4';
            emit({ sound: 'tick' });
            cursor++;
          }
        } else {
          mode = 'idle'; resetColors();
          emit({ toast: `${target} not found in the grove.`, toastColor: '#EF4444', sound: 'error', triggers: ['array:linear'] });
        }
      } else if (mode === 'binary') {
        timer = 0.5;
        if (bLo <= bHi) {
          bMid = Math.floor((bLo + bHi) / 2);
          resetColors();
          for (let i = 0; i < arr.length; i++) if (i < bLo || i > bHi) colors[i] = '#334155';
          colors[bMid] = '#F59E0B';
          if (arr[bMid] === target) {
            colors[bMid] = '#10B981';
            const { x, ew } = tileX(bMid, lastW);
            particles.burst(x + ew / 2, lastH * 0.56, '#10B981', 26, 180);
            mode = 'idle';
            emit({ toast: `Binary hit! ${target} at [${bMid}].`, toastColor: '#10B981', scoreDelta: 90, xpDelta: 35, sound: 'success', triggers: ['array:binary', 'array:boss'] });
          } else if (arr[bMid] < target) {
            emit({ sound: 'tick' }); bLo = bMid + 1;
          } else {
            emit({ sound: 'tick' }); bHi = bMid - 1;
          }
        } else {
          mode = 'idle'; bMid = -1; resetColors();
          emit({ toast: `${target} not found (binary search).`, toastColor: '#EF4444', sound: 'error', triggers: ['array:binary', 'array:boss'] });
        }
      } else if (mode === 'sort') {
        timer = 0.14;
        if (sortI < arr.length - 1) {
          resetColors();
          for (let k = arr.length - sortI; k < arr.length; k++) colors[k] = '#10B981';
          colors[sortJ] = '#F59E0B'; colors[sortJ + 1] = '#F59E0B';
          if (arr[sortJ] > arr[sortJ + 1]) {
            [arr[sortJ], arr[sortJ + 1]] = [arr[sortJ + 1], arr[sortJ]];
            colors[sortJ] = '#F43F5E'; colors[sortJ + 1] = '#F43F5E';
            emit({ sound: 'swap' });
          }
          sortJ++;
          if (sortJ >= arr.length - sortI - 1) { sortJ = 0; sortI++; }
        } else {
          mode = 'idle'; resetColors();
          particles.burst(lastW / 2, lastH * 0.5, '#10B981', 30, 200);
          emit({ toast: 'Array Forest sorted ascending!', toastColor: '#10B981', scoreDelta: 80, xpDelta: 30, sound: 'success', triggers: ['array:sort', 'array:boss'] });
        }
      }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#10B981');
      // Sunny forest hills
      const floorY = h * 0.72;
      ctx.fillStyle = '#dcf8e5';
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      for (let x = 0; x <= w; x += 24) ctx.lineTo(x, floorY - 26 - Math.sin(x * 0.012) * 18);
      ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8fe3a8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const y = floorY - 26 - Math.sin(x * 0.012) * 18;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      const maxVal = Math.max(...arr, 1);
      const baseTileY = h * 0.62;
      const tileH = 54;

      arr.forEach((v, i) => {
        const { x, ew } = tileX(i, w);
        const col = colors[i] ?? '#8fe3a8';
        const bob = Math.sin(t * 2 + i * 0.55) * 2.5;
        const treeH = 38 + Math.round((v / maxVal) * Math.min(135, h * 0.34));
        const cx = x + ew / 2;

        // Playful cartoon pine tree spire behind each array element
        ctx.fillStyle = rgba(col, 0.32);
        ctx.beginPath();
        ctx.moveTo(cx, baseTileY - treeH + bob);
        ctx.lineTo(cx - ew * 0.36, baseTileY - 6 + bob);
        ctx.lineTo(cx + ew * 0.36, baseTileY - 6 + bob);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Tile box with hard comic shadow
        ctx.fillStyle = '#1f1d2b';
        ctx.fillRect(x + 3, baseTileY + bob + 3, ew, tileH);
        ctx.fillStyle = i === cursor || i === bMid ? '#ffd84d' : col === '#10B981' ? '#dcf8e5' : col === '#334155' ? '#ece6ff' : col;
        ctx.fillRect(x, baseTileY + bob, ew, tileH);
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = i === cursor || i === bMid ? 2.8 : 2;
        ctx.strokeRect(x, baseTileY + bob, ew, tileH);

        drawGlowText(ctx, String(v), cx, baseTileY + tileH / 2 + bob, 17, '#1f1d2b');

        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillStyle = '#4a4760';
        ctx.textAlign = 'center';
        ctx.fillText(`[${i}]`, cx, baseTileY + tileH + 16 + bob);

        if (mode === 'binary' && (i === bLo || i === bMid || i === bHi)) {
          const tag = i === bMid ? 'MID' : i === bLo ? 'LO' : 'HI';
          ctx.fillStyle = i === bMid ? '#b45309' : '#2563eb';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.fillText(tag, cx, baseTileY + tileH + 31 + bob);
        }
      });

      particles.draw(ctx);
    },
    runAction(action, payload) {
      const val = Math.max(1, Math.min(999, Math.round(Number(payload?.value ?? 42)) || 42));
      if (action === 'insert') {
        if (arr.length >= 11) { emit({ toast: 'Forest grove is full (max 11)!', toastColor: '#EF4444', sound: 'error' }); return; }
        arr.push(val); resetColors(); colors[arr.length - 1] = '#06B6D4';
        const { x, ew } = tileX(arr.length - 1, lastW);
        particles.burst(x + ew / 2, lastH * 0.62, '#10B981', 16, 130);
        lastOp = `INSERT ${val}`; lastTime = 'O(1)'; lastSpace = 'O(1)';
        emit({ toast: `Planted ${val} at index [${arr.length - 1}]`, toastColor: '#10B981', scoreDelta: 20, xpDelta: 15, sound: 'tick', triggers: ['array:insert'], achievements: ['first_insert'] });
      } else if (action === 'delete') {
        if (!arr.length) { emit({ toast: 'Array is already empty!', toastColor: '#EF4444', sound: 'error' }); return; }
        const removed = arr.pop()!; resetColors();
        lastOp = `DELETE ${removed}`; lastTime = 'O(1)'; lastSpace = 'O(1)';
        emit({ toast: `Removed ${removed} from end.`, toastColor: '#F43F5E', scoreDelta: 15, xpDelta: 10, sound: 'swap', triggers: ['array:delete'] });
      } else if (action === 'linearSearch') {
        mode = 'linear'; target = val; cursor = 0; timer = 0;
        lastOp = `LINEAR(${val})`; lastTime = 'O(n)'; lastSpace = 'O(1)';
        emit({ toast: `Scanning grove linearly for ${val}...`, toastColor: '#06B6D4', scoreDelta: 10 });
      } else if (action === 'binarySearch') {
        arr.sort((a, b) => a - b); resetColors();
        mode = 'binary'; target = val; bLo = 0; bHi = arr.length - 1; bMid = -1; timer = 0;
        lastOp = `BINARY(${val})`; lastTime = 'O(log n)'; lastSpace = 'O(1)';
        emit({ toast: `Auto-sorted! Binary hunting ${val}...`, toastColor: '#F59E0B', scoreDelta: 15 });
      } else if (action === 'bubbleSort') {
        mode = 'sort'; sortI = 0; sortJ = 0; timer = 0;
        lastOp = 'BUBBLE SORT'; lastTime = 'O(n²)'; lastSpace = 'O(1)';
        emit({ toast: 'Bubble Sort sweeping the forest!', toastColor: '#06B6D4', scoreDelta: 10 });
      } else if (action === 'reset') {
        this.init(lastW, lastH);
        emit({ toast: 'Array Forest reset.', toastColor: '#94A3B8', sound: 'tick' });
      }
    },
    getQuickStats: () => [
      { label: 'SIZE', value: String(arr.length), accent: '#10B981' },
      { label: 'MIN', value: arr.length ? String(Math.min(...arr)) : '—', accent: '#06B6D4' },
      { label: 'MAX', value: arr.length ? String(Math.max(...arr)) : '—', accent: '#F59E0B' },
    ],
    getComplexity: () => ({ time: lastTime, space: lastSpace, op: lastOp }),
  };
}

// ---------------------------------------------------------------------------
// 2. STACK VOLCANO
// ---------------------------------------------------------------------------
export function createStackVolcano(emit: FeedbackCallback): WorldController {
  const MAX_CAP = 9;
  let stack: number[] = [42, 17, 88, 23];
  let t = 0;
  let flare = 0;
  let peekPulse = 0;
  let popFly: { val: number; y: number; a: number } | null = null;
  let lastOp = 'READY';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  return {
    init(w, h) {
      lastW = w; lastH = h; stack = [42, 17, 88, 23]; flare = 0; peekPulse = 0; popFly = null; lastOp = 'READY';
    },
    update(dt, w, h) {
      lastW = w; lastH = h; t += dt;
      flare = Math.max(0, flare - dt * 1.4);
      peekPulse = Math.max(0, peekPulse - dt * 1.8);
      particles.update(dt);
      if (popFly) {
        popFly.y -= 260 * dt;
        popFly.a = Math.max(0, popFly.a - dt * 1.8);
        if (popFly.a <= 0) popFly = null;
      }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#F97316');
      const cx = w / 2, base = h - 22;

      // Sunny cartoon volcano silhouette
      ctx.fillStyle = '#ffe8d6';
      ctx.beginPath();
      ctx.moveTo(cx - 58, h * 0.25);
      ctx.lineTo(cx + 58, h * 0.25);
      ctx.lineTo(cx + w * 0.36, base);
      ctx.lineTo(cx - w * 0.36, base);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1f1d2b';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Sunny bubbling crater
      const lava = 0.72 + Math.sin(t * 2.2) * 0.1 + flare * 0.18;
      ctx.fillStyle = rgba('#ff7a7a', lava);
      ctx.beginPath();
      ctx.ellipse(cx, h * 0.25, 58 + flare * 14, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1f1d2b';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Cream LIFO chamber walls
      const bw = 152, bh = Math.min(34, Math.floor((h - 96) / MAX_CAP) - 3);
      const sx = cx - bw / 2;
      const bottomY = base - 16;

      ctx.fillStyle = 'rgba(255, 253, 247, 0.92)';
      ctx.fillRect(sx - 8, bottomY - MAX_CAP * (bh + 4), bw + 16, MAX_CAP * (bh + 4) + 4);
      ctx.strokeStyle = '#1f1d2b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx - 8, bottomY - MAX_CAP * (bh + 4));
      ctx.lineTo(sx - 8, bottomY + 4);
      ctx.lineTo(sx + bw + 8, bottomY + 4);
      ctx.lineTo(sx + bw + 8, bottomY - MAX_CAP * (bh + 4));
      ctx.stroke();

      const blockPalette = ['#ffd84d', '#ffb37a', '#ff9ec4', '#ff8c8c', '#ffe57f'];
      stack.forEach((v, i) => {
        const y = bottomY - (i + 1) * (bh + 4);
        const isTop = i === stack.length - 1;
        const fillCol = isTop && peekPulse > 0 ? '#8fe3a8' : blockPalette[i % blockPalette.length];
        ctx.fillStyle = '#1f1d2b';
        ctx.fillRect(sx + 2, y + 2, bw, bh);
        ctx.fillStyle = fillCol;
        ctx.fillRect(sx, y, bw, bh);
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = isTop ? 2.5 : 1.8;
        ctx.strokeRect(sx, y, bw, bh);
        drawGlowText(ctx, String(v), cx, y + bh / 2, 16, '#1f1d2b');

        if (isTop) {
          ctx.fillStyle = '#c2410c';
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillText('◄ TOP', sx + bw + 16, y + bh / 2 + 4);
        }
      });

      if (!stack.length) {
        ctx.fillStyle = '#77738c';
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('[ EMPTY STACK ]', cx, bottomY - 40);
      }

      if (popFly) {
        ctx.save();
        ctx.globalAlpha = popFly.a;
        ctx.fillStyle = '#ffb37a';
        ctx.fillRect(sx, popFly.y, bw, bh);
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = 2;
        ctx.strokeRect(sx, popFly.y, bw, bh);
        drawGlowText(ctx, String(popFly.val), cx, popFly.y + bh / 2, 16, '#1f1d2b');
        ctx.restore();
      }

      particles.draw(ctx);
    },
    runAction(action, payload) {
      const val = Math.max(1, Math.min(999, Math.round(Number(payload?.value ?? 55)) || 55));
      if (action === 'push') {
        if (stack.length >= MAX_CAP) {
          flare = 1;
          particles.sparks(lastW / 2, lastH * 0.25, '#EF4444', 28);
          emit({ toast: 'STACK OVERFLOW! Capacity 9 reached.', toastColor: '#EF4444', sound: 'error', scoreDelta: 50, xpDelta: 25, triggers: ['stack:overflow'], achievements: ['stack_overflow'] });
          return;
        }
        stack.push(val); flare = 0.55; lastOp = `PUSH ${val}`;
        particles.sparks(lastW / 2, lastH * 0.35, '#FB923C', 10);
        emit({ toast: `PUSH ${val} → TOP`, toastColor: '#F97316', scoreDelta: 25, xpDelta: 15, sound: 'tick', triggers: ['stack:push'] });
      } else if (action === 'pop') {
        if (!stack.length) { emit({ toast: 'STACK UNDERFLOW! Volcano is empty.', toastColor: '#EF4444', sound: 'error' }); return; }
        const v = stack.pop()!;
        popFly = { val: v, y: lastH * 0.48, a: 1 };
        flare = 0.7; lastOp = `POP → ${v}`;
        particles.sparks(lastW / 2, lastH * 0.32, '#F59E0B', 14);
        emit({ toast: `POPPED ${v} from TOP`, toastColor: '#F59E0B', scoreDelta: 25, xpDelta: 15, sound: 'swap', triggers: ['stack:pop'] });
      } else if (action === 'peek') {
        if (!stack.length) { emit({ toast: 'Stack is empty!', toastColor: '#EF4444', sound: 'error' }); return; }
        peekPulse = 1; lastOp = `PEEK → ${stack[stack.length - 1]}`;
        emit({ toast: `PEEK TOP = ${stack[stack.length - 1]}`, toastColor: '#F59E0B', scoreDelta: 15, xpDelta: 10, sound: 'value', triggers: ['stack:peek'] });
      } else if (action === 'clear') {
        stack = []; flare = 1; lastOp = 'ERUPT CLEAR';
        particles.burst(lastW / 2, lastH * 0.4, '#F97316', 42, 230);
        emit({ toast: 'VOLCANIC ERUPTION! Stack cleared.', toastColor: '#EF4444', scoreDelta: 40, xpDelta: 20, sound: 'success', triggers: ['stack:clear'] });
      } else if (action === 'reset') {
        this.init(lastW, lastH);
        emit({ toast: 'Stack Volcano reset.', toastColor: '#94A3B8', sound: 'tick' });
      }
    },
    getQuickStats: () => [
      { label: 'DEPTH', value: `${stack.length}/${MAX_CAP}`, accent: '#F97316' },
      { label: 'TOP', value: stack.length ? String(stack[stack.length - 1]) : 'EMPTY', accent: '#F59E0B' },
      { label: 'BOTTOM', value: stack.length ? String(stack[0]) : 'EMPTY', accent: '#94A3B8' },
    ],
    getComplexity: () => ({ time: 'O(1)', space: 'O(n)', op: lastOp }),
  };
}

// ---------------------------------------------------------------------------
// 3. QUEUE RAILWAY
// ---------------------------------------------------------------------------
export function createQueueRailway(emit: FeedbackCallback): WorldController {
  const MAX_Q = 8;
  let q: number[] = [15, 32, 7, 61, 44];
  let trackOffset = 0;
  let peekPulse = 0;
  let depart: { val: number; x: number; a: number } | null = null;
  let lastOp = 'READY';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  return {
    init(w, h) {
      lastW = w; lastH = h; q = [15, 32, 7, 61, 44]; depart = null; peekPulse = 0; lastOp = 'READY';
    },
    update(dt, w, h) {
      lastW = w; lastH = h;
      trackOffset = (trackOffset + 72 * dt) % 32;
      peekPulse = Math.max(0, peekPulse - dt * 1.8);
      particles.update(dt);
      if (depart) {
        depart.x -= 280 * dt;
        depart.a = Math.max(0, depart.a - dt * 1.7);
        if (depart.a <= 0) depart = null;
      }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#3B82F6');
      const trackY = h * 0.56;

      // Sunny pastel skyline backdrop
      for (let i = 0; i < 18; i++) {
        const bh = 42 + ((i * 37) % 72);
        const bx = (i * w) / 18;
        ctx.fillStyle = i % 2 === 0 ? '#ddf0ff' : '#ece6ff';
        ctx.fillRect(bx + 2, trackY - 58 - bh, w / 20, bh);
        ctx.strokeStyle = 'rgba(31, 29, 43, 0.14)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 2, trackY - 58 - bh, w / 20, bh);
      }

      // Ties & rails
      ctx.fillStyle = '#fde68a';
      ctx.strokeStyle = '#1f1d2b';
      ctx.lineWidth = 1.2;
      for (let x = -trackOffset; x < w + 32; x += 32) {
        ctx.fillRect(x, trackY + 34, 20, 7);
        ctx.strokeRect(x, trackY + 34, 20, 7);
      }
      ctx.strokeStyle = '#1f1d2b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, trackY + 33); ctx.lineTo(w, trackY + 33);
      ctx.moveTo(0, trackY + 42); ctx.lineTo(w, trackY + 42);
      ctx.stroke();

      // Station labels
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#2563eb'; ctx.textAlign = 'left';
      ctx.fillText('◄ FRONT (DEQUEUE)', 20, trackY - 52);
      ctx.fillStyle = '#6d28d9'; ctx.textAlign = 'right';
      ctx.fillText('REAR (ENQUEUE) ◄', w - 20, trackY - 52);

      const cw = Math.min(82, Math.floor((w - 110) / Math.max(q.length, 5)));
      const gap = 12;
      const total = q.length * (cw + gap) - gap;
      const sx = (w - total) / 2;
      const pastelCars = ['#8ecbff', '#8fe3a8', '#c3b1ff', '#ffd84d', '#ff9ec4'];

      q.forEach((v, i) => {
        const x = sx + i * (cw + gap);
        const y = trackY - 26;
        const col = i === 0 && peekPulse > 0 ? '#ffd84d' : pastelCars[i % pastelCars.length];

        // Connector link
        if (i < q.length - 1) {
          ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x + cw, y + 36); ctx.lineTo(x + cw + gap, y + 36); ctx.stroke();
        }
        ctx.fillStyle = '#1f1d2b';
        ctx.fillRect(x + 2, y + 2, cw, 54);
        ctx.fillStyle = col;
        ctx.fillRect(x, y, cw, 54);
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = i === 0 ? 2.6 : 2;
        ctx.strokeRect(x, y, cw, 54);

        // Window accent
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.fillRect(x + 8, y + 7, cw - 16, 13);
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x + 8, y + 7, cw - 16, 13);

        // Wheels
        ctx.fillStyle = '#1f1d2b';
        ctx.beginPath();
        ctx.arc(x + 14, y + 57, 6, 0, Math.PI * 2);
        ctx.arc(x + cw - 14, y + 57, 6, 0, Math.PI * 2);
        ctx.fill();

        drawGlowText(ctx, String(v), x + cw / 2, y + 36, 17, '#1f1d2b');
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillStyle = '#4a4760'; ctx.textAlign = 'center';
        ctx.fillText(i === 0 ? 'FRONT' : i === q.length - 1 ? 'REAR' : `[${i}]`, x + cw / 2, y - 10);
      });

      if (!q.length) {
        ctx.fillStyle = '#77738c'; ctx.font = '700 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('[ EMPTY TRACK ]', w / 2, trackY);
      }

      if (depart) {
        ctx.save();
        ctx.globalAlpha = depart.a;
        ctx.fillStyle = '#ff9ec4';
        ctx.fillRect(depart.x, trackY - 26, 76, 54);
        ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 2;
        ctx.strokeRect(depart.x, trackY - 26, 76, 54);
        drawGlowText(ctx, String(depart.val), depart.x + 38, trackY + 4, 17, '#1f1d2b');
        ctx.restore();
      }
      particles.draw(ctx);
    },
    runAction(action, payload) {
      const val = Math.max(1, Math.min(999, Math.round(Number(payload?.value ?? 77)) || 77));
      if (action === 'enqueue') {
        if (q.length >= MAX_Q) { emit({ toast: 'Platform full (max 8 cars)!', toastColor: '#EF4444', sound: 'error' }); return; }
        q.push(val); lastOp = `ENQUEUE ${val}`;
        particles.burst(lastW * 0.78, lastH * 0.56, '#3B82F6', 14, 120);
        emit({ toast: `Car ${val} joined REAR of train.`, toastColor: '#3B82F6', scoreDelta: 25, xpDelta: 15, sound: 'tick', triggers: ['queue:enqueue'] });
      } else if (action === 'dequeue') {
        if (!q.length) { emit({ toast: 'Queue underflow! No cars waiting.', toastColor: '#EF4444', sound: 'error' }); return; }
        const v = q.shift()!;
        depart = { val: v, x: lastW * 0.22, a: 1 };
        lastOp = `DEQUEUE → ${v}`;
        emit({ toast: `Car ${v} departed from FRONT!`, toastColor: '#10B981', scoreDelta: 30, xpDelta: 18, sound: 'swap', triggers: ['queue:dequeue'] });
      } else if (action === 'peek') {
        if (!q.length) { emit({ toast: 'Queue is empty!', toastColor: '#EF4444', sound: 'error' }); return; }
        peekPulse = 1; lastOp = `PEEK → ${q[0]}`;
        emit({ toast: `Front car is ${q[0]}.`, toastColor: '#F59E0B', scoreDelta: 15, xpDelta: 10, sound: 'value', triggers: ['queue:peek'] });
      } else if (action === 'clear') {
        q = []; lastOp = 'CLEAR';
        emit({ toast: 'Track cleared.', toastColor: '#F43F5E', scoreDelta: 20, xpDelta: 15, sound: 'swap', triggers: ['queue:clear'] });
      } else if (action === 'reset') {
        this.init(lastW, lastH);
        emit({ toast: 'Queue Railway reset.', toastColor: '#94A3B8', sound: 'tick' });
      }
    },
    getQuickStats: () => [
      { label: 'CARS', value: `${q.length}/${MAX_Q}`, accent: '#3B82F6' },
      { label: 'FRONT', value: q.length ? String(q[0]) : 'EMPTY', accent: '#06B6D4' },
      { label: 'REAR', value: q.length ? String(q[q.length - 1]) : 'EMPTY', accent: '#A78BFA' },
    ],
    getComplexity: () => ({ time: 'O(1)', space: 'O(n)', op: lastOp }),
  };
}

// ---------------------------------------------------------------------------
// 4. SORTING COLOSSEUM
// ---------------------------------------------------------------------------
export function createSortingColosseum(emit: FeedbackCallback): WorldController {
  interface Step { a: number; b: number; swap: boolean }
  let vals: number[] = [];
  let heights: number[] = [];
  let steps: Step[] = [];
  let idx = 0;
  let playing = false;
  let done = false;
  let timer = 0;
  let speed = 0.055;
  let comps = 0, swaps = 0;
  let algo = 'NONE';
  let activeA = -1, activeB = -1;
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  const randomize = () => {
    vals = Array.from({ length: 24 }, () => 12 + Math.floor(Math.random() * 86));
    heights = vals.map(() => 0);
    steps = []; idx = 0; playing = false; done = false; comps = 0; swaps = 0; algo = 'NONE'; activeA = -1; activeB = -1;
  };

  const prepare = (kind: 'bubble' | 'selection' | 'insertion' | 'quick') => {
    const a = [...vals];
    steps = []; idx = 0; comps = 0; swaps = 0; done = false; playing = true; timer = 0;
    if (kind === 'bubble') {
      algo = 'BUBBLE SORT';
      for (let i = 0; i < a.length - 1; i++)
        for (let j = 0; j < a.length - i - 1; j++) {
          steps.push({ a: j, b: j + 1, swap: false });
          if (a[j] > a[j + 1]) { steps.push({ a: j, b: j + 1, swap: true }); [a[j], a[j + 1]] = [a[j + 1], a[j]]; }
        }
    } else if (kind === 'selection') {
      algo = 'SELECTION SORT';
      for (let i = 0; i < a.length - 1; i++) {
        let min = i;
        for (let j = i + 1; j < a.length; j++) { steps.push({ a: min, b: j, swap: false }); if (a[j] < a[min]) min = j; }
        if (min !== i) { steps.push({ a: i, b: min, swap: true }); [a[i], a[min]] = [a[min], a[i]]; }
      }
    } else if (kind === 'insertion') {
      algo = 'INSERTION SORT';
      for (let i = 1; i < a.length; i++) {
        let j = i;
        while (j > 0 && a[j - 1] > a[j]) {
          steps.push({ a: j - 1, b: j, swap: false });
          steps.push({ a: j - 1, b: j, swap: true });
          [a[j - 1], a[j]] = [a[j], a[j - 1]]; j--;
        }
      }
    } else {
      algo = 'QUICK SORT';
      const qs = (lo: number, hi: number) => {
        if (lo >= hi) return;
        const p = a[hi]; let i = lo - 1;
        for (let j = lo; j < hi; j++) {
          steps.push({ a: j, b: hi, swap: false });
          if (a[j] <= p) { i++; if (i !== j) { steps.push({ a: i, b: j, swap: true }); [a[i], a[j]] = [a[j], a[i]]; } }
        }
        if (i + 1 !== hi) { steps.push({ a: i + 1, b: hi, swap: true }); [a[i + 1], a[hi]] = [a[hi], a[i + 1]]; }
        qs(lo, i); qs(i + 2, hi);
      };
      qs(0, a.length - 1);
    }
    emit({ toast: `${algo} battle started!`, toastColor: '#06B6D4', scoreDelta: 15, triggers: [`sort:${kind}`] });
  };

  return {
    init(w, h) { lastW = w; lastH = h; randomize(); },
    update(dt, w, h) {
      lastW = w; lastH = h; particles.update(dt);
      const maxH = h - 92;
      vals.forEach((v, i) => {
        const th = (v / 100) * maxH;
        heights[i] += (th - heights[i]) * Math.min(1, dt * 14);
      });
      if (!playing || done) return;
      timer -= dt;
      if (timer > 0) return;
      timer = speed;
      if (idx < steps.length) {
        const st = steps[idx++];
        activeA = st.a; activeB = st.b;
        if (st.swap) { [vals[st.a], vals[st.b]] = [vals[st.b], vals[st.a]]; swaps++; }
        else comps++;
      } else {
        done = true; playing = false; activeA = -1; activeB = -1;
        particles.burst(lastW / 2, lastH * 0.45, '#10B981', 34, 210);
        emit({ toast: `${algo} complete! (${swaps} swaps, ${comps} comps)`, toastColor: '#10B981', scoreDelta: 100, xpDelta: 40, sound: 'success', triggers: ['sort:done'], achievements: ['first_sort'] });
      }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#06B6D4');
      const pad = 28;
      const bw = (w - pad * 2) / vals.length;
      const baseY = h - 42;

      vals.forEach((v, i) => {
        const x = pad + i * bw;
        const barH = heights[i];
        const isAct = i === activeA || i === activeB;
        const col = done ? '#8fe3a8' : isAct ? '#ffd84d' : `hsl(${190 + v * 0.7}, 82%, 78%)`;
        ctx.fillStyle = col;
        ctx.fillRect(x + 2, baseY - barH, Math.max(4, bw - 4), barH);
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = isAct ? 2.2 : 1.5;
        ctx.strokeRect(x + 2, baseY - barH, Math.max(4, bw - 4), barH);
        ctx.fillStyle = '#1f1d2b';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        if (bw >= 24) ctx.fillText(String(v), x + bw / 2, baseY + 14);
      });

      // Light comic progress track
      const pct = steps.length ? idx / steps.length : 0;
      ctx.fillStyle = '#ece6ff';
      ctx.fillRect(pad, h - 18, w - pad * 2, 7);
      ctx.fillStyle = done ? '#8fe3a8' : '#8ecbff';
      ctx.fillRect(pad, h - 18, (w - pad * 2) * pct, 7);
      ctx.strokeStyle = '#1f1d2b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pad, h - 18, w - pad * 2, 7);

      particles.draw(ctx);
    },
    runAction(action) {
      if (action === 'prepareBubble') prepare('bubble');
      else if (action === 'prepareSelection') prepare('selection');
      else if (action === 'prepareInsertion') prepare('insertion');
      else if (action === 'prepareQuick') prepare('quick');
      else if (action === 'togglePlay') {
        if (!steps.length) { prepare('bubble'); return; }
        playing = !playing;
        emit({ toast: playing ? 'Resumed' : 'Paused', toastColor: '#06B6D4', sound: 'tick' });
      } else if (action === 'faster') { speed = Math.max(0.012, speed / 1.8); emit({ toast: 'Speed increased ⚡', toastColor: '#F59E0B', sound: 'tick' }); }
      else if (action === 'slower') { speed = Math.min(0.32, speed * 1.8); emit({ toast: 'Speed slowed', toastColor: '#94A3B8', sound: 'tick' }); }
      else if (action === 'randomize') { randomize(); emit({ toast: 'Bars shuffled!', toastColor: '#06B6D4', scoreDelta: 10, sound: 'swap', triggers: ['sort:shuffle'] }); }
    },
    getQuickStats: () => [
      { label: 'COMPS', value: String(comps), accent: '#F59E0B' },
      { label: 'SWAPS', value: String(swaps), accent: '#F43F5E' },
      { label: 'LEFT', value: String(Math.max(0, steps.length - idx)), accent: '#06B6D4' },
    ],
    getComplexity: () => ({ time: algo.includes('QUICK') ? 'O(n log n)' : 'O(n²)', space: algo.includes('QUICK') ? 'O(log n)' : 'O(1)', op: algo }),
  };
}
