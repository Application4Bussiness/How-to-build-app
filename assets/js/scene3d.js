/* Cảnh 3D mở đầu: quả cầu dữ liệu + 4 nút công cụ nối nhau. Canvas 2D, không thư viện. */
(function () {
  'use strict';
  const RM0 = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ACC = [232, 167, 92];

  function glow(r, rgb, a) {
    const c = document.createElement('canvas'); c.width = c.height = r * 2;
    const g = c.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
    gr.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); gr.addColorStop(.25, 'rgba(' + rgb + ',' + a * .45 + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); return c;
  }
  const ll = (lat, lon) => { lat *= Math.PI / 180; lon *= Math.PI / 180; return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), -Math.cos(lat) * Math.cos(lon)]; };
  const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  const slerp = (a, b, t) => {
    const d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), o = Math.acos(d), s = Math.sin(o) || 1;
    const k1 = Math.sin((1 - t) * o) / s, k2 = Math.sin(t * o) / s;
    return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
  };

  window.Scene3D = function (canvas, labelsBox, opt) {
    opt = opt || {};
    const RM = RM0 && !opt.clock;
    const ctx = canvas.getContext('2d');
    const small = innerWidth < 700;
    const N = small ? 620 : 1150;
    const HUBS = opt.hubs || [
      { n: 'Claude Code', s: 'Người xây ứng dụng', v: ll(28, -38) },
      { n: 'GitHub', s: 'Mã nguồn · trang web', v: ll(-8, 32) },
      { n: 'Apps Script', s: 'Máy chủ xử lý', v: ll(-34, -22) },
      { n: 'Google Sheets', s: 'Kho dữ liệu', v: ll(14, 96) }
    ];
    const LINKS = opt.links || [[0, 1], [1, 2], [2, 3], [3, 1], [0, 2]];
    const HT = opt.ht || HUBS.map((_, i) => .9 + i * .3);
    const pts = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i + .5) / N * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      const t = [Math.cos(th) * r, y, Math.sin(th) * r];
      const k = 2.6 + Math.random() * 3.4, u = Math.random() * 6.283, w = Math.acos(2 * Math.random() - 1);
      pts.push({ t: t, s: [Math.sin(w) * Math.cos(u) * k, Math.cos(w) * k, Math.sin(w) * Math.sin(u) * k], d: Math.random() * .55, b: .45 + Math.random() * .55 });
    }
    const ring = []; for (let i = 0; i < (small ? 110 : 190); i++) ring.push(i / (small ? 110 : 190) * 6.2832);
    const gHub = glow(64, ACC.join(','), .95), gPulse = glow(24, '255,214,160', 1), gSoft = glow(90, ACC.join(','), .22);

    const labels = HUBS.map(h => { const e = document.createElement('div'); e.className = 'hub'; e.innerHTML = '<b>' + h.n + '</b><span>' + h.s + '</span>'; labelsBox.appendChild(e); return e; });

    let W = 0, H = 0, dpr = 1, t0 = performance.now(), run = true, raf = 0, last = 0;
    let heroK = 0, mx = 0, my = 0, tx = 0, ty = 0, rot = 0, mode = opt.mode || 'intro', scrollK = 0;
    const T = RM ? 99 : 0; // giây đã trôi ban đầu
    const resize = () => {
      dpr = Math.min(1.75, devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr | 0; canvas.height = H * dpr | 0; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (!run || RM) frame(performance.now());
    };
    addEventListener('resize', resize);
    addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); }, { passive: true });

    function frame(now) {
      const t = opt.clock ? opt.clock() : RM ? 99 : (now - t0) / 1000 + T, dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      mx += (tx - mx) * .05; my += (ty - my) * .05; rot += dt * .085;
      heroK += ((mode === 'hero' ? 1 : 0) - heroK) * (RM ? 1 : .045); const wide = W > 900;
      // vị trí + kích thước quả cầu
            const cx = W * (wide ? .5 + .17 * heroK : .5), cy = wide ? H * .5 : Math.min(H, innerHeight) * (.46 - .2 * heroK);
      const base = Math.min(W * (wide ? .3 : .44), H * .36) * (1 - scrollK * .15);
      const dist = 3.2 + (1 - ease(t / 2.4)) * 2.6;
      const f = base * 3.2;
      const ry = rot + mx * .55 + (1 - ease(t / 2.4)) * -1.2, rx = -.28 + my * .35;
      const sy = Math.sin(ry), cyy = Math.cos(ry), sx = Math.sin(rx), cxx = Math.cos(rx);
      const P = v => { const x1 = v[0] * cyy + v[2] * sy, z1 = -v[0] * sy + v[2] * cyy, y1 = v[1] * cxx - z1 * sx, z2 = v[1] * sx + z1 * cxx, k = f / (dist + z2); return [cx + x1 * k, cy - y1 * k, z2, k]; };

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      const fade = 1 - scrollK * .7;
      // quầng sáng sau quả cầu
      ctx.globalAlpha = .9 * fade * ease(t / 1.6); const gs = base * 3.1; ctx.drawImage(gSoft, cx - gs / 2, cy - gs / 2, gs, gs);
      // điểm
      for (let i = 0; i < N; i++) {
        const p = pts[i], k = ease((t - p.d) / 1.5);
        const v = k >= 1 ? p.t : [p.s[0] + (p.t[0] - p.s[0]) * k, p.s[1] + (p.t[1] - p.s[1]) * k, p.s[2] + (p.t[2] - p.s[2]) * k];
        const q = P(v); if (q[2] < -dist + .2) continue;
        const front = Math.max(0, Math.min(1, (1 - q[2]) / 2));
        ctx.globalAlpha = (.12 + .72 * front * front) * p.b * fade * Math.min(1, (t - p.d) * 2 + .15);
        const s = (.7 + front * 1.4) * (q[3] / base) * .9;
        ctx.fillStyle = front > .55 ? '#FFE6C4' : '#C9B79C'; ctx.fillRect(q[0] - s / 2, q[1] - s / 2, s, s);
      }
      // vòng quỹ đạo
      const ringA = ease((t - 1.4) / 1.2) * fade * (opt.noRing ? 0 : 1);
      if (ringA > 0) for (let i = 0; i < ring.length; i++) {
        const a = ring[i] + rot * 1.8, r = 1.42, v = [Math.cos(a) * r, Math.sin(a) * r * .18 + Math.cos(a) * .22, Math.sin(a) * r], q = P(v);
        const front = (1 - q[2] / 1.5) / 2; ctx.globalAlpha = ringA * (.08 + .5 * front); ctx.fillStyle = '#E8A75C'; ctx.fillRect(q[0] - .9, q[1] - .9, 1.8, 1.8);
      }
      // đường nối + xung dữ liệu
      LINKS.forEach((L, li) => {
        const p0 = opt.ht ? Math.max(HT[L[0]], HT[L[1]]) + .15 : 1.05 + li * .28, pr = ease((t - p0) / .9); if (pr <= 0) return;
        const a = HUBS[L[0]].v, b = HUBS[L[1]].v, seg = 30, n = Math.max(2, Math.round(seg * pr));
        ctx.beginPath();
        for (let j = 0; j <= n; j++) { const u = j / seg, w = slerp(a, b, u), lift = 1 + .22 * Math.sin(Math.PI * u), q = P([w[0] * lift, w[1] * lift, w[2] * lift]); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
        ctx.globalAlpha = .55 * fade; ctx.strokeStyle = 'rgba(232,167,92,.85)'; ctx.lineWidth = 1.2; ctx.stroke();
        if (pr >= 1) for (let k = 0; k < 2; k++) {
          const u = ((t * .32 + li * .21 + k * .5) % 1), w = slerp(a, b, u), lift = 1 + .22 * Math.sin(Math.PI * u), q = P([w[0] * lift, w[1] * lift, w[2] * lift]);
          const s = 16 * q[3] / base; ctx.globalAlpha = fade * Math.sin(Math.PI * u); ctx.drawImage(gPulse, q[0] - s / 2, q[1] - s / 2, s, s);
        }
      });
      // nút công cụ
      HUBS.forEach((h, i) => {
        const a = ease((t - HT[i]) / .6), q = P(h.v), front = Math.max(0, Math.min(1, (1 - q[2]) / 2));
        if (a > 0) {
          const pulse = 1 + .08 * Math.sin(t * 2.2 + i);
          const s = 46 * pulse * (q[3] / base) * a; ctx.globalAlpha = (.35 + .65 * front) * fade; ctx.drawImage(gHub, q[0] - s / 2, q[1] - s / 2, s, s);
          ctx.globalAlpha = (.5 + .5 * front) * fade; ctx.fillStyle = '#FFF4E3'; ctx.beginPath(); ctx.arc(q[0], q[1], 2.6 * a, 0, 6.283); ctx.fill();
        }
        const e = labels[i]; e.style.transform = 'translate3d(' + (q[0] + 14).toFixed(1) + 'px,' + (q[1] - 12).toFixed(1) + 'px,0)';
        e.style.opacity = (a * (.25 + .75 * front) * fade * (small && mode === 'hero' ? .75 : 1)).toFixed(3);
      });
      ctx.globalAlpha = 1;
      if (opt.onTick) opt.onTick(t);
      if (run && !RM && !dead) raf = requestAnimationFrame(frame);
    }
    let dead = false;
    function start() { if (dead || run || RM) return; run = true; last = 0; raf = requestAnimationFrame(frame); }
    function stop() { run = false; cancelAnimationFrame(raf); }
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !document.hidden ? start() : stop())).observe(canvas);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    resize(); if (!RM) raf = requestAnimationFrame(frame);
    return {
      hero() { mode = 'hero'; },
      skip() { t0 = performance.now() - 4000; mode = 'hero'; },
      scroll(k) { scrollK = k; },
      stop: stop, start: start,
      kill() { dead = true; stop(); labels.forEach(e => e.remove()); }
    };
  };
})();
