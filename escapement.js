/* Original escapement plates for Watch from Scratch.
   Schematic drawings, slowed so the action can be read. Not workshop blueprints. */
(function () {
  const STEEL = '#aeb6bf';
  const STEEL_D = '#5e6771';
  const STEEL_L = '#f4f7fa';
  const GILT = '#c6a15a';
  const GILT_D = '#7a5a22';
  const GILT_L = '#f3e2b4';
  const RUBY = '#c4315a';
  const RUBY_D = '#6d122c';
  const INK = '#2a241c';
  const HAIR = '#7d8cb8';

  const PHASES = {
    lever: ['Lock', 'Unlock', 'Impulse', 'Drop', 'Detached'],
    anchor: ['Recoil', 'Impulse', 'Lock'],
    deadbeat: ['Dead face', 'Impulse', 'Drop'],
    coaxial: ['Lever impulse', 'Radial impulse', 'Lock']
  };

  function smooth(a, b, t) {
    const x = Math.max(0, Math.min(1, (t - a) / (b - a || 1)));
    return x * x * (3 - 2 * x);
  }

  function jewel(ctx, x, y, r) {
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
    g.addColorStop(0, '#ffe0e8');
    g.addColorStop(0.42, RUBY);
    g.addColorStop(1, RUBY_D);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x - r * 0.28, y - r * 0.32, r * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.fill();
  }

  function steelDisc(ctx, r) {
    const g = ctx.createRadialGradient(-r * 0.28, -r * 0.32, r * 0.1, 0, 0, r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.45, STEEL_L);
    g.addColorStop(1, '#8b949e');
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }

  function clubTooth(ctx, R) {
    const root = R * 0.74;
    ctx.beginPath();
    ctx.moveTo(-8, root);
    ctx.lineTo(-9, R * 0.9);
    ctx.lineTo(-4.5, R * 1.02);
    ctx.lineTo(16, R * 0.9);
    ctx.lineTo(9, root);
    ctx.closePath();
  }

  function pointTooth(ctx, R) {
    ctx.beginPath();
    ctx.moveTo(-7.5, R * 0.76);
    ctx.lineTo(0, R * 1.06);
    ctx.lineTo(7.5, R * 0.76);
    ctx.closePath();
  }

  function wheel(ctx, x, y, R, rot, teeth, kind) {
    ctx.save();
    ctx.translate(x, y);
    ctx.save();
    ctx.shadowColor = 'rgba(50, 36, 16, .16)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 7;
    steelDisc(ctx, R * 0.58);
    ctx.restore();
    ctx.rotate(rot);
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.lineWidth = Math.max(2, R * 0.025);
    ctx.lineCap = 'round';
    const spokes = kind === 'finger' ? 4 : 5;
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * 0.12, Math.sin(a) * R * 0.12);
      ctx.lineTo(Math.cos(a) * R * 0.52, Math.sin(a) * R * 0.52);
      ctx.stroke();
    }
    const n = teeth;
    for (let i = 0; i < n; i++) {
      ctx.save();
      ctx.rotate((i / n) * Math.PI * 2);
      if (kind === 'point') pointTooth(ctx, R);
      else if (kind === 'finger') {
        ctx.beginPath();
        ctx.moveTo(-3.2, R * 0.55);
        ctx.lineTo(-2.2, R * 1.02);
        ctx.lineTo(2.2, R * 1.02);
        ctx.lineTo(3.2, R * 0.55);
        ctx.closePath();
      } else clubTooth(ctx, R);
      const grd = ctx.createLinearGradient(-6, R * 0.7, 10, R);
      if (kind === 'finger') {
        grd.addColorStop(0, GILT_L);
        grd.addColorStop(1, GILT_D);
      } else {
        grd.addColorStop(0, '#f7f9fb');
        grd.addColorStop(1, '#9aa3ad');
      }
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = kind === 'finger' ? GILT_D : STEEL_D;
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    jewel(ctx, x, y, Math.max(5.5, R * 0.055));
  }

  function hairspring(ctx, R) {
    ctx.beginPath();
    const turns = 3.6;
    for (let i = 0; i <= 90; i++) {
      const a = (i / 90) * turns * Math.PI * 2;
      const r = 7 + R * 0.34 * (i / 90);
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i) ctx.lineTo(px, py);
      else ctx.moveTo(px, py);
    }
    ctx.strokeStyle = HAIR;
    ctx.lineWidth = 1.35;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  function balance(ctx, x, y, R, ang, rollerJewel) {
    ctx.save();
    ctx.translate(x, y);
    ctx.save();
    ctx.rotate(ang * 0.08);
    hairspring(ctx, R);
    ctx.restore();
    ctx.save();
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.lineWidth = R * 0.1;
    ctx.strokeStyle = GILT;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, R - R * 0.02, -0.4, 1.15);
    ctx.strokeStyle = GILT_L;
    ctx.lineWidth = R * 0.028;
    ctx.stroke();
    ctx.strokeStyle = GILT_D;
    ctx.lineWidth = R * 0.055;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * R * 0.16, Math.sin(a) * R * 0.16);
      ctx.lineTo(Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9);
      ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * R, Math.sin(a) * R, R * 0.048, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? '#d5dce6' : GILT_L;
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = STEEL_D;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = STEEL_L;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = STEEL_D;
    ctx.stroke();
    if (rollerJewel) {
      const jr = R * 0.2;
      jewel(ctx, jr, 0, R * 0.05);
    }
    ctx.restore();
    ctx.restore();
    jewel(ctx, x, y, R * 0.055);
  }

  function stone(ctx, x, y, rot, w, h) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    g.addColorStop(0, '#f07a92');
    g.addColorStop(0.45, RUBY);
    g.addColorStop(1, RUBY_D);
    ctx.fillStyle = g;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.fillRect(-w / 2 + 2, -h / 2 + 3, Math.max(2, w * 0.22), h * 0.55);
    ctx.restore();
  }

  function leverState(t) {
    const beat = 1.15;
    const n = t / beat;
    const i = Math.floor(n);
    const u = n - i;
    const dir = i % 2 === 0 ? 1 : -1;
    const flip = smooth(0.08, 0.34, u);
    const fork = -dir * (1 - flip) + dir * flip;
    const wheelStep = smooth(0.1, 0.4, u);
    const tooth = (Math.PI * 2) / 15;
    const wheel = (i + wheelStep) * tooth;
    const bal = Math.sin(n * Math.PI) * (34 * Math.PI / 180);
    let phase = 'Detached';
    if (u < 0.08) phase = 'Lock';
    else if (u < 0.16) phase = 'Unlock';
    else if (u < 0.4) phase = 'Impulse';
    else if (u < 0.5) phase = 'Drop';
    return { fork, wheel, bal, phase };
  }

  function clockState(t, dead) {
    const beat = 1.28;
    const n = t / beat;
    const i = Math.floor(n);
    const u = n - i;
    const pend = Math.sin(n * Math.PI) * 0.2;
    let wheelU;
    let phase;
    if (dead) {
      wheelU = smooth(0.58, 0.9, u);
      phase = u < 0.58 ? 'Dead face' : u < 0.9 ? 'Impulse' : 'Drop';
    } else if (u < 0.2) {
      wheelU = -smooth(0, 0.2, u) * 0.34;
      phase = 'Recoil';
    } else {
      wheelU = -0.34 + smooth(0.2, 0.75, u) * 1.34;
      phase = u < 0.75 ? 'Impulse' : 'Lock';
    }
    const tooth = (Math.PI * 2) / 30;
    return { pend, wheel: (i + wheelU) * tooth, phase };
  }

  function coaxState(t) {
    const beat = 1.25;
    const n = t / beat;
    const i = Math.floor(n);
    const u = n - i;
    const even = i % 2 === 0;
    const dir = even ? 1 : -1;
    const flip = smooth(0.1, 0.4, u);
    const fork = -dir * (1 - flip) + dir * flip;
    const tooth = (Math.PI * 2) / 12;
    const wheel = (i + smooth(0.14, 0.5, u)) * tooth;
    const bal = Math.sin(n * Math.PI) * 0.62;
    const radial = !even ? Math.sin(smooth(0.12, 0.48, u) * Math.PI) : 0;
    let phase = 'Lock';
    if (even && u < 0.5) phase = 'Lever impulse';
    else if (!even && u < 0.5) phase = 'Radial impulse';
    return { fork, wheel, bal, radial, phase };
  }

  function snapshot(key) {
    if (key === 'lever') return leverState(0.02);
    if (key === 'anchor') return clockState(0.02, false);
    if (key === 'deadbeat') return clockState(0.7, true);
    return coaxState(0.05);
  }

  function model(key, t, reduced) {
    if (reduced) return snapshot(key);
    if (key === 'lever') return leverState(t);
    if (key === 'anchor') return clockState(t, false);
    if (key === 'deadbeat') return clockState(t, true);
    return coaxState(t);
  }

  function plate(ctx, w, h) {
    const g = ctx.createRadialGradient(w * 0.45, h * 0.42, 30, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    g.addColorStop(0, '#fbf8f2');
    g.addColorStop(0.7, '#f1ebe1');
    g.addColorStop(1, '#e4dccf');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(42,36,28,.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(16.5, 16.5, w - 33, h - 33);
    ctx.strokeStyle = 'rgba(42,36,28,.12)';
    ctx.strokeRect(21.5, 21.5, w - 43, h - 43);
  }

  function caption(ctx, w, title, plateNo, phase) {
    ctx.fillStyle = GILT_D;
    ctx.font = '600 12px Archivo, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(plateNo, 32, 42);
    ctx.fillStyle = INK;
    ctx.font = '500 20px Newsreader, Georgia, serif';
    ctx.fillText(title, 78, 44);
    ctx.font = '600 11px Archivo, sans-serif';
    ctx.fillStyle = GILT_D;
    ctx.textAlign = 'right';
    ctx.fillText(phase.toUpperCase(), w - 32, 42);
  }

  function drawLever(ctx, s) {
    const bx = 188, by = 340, br = 112;
    const fx = 392, fy = 348;
    const ex = 668, ey = 348, er = 178;
    balance(ctx, bx, by, br, s.bal, true);
    const ang = s.fork * 0.2;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(ang);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#d5dbe3';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(-148, 0);
    ctx.quadraticCurveTo(30, -6, 158, -34);
    ctx.moveTo(36, 2);
    ctx.quadraticCurveTo(90, 18, 158, 38);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-130, -5);
    ctx.quadraticCurveTo(20, -10, 120, -28);
    ctx.stroke();
    ctx.strokeStyle = '#eef2f6';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-124, 0);
    ctx.lineTo(-178, -30);
    ctx.moveTo(-124, 0);
    ctx.lineTo(-178, 30);
    ctx.stroke();
    ctx.strokeStyle = STEEL_D;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-64, 0);
    ctx.lineTo(-64, 22);
    ctx.stroke();
    const locals = [[164, -40], [164, 44]];
    stone(ctx, locals[0][0], locals[0][1], -0.45, 16, 32);
    stone(ctx, locals[1][0], locals[1][1], 0.5, 16, 32);
    const c = Math.cos(ang), sn = Math.sin(ang);
    const worlds = locals.map(([x, y]) => [fx + x * c - y * sn, fy + x * sn + y * c]);
    ctx.restore();
    jewel(ctx, fx, fy, 7);
    const a0 = Math.atan2(worlds[0][1] - ey, worlds[0][0] - ex);
    const a1 = Math.atan2(worlds[1][1] - ey, worlds[1][0] - ex);
    let delta = a1 - a0;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    const along = (s.fork + 1) / 2;
    const aim = a0 + delta * along;
    wheel(ctx, ex, ey, er, aim - Math.PI / 2, 15, 'club');
    label(ctx, bx, by + br + 28, 'Balance');
    label(ctx, fx - 30, fy + 150, 'Pallet fork');
    label(ctx, ex, ey + er + 24, 'Escape wheel');
  }

  function label(ctx, x, y, text) {
    ctx.font = '500 13px Archivo, sans-serif';
    ctx.fillStyle = '#6d675c';
    ctx.textAlign = 'center';
    ctx.fillText(text.toUpperCase(), x, y);
  }

  function drawClock(ctx, s, dead) {
    const px = 500, py = 176;
    const ex = 500, ey = 400, er = 168;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(s.pend);
    ctx.strokeStyle = GILT_D;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 470);
    ctx.stroke();
    const bobY = 448;
    const g = ctx.createRadialGradient(-12, bobY - 14, 6, 0, bobY, 36);
    g.addColorStop(0, GILT_L);
    g.addColorStop(0.55, GILT);
    g.addColorStop(1, GILT_D);
    ctx.beginPath();
    ctx.arc(0, bobY, 32, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(90,60,20,.45)';
    ctx.stroke();
    ctx.restore();
    const pang = s.pend;
    const pc = Math.cos(pang), ps = Math.sin(pang);
    const pallets = [[-128, 158], [128, 158]].map(([x, y]) => [px + x * pc - y * ps, py + x * ps + y * pc]);
    const activeP = pang >= 0 ? 0 : 1;
    const pAim = Math.atan2(pallets[activeP][1] - ey, pallets[activeP][0] - ex);
    wheel(ctx, ex, ey, er, pAim - Math.PI / 2, 30, 'point');
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(s.pend);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = GILT;
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(-124, 150);
    ctx.quadraticCurveTo(-70, 40, 0, 6);
    ctx.quadraticCurveTo(70, 40, 124, 150);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,248,230,.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-100, 120);
    ctx.quadraticCurveTo(-50, 36, 0, 16);
    ctx.stroke();
    stone(ctx, -128, 158, -0.7, dead ? 24 : 16, 30);
    stone(ctx, 128, 158, 0.7, dead ? 24 : 16, 30);
    if (dead) {
      ctx.strokeStyle = 'rgba(122,90,34,.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 210, 0.95, 1.28);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 210, Math.PI - 1.28, Math.PI - 0.95);
      ctx.stroke();
    }
    ctx.restore();
    jewel(ctx, px, py, 8);
    label(ctx, px - 168, py + 300, 'Pendulum');
    label(ctx, ex, ey - er - 22, dead ? 'Dead faces on the pallets' : 'Anchor');
  }

  function drawCoax(ctx, s) {
    const bx = 210, by = 348, br = 108;
    const fx = 430, fy = 360;
    const ex = 748, ey = 360;
    balance(ctx, bx, by, br, s.bal * 0.55, false);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(s.bal * 0.55);
    const jr = 78 + s.radial * 18;
    jewel(ctx, jr, 0, 8.5);
    if (s.radial > 0.15) {
      ctx.beginPath();
      ctx.arc(jr, 0, 16, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(196,49,90,.5)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    ctx.restore();
    const ang = s.fork * 0.2;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(ang);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#d5dbe3';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(-120, 6);
    ctx.lineTo(168, -8);
    ctx.moveTo(24, 0);
    ctx.lineTo(36, 78);
    ctx.stroke();
    ctx.strokeStyle = '#eef2f6';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-96, 4);
    ctx.lineTo(-150, -24);
    ctx.moveTo(-96, 8);
    ctx.lineTo(-150, 32);
    ctx.stroke();
    const sl = [176, -6];
    stone(ctx, sl[0], sl[1], -0.1, 16, 32);
    stone(ctx, 36, 86, 0.4, 14, 26);
    const cc = Math.cos(ang), ss = Math.sin(ang);
    const sx = fx + sl[0] * cc - sl[1] * ss;
    const sy = fy + sl[0] * ss + sl[1] * cc;
    ctx.restore();
    jewel(ctx, fx, fy, 6.5);
    const aim = Math.atan2(sy - ey, sx - ex);
    wheel(ctx, ex, ey, 150, aim - Math.PI / 2 + 0.06, 12, 'point');
    wheel(ctx, ex, ey, 86, aim - Math.PI / 2 + Math.PI / 12, 8, 'finger');
    label(ctx, bx - 10, by + br + 36, 'Balance');
    label(ctx, fx - 70, fy + 140, 'Lever');
    label(ctx, ex, ey + 158, 'Two wheels, one arbor');
  }

  const TITLES = {
    lever: ['PL. I', 'Swiss lever'],
    anchor: ['PL. II', 'Anchor, with recoil'],
    deadbeat: ['PL. III', 'Graham deadbeat'],
    coaxial: ['PL. IV', 'Co-axial']
  };

  function draw(ctx, w, h, key, t, reduced) {
    const s = model(key, t, reduced);
    plate(ctx, w, h);
    const [num, title] = TITLES[key] || ['PL.', key];
    caption(ctx, w, title, num, s.phase);
    ctx.save();
    const bounds = { x: 40, y: 130, w: 1000, h: 520 };
    const sc = Math.min((w - 40) / bounds.w, (h - 72) / bounds.h);
    ctx.translate((w - bounds.w * sc) / 2 - bounds.x * sc, 46 + Math.max(0, (h - 64 - bounds.h * sc) / 2) - bounds.y * sc);
    ctx.scale(sc, sc);
    if (key === 'lever') drawLever(ctx, s);
    else if (key === 'anchor') drawClock(ctx, s, false);
    else if (key === 'deadbeat') drawClock(ctx, s, true);
    else drawCoax(ctx, s);
    ctx.restore();
    return s.phase;
  }

  window.WFSEsc = {
    draw,
    phase(key, t, reduced) { return model(key, t, reduced).phase; },
    phases(key) { return PHASES[key] || []; }
  };
})();
