import { useEffect, useRef } from 'react';

/**
 * Draggable shoot-to-score canvas game. Drag the ball and release to shoot;
 * the ball is affected by gravity and bounces off the rim, backboard, and floor.
 * Colors are read live from the theme's CSS variables so it recolors with the
 * light/dark toggle. Ported from the approved design prototype.
 */
export function HoopsGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const W = 520;
    const H = 300;
    const R = 14;
    const FLOOR = H - 24;
    const START = { x: 90, y: FLOOR - R };
    const rim = { x: 428, y: 108, w: 52 };
    const boardX = rim.x + rim.w + 8;
    const GRAV = 0.34;
    const BOUNCE = 0.58;
    const DT = 0.55;

    const g = {
      ball: { ...START, vx: 0, vy: 0 },
      flying: false,
      drag: null as { x: number; y: number } | null,
      score: 0,
      attempts: 0,
      scoredThis: false,
      msg: '',
      airTime: 0,
      rot: 0,
    };

    const css = (n: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(n).trim();

    const pos = (ev: MouseEvent | TouchEvent) => {
      const r = cv.getBoundingClientRect();
      const p = 'touches' in ev ? ev.touches[0] : ev;
      return {
        x: (p.clientX - r.left) * (W / r.width),
        y: (p.clientY - r.top) * (H / r.height),
      };
    };

    const down = (ev: MouseEvent | TouchEvent) => {
      if (g.flying) return;
      const p = pos(ev);
      if (Math.hypot(p.x - g.ball.x, p.y - g.ball.y) < R * 2.6) {
        g.drag = p;
        ev.preventDefault();
      }
    };
    const move = (ev: MouseEvent | TouchEvent) => {
      if (g.drag) {
        g.drag = pos(ev);
        ev.preventDefault();
      }
    };
    const up = () => {
      if (!g.drag) return;
      const dx = g.ball.x - g.drag.x;
      const dy = g.ball.y - g.drag.y;
      const d = Math.hypot(dx, dy);
      if (d > 12) {
        const cap = Math.min(d * 0.155, 21) / d;
        g.ball.vx = dx * cap;
        g.ball.vy = dy * cap;
        g.flying = true;
        g.scoredThis = false;
        g.attempts++;
        g.msg = '';
        g.airTime = 0;
      }
      g.drag = null;
    };

    cv.addEventListener('mousedown', down);
    cv.addEventListener('touchstart', down, { passive: false });
    window.addEventListener('mousemove', move);
    cv.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('mouseup', up);
    cv.addEventListener('touchend', up);

    const reset = () => {
      g.ball = { ...START, vx: 0, vy: 0 };
      g.flying = false;
      g.rot = 0;
    };

    let raf = 0;
    const step = () => {
      const ink = css('--ink') || '#1c1a17';
      const faint = css('--faint') || '#8a8178';
      const accent = css('--accent') || '#3b6fd4';
      const line = css('--line') || '#ddd';

      if (g.flying) {
        const b = g.ball;
        const prevY = b.y;
        b.vy += GRAV * DT;
        b.vx *= 0.999;
        b.x += b.vx * DT;
        b.y += b.vy * DT;
        g.airTime++;
        // score: fall through the hoop from above
        if (
          !g.scoredThis &&
          b.vy > 0 &&
          prevY <= rim.y &&
          b.y > rim.y &&
          b.x > rim.x + 8 &&
          b.x < rim.x + rim.w - 8
        ) {
          g.scoredThis = true;
          g.score++;
          g.msg = ['Swish!', 'Bucket!', 'Coach approves.', 'Nothing but net.'][g.score % 4];
        }
        // rim endpoints are solid: bounce off them
        (
          [
            [rim.x, rim.y],
            [rim.x + rim.w, rim.y],
          ] as const
        ).forEach((pt) => {
          const ddx = b.x - pt[0];
          const ddy = b.y - pt[1];
          const dist = Math.hypot(ddx, ddy);
          const min = R + 4;
          if (dist < min && dist > 0.01) {
            const nx = ddx / dist;
            const ny = ddy / dist;
            b.x = pt[0] + nx * min;
            b.y = pt[1] + ny * min;
            const dot = b.vx * nx + b.vy * ny;
            if (dot < 0) {
              b.vx -= (1 + BOUNCE) * dot * nx;
              b.vy -= (1 + BOUNCE) * dot * ny;
            }
          }
        });
        // backboard
        if (b.vx > 0 && b.x + R > boardX && b.y > rim.y - 56 && b.y < FLOOR) {
          b.x = boardX - R;
          b.vx = -Math.abs(b.vx) * 0.62;
          if (!g.msg && !g.scoredThis) g.msg = 'Off the glass…';
        }
        // floor bounce, then roll to a stop
        if (b.y + R > FLOOR) {
          b.y = FLOOR - R;
          if (Math.abs(b.vy) > 1.4) {
            b.vy = -Math.abs(b.vy) * 0.52;
            b.vx *= 0.88;
          } else {
            b.vy = 0;
            b.vx *= 0.9;
          }
        }
        const still =
          b.y + R >= FLOOR - 0.5 && Math.abs(b.vx) < 0.25 && Math.abs(b.vy) < 0.5;
        if (still || b.x > W + R * 2 || b.x < -R * 2 || g.airTime > 700) {
          if (!g.scoredThis && g.attempts) {
            g.msg = ['Short arm!', 'So close.', 'Run it back.'][g.attempts % 3];
          }
          reset();
        }
      }

      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = line;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, H - 24);
      ctx.lineTo(W, H - 24);
      ctx.stroke();
      // backboard + rim post
      ctx.strokeStyle = faint;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(rim.x + rim.w + 8, rim.y - 52);
      ctx.lineTo(rim.x + rim.w + 8, rim.y + 8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rim.x + rim.w + 8, rim.y + 8);
      ctx.lineTo(rim.x + rim.w + 8, H - 24);
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(rim.x, rim.y);
      ctx.lineTo(rim.x + rim.w, rim.y);
      ctx.stroke();
      ctx.strokeStyle = faint;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(rim.x + 4 + (i * (rim.w - 8)) / 4, rim.y + 2);
        ctx.lineTo(rim.x + rim.w / 2 + (i - 2) * 5, rim.y + 30);
        ctx.stroke();
      }
      // aim guide: predicted arc
      if (g.drag) {
        const dx = g.ball.x - g.drag.x;
        const dy = g.ball.y - g.drag.y;
        const d = Math.hypot(dx, dy);
        if (d > 12) {
          const cap = Math.min(d * 0.155, 21) / d;
          let px = g.ball.x;
          let py = g.ball.y;
          const pvx = dx * cap;
          let pvy = dy * cap;
          ctx.fillStyle = accent;
          for (let i = 0; i < 44; i++) {
            pvy += GRAV * DT;
            px += pvx * DT;
            py += pvy * DT;
            if (i % 3 === 0) {
              ctx.globalAlpha = Math.max(0.1, 0.55 - i * 0.01);
              ctx.beginPath();
              ctx.arc(px, py, 3, 0, 7);
              ctx.fill();
            }
            if (py > FLOOR) break;
          }
          ctx.globalAlpha = 1;
        }
      }
      // ball with spin
      if (g.flying) g.rot += g.ball.vx * 0.045 * DT;
      ctx.save();
      ctx.translate(g.ball.x, g.ball.y);
      ctx.rotate(g.rot);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.moveTo(-R, 0);
      ctx.lineTo(R, 0);
      ctx.moveTo(0, -R);
      ctx.quadraticCurveTo(R * 0.9, 0, 0, R);
      ctx.moveTo(0, -R);
      ctx.quadraticCurveTo(-R * 0.9, 0, 0, R);
      ctx.stroke();
      ctx.restore();
      // scoreboard
      ctx.fillStyle = ink;
      ctx.font = '600 15px -apple-system, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`${g.score} / ${g.attempts}`, 16, 28);
      if (g.msg) {
        ctx.fillStyle = faint;
        ctx.font = '600 13px -apple-system, sans-serif';
        ctx.fillText(g.msg, 16, 48);
      }
      raf = requestAnimationFrame(step);
    };
    step();

    return () => {
      cancelAnimationFrame(raf);
      cv.removeEventListener('mousedown', down);
      cv.removeEventListener('touchstart', down);
      window.removeEventListener('mousemove', move);
      cv.removeEventListener('touchmove', move);
      window.removeEventListener('mouseup', up);
      cv.removeEventListener('touchend', up);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={520}
      height={300}
      role="img"
      aria-label="Mini basketball game: drag the ball and release to shoot at the hoop."
      className="block h-auto w-full cursor-grab touch-none rounded-xl bg-chip"
    />
  );
}
