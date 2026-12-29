// assets_story.js — Full cast, custom animated props, and 2 custom Three.js 3D sets (corridor + trophyHall)
import { oval, box, line, poly, at, PAL } from '/engine/rig.js';

// Full consistent cast across all 8 acts — GRANDPA FIXED to dignified short grey hair (NO bun/pin!)
export const cast = {
  hero_5: { base: 'boy', top: 'hoodie', topC: 'navy', pant: 'jeans', shoe: 'sneaker', hair: 'none', scale: 0.72 },
  hero_12: { base: 'boy', top: 'hoodie', topC: 'navy', pant: 'jeans', shoe: 'sneaker', hair: 'none', scale: 0.86 },
  hero: { base: 'boy', top: 'hoodie', topC: 'navy', pant: 'jeans', shoe: 'sneaker', hair: 'none', scale: 0.98 },
  grandpa: { base: 'man', top: 'cardigan', topC: 'burgundy', pant: 'grey', shoe: 'black', hair: 'short', hairC: ['#cfd4de', '#9aa1b2'], glasses: true, wrinkles: true, tache: true, scale: 1.02 },
  mom: { base: 'woman', top: 'cardigan', topC: 'coral', pant: 'jeans', shoe: 'black', hair: 'bob', hairC: ['#5b3724', '#3b2215'], scale: 0.98 },
  alok: { base: 'boy', top: 'jacket', topC: 'white', pant: 'dark', shoe: 'black', hair: 'short', hairC: ['#2b2c38', '#171822'], scale: 0.96 },
  teacher: { base: 'woman', top: 'coat', topC: 'teal', pant: 'dark', shoe: 'black', hair: 'bun', hairC: ['#2a2030', '#18121d'], glasses: true, scale: 1.0 },
  principal: { base: 'man', top: 'suit', topC: 'dark', pant: 'dark', shoe: 'black', hair: 'short', hairC: ['#8f96a8', '#666d7e'], glasses: true, tache: true, scale: 1.06 },
  s1: { base: 'boy', top: 'jacket', topC: 'red', pant: 'jeans', shoe: 'sneaker', hair: 'spiky', hairC: ['#3a241b', '#23140f'], scale: 1.0 },
  s2: { base: 'boy', top: 'hoodie', topC: 'orange', pant: 'dark', shoe: 'sneaker', hair: 'curly', hairC: ['#2a1e2e', '#17101b'], scale: 1.0 },
  s3: { base: 'boy', top: 'jacket', topC: 'grey', pant: 'dark', shoe: 'black', hair: 'short', hairC: ['#232632', '#12141c'], scale: 1.0 },
  s4: { base: 'boy', top: 'tee', topC: 'purple', pant: 'jeans', shoe: 'sneaker', hair: 'bowl', hairC: ['#4a3022', '#2f1e14'], scale: 0.98 },
  best_friend: { base: 'boy', top: 'hoodie', topC: 'green', pant: 'jeans', shoe: 'sneaker', hair: 'curly', hairC: ['#6d3a24', '#472315'], scale: 0.97 },
};

// Custom animated props for every key beat
export const props = {
  choco: () => {
    box(-72, -46, 144, 52, 8, '#6a3820', '#4a2412');
    box(-52, -46, 56, 52, 6, '#f2c14e', '#d69e2e');
    line([-38, -20, -10, -20], 4, '#fff4cc');
  },
  teacup: (o, t) => {
    oval(0, -10, 56, 14, '#fff9f0', '#ddd2c2');
    box(-38, -76, 76, 62, 16, '#fff9f0', '#e6dac8');
    oval(0, -76, 38, 10, '#8a4f28', '#5e3214');
    for (let i = 0; i < 2; i++) {
      const p = (t * 0.7 + i * 0.5) % 1;
      const sx = -10 + i * 22 + Math.sin(t * 3 + i * 2) * 8;
      line([sx, -92 - p * 45, sx + 8, -120 - p * 60, sx - 6, -155 - p * 70], 6, 'rgba(255,255,255,0.55)');
    }
  },
  cards: (o, t) => {
    // Ground shadow under fanned cards
    oval(0, 12, 130, 20, 'rgba(30,10,50,0.22)', 'rgba(30,10,50,0)');
    for (let i = -1; i <= 1; i++) {
      at(i * 68, -42 + Math.sin(t * 2 + i) * 1.5, i * 0.12, () => {
        box(-38, -56, 76, 108, 10, '#f8f4ec', '#d8d0c0');
        box(-28, -46, 56, 88, 6, i === 0 ? '#a82238' : '#26427a', '#182442');
      });
    }
  },
  silverpen: (o, t) => {
    oval(0, 4, 118, 16, 'rgba(20,12,40,0.26)', 'rgba(20,12,40,0)');
    at(0, -16, -0.06, () => {
      box(-110, -14, 220, 28, 12, '#dfe6f2', '#9ea9bd');
      poly([[105, -12], [148, 0], [105, 12]], '#cfd8e8', '#7d889c');
      oval(-20 + Math.sin(t * 5) * 40, -6, 16, 6, '#ffffff', '#dff5ff');
    });
  },
  envelope: (o, t) => {
    oval(0, 62, 126, 20, 'rgba(25,12,40,0.24)', 'rgba(25,12,40,0)');
    box(-110, -70, 220, 140, 12, '#f5e6c8', '#d9c59e');
    poly([[-108, -68], [0, 8], [108, -68]], '#ebd5ac', '#ccb282');
    oval(0, 6, 20, 20, '#b52835', '#7c1620');
  },
  wristwatch: (o, t) => {
    oval(0, 74, 140, 22, 'rgba(25,12,40,0.24)', 'rgba(25,12,40,0)');
    box(-150, -36, 300, 72, 16, '#4c3222', '#2d1c12');
    oval(0, 0, 86, 86, '#1f2336', '#101321');
    oval(0, 0, 70, 70, '#faf6ee', '#e3dbcc');
    const ang = t * 1.4;
    line([0, 0, Math.sin(ang) * 46, -Math.cos(ang) * 46], 6, '#c82834');
    line([0, 0, 28, -22], 8, '#1f2336');
  },
  trophyCase: (o, t) => {
    box(-180, -380, 360, 380, 14, '#5e3c28', '#3c2518');
    box(-158, -358, 316, 260, 8, '#d4ecfa', '#9ac4de');
    // cracked glass lines
    line([-40, -330, -10, -240, 35, -180], 5, '#ffffff');
    line([-10, -240, -75, -160], 4, '#eef7ff');
    line([10, -200, 95, -260], 4, '#eef7ff');
    // empty gold medal pedestal
    box(-38, -148, 76, 48, 6, '#d9ab43', '#a67d22');
  },
};

// Ultra-bright airy @toi-histoire sunlit daylight wash + drifting dust motes (NO heavy dark vignette!)
export const sunOverlay = (alpha = 0.22, col = '255,250,235') => (c, { t, W, H }) => {
  c.save();
  // Soft luminous daylight bloom flooding from window side
  c.globalCompositeOperation = 'screen';
  const bloom = c.createRadialGradient(W * 0.22, H * 0.18, 40, W * 0.35, H * 0.32, W * 0.78);
  bloom.addColorStop(0, `rgba(${col},${(alpha * 0.95).toFixed(3)})`);
  bloom.addColorStop(0.55, `rgba(${col},${(alpha * 0.32).toFixed(3)})`);
  bloom.addColorStop(1, `rgba(${col},0)`);
  c.fillStyle = bloom;
  c.fillRect(0, 0, W, H);
  // Subtle crisp diagonal sunlit shafts
  const drift = Math.sin(t * 0.45) * 24;
  for (let i = 0; i < 2; i++) {
    const x0 = W * 0.20 + i * 340 + drift;
    const g = c.createLinearGradient(x0, 0, x0 + 380, H);
    g.addColorStop(0, `rgba(${col},${alpha})`);
    g.addColorStop(0.65, `rgba(${col},${alpha * 0.34})`);
    g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x0, -20); c.lineTo(x0 + 185, -20);
    c.lineTo(x0 + 585, H + 20); c.lineTo(x0 + 345, H + 20);
    c.closePath(); c.fill();
  }
  // Floating luminous dust motes catching sunlight
  for (let m = 0; m < 18; m++) {
    const mx = ((m * 173.3 + t * (10 + (m % 5) * 3)) % (W + 40)) - 20;
    const my = ((m * 97.1 + Math.sin(t * 0.9 + m * 1.7) * 28 + t * (4 + (m % 3) * 2)) % H);
    const r = 1.6 + (m % 3) * 1.0;
    const ma = 0.24 + 0.28 * Math.abs(Math.sin(t * 1.3 + m * 2.1));
    c.fillStyle = `rgba(${col},${ma.toFixed(3)})`;
    c.beginPath(); c.arc(mx, my, r, 0, Math.PI * 2); c.fill();
  }
  c.restore();
};

// Preloaded @toi-histoire illustrated 16:9 macro inserts (cached in memory for fast frame renders)
const _macroCache = {};
export const preloadMacro = (name, url) => {
  const im = new Image();
  im.src = url;
  _macroCache[name] = im;
};
preloadMacro('fists', '/project/img/macro_fists.jpg');
preloadMacro('watch', '/project/img/macro_watch.jpg');
preloadMacro('cards', '/project/img/macro_cards.jpg');
preloadMacro('envelope', '/project/img/macro_envelope.jpg');

export const macroImg = (name, zoomDir = 1) => (c, { u, W, H }) => {
  const im = _macroCache[name];
  if (!im || !im.complete || !im.naturalWidth) return;
  const k = Math.min(1, u / 3.8);
  const z = zoomDir > 0 ? (1.0 + k * 0.08) : (1.08 - k * 0.08);
  const sw = W * z, sh = H * z;
  const dx = (W - sw) * 0.5 + (zoomDir > 0 ? -k * 12 : k * 12);
  const dy = (H - sh) * 0.5;
  c.save();
  c.drawImage(im, dx, dy, sw, sh);
  c.restore();
};

// Subtle diegetic 0.15s micro-expression pulse ring (callout badge ALWAYS clear outside the face!)
export const microRing = (cx = 0.5, cy = 0.42, label = '0.15 s') => (c, { u, W, H }) => {
  const k = Math.min(1, u / 0.45);
  c.save();
  c.translate(W * cx, H * cy);
  c.strokeStyle = '#ff6b6b';
  c.lineWidth = 7;
  c.beginPath();
  c.arc(0, 0, 152 + Math.sin(u * 14) * 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k);
  c.stroke();
  // Clean angled leader line pointing UP-RIGHT completely away from eyes/face
  c.strokeStyle = '#ffe066'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(118, -96); c.lineTo(215, -155); c.lineTo(255, -155); c.stroke();
  c.fillStyle = '#ffe066';
  c.beginPath(); c.arc(118, -96, 7, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(20,10,40,0.92)';
  c.strokeStyle = '#ffe066'; c.lineWidth = 4;
  c.beginPath(); c.roundRect(255, -184, 186, 58, 14); c.fill(); c.stroke();
  c.fillStyle = '#ffe066'; c.font = 'bold 28px sans-serif'; c.textAlign = 'center';
  c.fillText(label, 348, -146);
  c.restore();
};

// Action impact lines for locker slam ("जल्दी से locker बंद किया")
export const slamLines = (c, { u, W, H }) => {
  const a = Math.max(0, 1 - Math.abs(u - 0.8) / 0.7);
  c.save();
  c.strokeStyle = `rgba(255,245,200,${0.75 * a})`;
  c.lineWidth = 7;
  for (let i = 0; i < 6; i++) {
    const ang = -0.6 + i * 0.24;
    const x0 = W * 0.72 + Math.cos(ang) * 70, y0 = H * 0.45 + Math.sin(ang) * 70;
    const x1 = W * 0.72 + Math.cos(ang) * 165, y1 = H * 0.45 + Math.sin(ang) * 165;
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  }
  c.restore();
};

// Subtle gaze arrow toward jacket pocket ("नज़र अचानक अपनी ही pocket की तरफ़ गई")
export const pocketGlance = (c, { u, W, H }) => {
  const k = Math.min(1, u / 0.6);
  c.save();
  c.strokeStyle = '#ffe066'; c.lineWidth = 6; c.setLineDash([12, 10]);
  c.beginPath(); c.moveTo(W * 0.50, H * 0.44); c.lineTo(W * 0.50, H * (0.44 + 0.34 * k)); c.stroke();
  c.setLineDash([]);
  c.strokeStyle = '#ff6b6b'; c.lineWidth = 7;
  c.beginPath(); c.arc(W * 0.50, H * 0.80, 58, 0, Math.PI * 2 * k); c.stroke();
  c.fillStyle = 'rgba(20,10,40,0.92)'; c.strokeStyle = '#ffe066'; c.lineWidth = 4;
  c.beginPath(); c.roundRect(W * 0.58, H * 0.73, 250, 56, 12); c.fill(); c.stroke();
  c.fillStyle = '#ffe066'; c.font = 'bold 24px sans-serif'; c.textAlign = 'center';
  c.fillText('POCKET GLANCE', W * 0.58 + 125, H * 0.73 + 36);
  c.restore();
};

// Crimson flush glow on face ("चेहरा लाल पड़ गया")
export const blushTint = (c, { u, W, H }) => {
  const k = Math.min(0.46, u * 0.28);
  c.save();
  const g = c.createRadialGradient(W * 0.5, H * 0.44, 40, W * 0.5, H * 0.44, 290);
  g.addColorStop(0, `rgba(255,48,68,${k})`);
  g.addColorStop(1, 'rgba(255,48,68,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.restore();
};

// Grandpa's handwritten envelope note ("उस पर दादाजी के हाथ की writing थी")
export const gpWritingCard = (c, { W, H, t }) => {
  c.save();
  const bx = W * 0.78, by = H * 0.46 + Math.sin(t * 2) * 3;
  c.fillStyle = '#f8ecd4'; c.strokeStyle = '#5c3c24'; c.lineWidth = 6;
  c.beginPath(); c.roundRect(bx - 220, by - 140, 440, 280, 18); c.fill(); c.stroke();
  c.fillStyle = '#b52835'; c.beginPath(); c.arc(bx - 168, by - 92, 18, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#2d1c12'; c.font = 'italic bold 26px serif'; c.textAlign = 'center';
  c.fillText('मेरे प्यारे बेटे,', bx, by - 66);
  c.font = '23px sans-serif';
  c.fillText('मैंने तुम्हें smart बनने को नहीं,', bx, by - 16);
  c.fillText('असली feeling समझने को', bx, by + 22);
  c.fillText('train किया था।', bx, by + 60);
  c.fillStyle = '#7c2430'; c.font = 'bold 24px serif';
  c.fillText('— तुम्हारे दादाजी', bx + 48, by + 108);
  c.restore();
};

// 3 distinct diegetic psychology research cards (Paul Ekman real science!)
export const ekmanCard = (variant = 0) => (c, { W, H, t }) => {
  c.save();
  const bx = W * 0.5, by = H * 0.39 + Math.sin(t * 2) * 4;
  c.fillStyle = 'rgba(12, 22, 54, 0.92)';
  c.strokeStyle = variant === 1 ? '#ffe066' : (variant === 2 ? '#ff8b6b' : '#49cbe8');
  c.lineWidth = 7;
  c.beginPath(); c.roundRect(bx - 350, by - 155, 700, 310, 24); c.fill(); c.stroke();
  c.textAlign = 'center';
  if (variant === 0) {
    c.fillStyle = '#49cbe8'; c.font = 'bold 32px sans-serif';
    c.fillText('PAUL EKMAN RESEARCH', bx, by - 92);
    c.fillStyle = '#ffffff'; c.font = '900 56px sans-serif';
    c.fillText('40 – 200 ms', bx, by - 22);
    // Clean timing bar comparing normal blink vs micro-expression
    c.fillStyle = 'rgba(255,255,255,0.16)';
    c.beginPath(); c.roundRect(bx - 260, by + 16, 520, 28, 14); c.fill();
    c.fillStyle = '#49cbe8';
    c.beginPath(); c.roundRect(bx - 260, by + 16, 130 + Math.sin(t * 3) * 18, 28, 14); c.fill();
    c.fillStyle = '#ffe066'; c.font = 'bold 24px sans-serif';
    c.fillText('FASTER THAN A NORMAL BLINK (300 ms)', bx, by + 84);
    c.fillStyle = 'rgba(180,225,255,0.85)'; c.font = '21px sans-serif';
    c.fillText('Involuntary micro-expressions flash before control kicks in', bx, by + 122);
  } else if (variant === 1) {
    c.fillStyle = '#ffe066'; c.font = 'bold 32px sans-serif';
    c.fillText('7 UNIVERSAL MICRO-EXPRESSIONS', bx, by - 94);
    const tags = ['FEAR', 'ANGER', 'SADNESS', 'SURPRISE', 'JOY', 'DISGUST', 'CONTEMPT'];
    tags.forEach((tg, idx) => {
      const row = idx < 4 ? 0 : 1;
      const col = row === 0 ? idx - 1.5 : idx - 5;
      const tx = bx + col * 158;
      const ty = by - 16 + row * 68;
      c.fillStyle = idx === 0 ? 'rgba(255,107,107,0.35)' : 'rgba(255,255,255,0.12)';
      c.strokeStyle = idx === 0 ? '#ff6b6b' : '#49cbe8'; c.lineWidth = 3;
      c.beginPath(); c.roundRect(tx - 70, ty - 22, 140, 46, 12); c.fill(); c.stroke();
      c.fillStyle = '#ffffff'; c.font = 'bold 21px sans-serif';
      c.fillText(tg, tx, ty + 8);
    });
    c.fillStyle = 'rgba(220,235,255,0.85)'; c.font = '21px sans-serif';
    c.fillText('Same facial muscles fire across every human culture', bx, by + 122);
  } else {
    c.fillStyle = '#ff8b6b'; c.font = 'bold 32px sans-serif';
    c.fillText('THE SCIENTIFIC CATCH', bx, by - 94);
    // Two side-by-side comparison boxes
    c.fillStyle = 'rgba(73,203,232,0.14)'; c.strokeStyle = '#49cbe8'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(bx - 300, by - 56, 280, 140, 16); c.fill(); c.stroke();
    c.fillStyle = '#49cbe8'; c.font = 'bold 24px sans-serif';
    c.fillText('1. BASELINE', bx - 160, by - 12);
    c.fillStyle = '#ffffff'; c.font = '21px sans-serif';
    c.fillText('Calm voice', bx - 160, by + 26);
    c.fillText('Normal posture', bx - 160, by + 56);
    c.fillStyle = 'rgba(255,107,107,0.16)'; c.strokeStyle = '#ff6b6b'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(bx + 20, by - 56, 280, 140, 16); c.fill(); c.stroke();
    c.fillStyle = '#ff6b6b'; c.font = 'bold 24px sans-serif';
    c.fillText('2. SUDDEN SHIFT', bx + 160, by - 12);
    c.fillStyle = '#ffffff'; c.font = '21px sans-serif';
    c.fillText('Jaw / eye freeze', bx + 160, by + 26);
    c.fillText('No single proof!', bx + 160, by + 56);
    c.fillStyle = '#ffe066'; c.font = 'bold 22px sans-serif';
    c.fillText('Real psychology: cues show STRESS, not guaranteed lies', bx, by + 124);
  }
  c.restore();
};

// 2 Custom real Three.js 3D sets: school corridor with red lockers + trophy hall!
const makeLockerTex = () => {
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 512;
  const g = cv.getContext('2d');
  g.fillStyle = '#9c1c34'; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 8; i++) {
    const x = i * 128;
    g.fillStyle = i % 2 ? '#b1243f' : '#a11e37';
    g.fillRect(x + 4, 8, 120, 496);
    g.strokeStyle = '#3b0916'; g.lineWidth = 6;
    g.strokeRect(x + 4, 8, 120, 496);
    // vents
    g.fillStyle = '#4f0c1d';
    for (let v = 0; v < 4; v++) g.fillRect(x + 28, 52 + v * 16, 72, 8);
    // handle
    g.fillStyle = '#d8d4e0'; g.fillRect(x + 92, 240, 12, 48);
  }
  return cv;
};

const makeTileTex = (a = '#e4dced', b = '#cbc2de') => {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 512;
  const g = cv.getContext('2d');
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    g.fillStyle = (x + y) % 2 ? a : b;
    g.fillRect(x * 128, y * 128, 128, 128);
    g.strokeStyle = 'rgba(40,18,75,0.20)'; g.lineWidth = 4;
    g.strokeRect(x * 128, y * 128, 128, 128);
  }
  return cv;
};

export const sets = {
  corridor: (K, o, { THREE: T }) => {
    const floorTex = new T.CanvasTexture(makeTileTex());
    floorTex.wrapS = floorTex.wrapT = T.RepeatWrapping; floorTex.repeat.set(3, 5);
    K.plane(10, 16, new T.MeshBasicMaterial({ map: floorTex }), 0, 0, -2, -Math.PI / 2);
    // Back doorway wall
    K.plane(10, 3.6, new T.MeshBasicMaterial({ color: '#e6dcc8' }), 0, 1.8, -6.5);
    // Door frame
    K.box(1.9, 2.5, 0.12, new T.MeshBasicMaterial({ color: '#7d5230' }), 0, 1.25, -6.42);
    K.box(1.55, 2.35, 0.14, new T.MeshBasicMaterial({ color: '#a8d4f0' }), 0, 1.22, -6.38);
    // Right wall: red 3D lockers
    const lTex = new T.CanvasTexture(makeLockerTex());
    lTex.wrapS = T.RepeatWrapping; lTex.repeat.set(2, 1);
    K.plane(14, 2.5, new T.MeshBasicMaterial({ map: lTex }), 4.2, 1.25, -0.5, 0, -Math.PI / 2);
    K.plane(14, 1.2, new T.MeshBasicMaterial({ color: '#f0e7d4' }), 4.2, 3.05, -0.5, 0, -Math.PI / 2);
    // Left wall: cream wall + tall bright windows + ceiling
    K.plane(14, 3.6, new T.MeshBasicMaterial({ color: '#eee4cf' }), -4.2, 1.8, -0.5, 0, Math.PI / 2);
    K.plane(10, 16, new T.MeshBasicMaterial({ color: '#f3ece0' }), 0, 3.55, -2, Math.PI / 2);
    for (const wz of [-3.5, -0.8, 1.9]) {
      K.box(0.08, 1.65, 1.9, new T.MeshBasicMaterial({ color: '#9cd2f5' }), -4.12, 1.95, wz);
    }
    return { sky: false, floor: 'stone', props: [] };
  },
  trophyHall: (K, o, { THREE: T }) => {
    const floorTex = new T.CanvasTexture(makeTileTex('#635480', '#4d3f68'));
    floorTex.wrapS = floorTex.wrapT = T.RepeatWrapping; floorTex.repeat.set(3, 5);
    K.plane(10, 14, new T.MeshBasicMaterial({ map: floorTex }), 0, 0, -1, -Math.PI / 2);
    // Rich indigo-slate back wall + wood wainscoting + gold trim
    K.plane(10, 3.8, new T.MeshBasicMaterial({ color: '#453863' }), 0, 1.9, -4.5);
    K.plane(10, 1.05, new T.MeshBasicMaterial({ color: '#5c3c28' }), 0, 0.52, -4.45);
    K.box(10, 0.08, 0.08, new T.MeshBasicMaterial({ color: '#d4ab4e' }), 0, 1.06, -4.42);
    // Side walls with wainscoting + framed school banners
    K.plane(14, 3.8, new T.MeshBasicMaterial({ color: '#392e54' }), -4.2, 1.9, 0, 0, Math.PI / 2);
    K.plane(14, 1.05, new T.MeshBasicMaterial({ color: '#4f3322' }), -4.16, 0.52, 0, 0, Math.PI / 2);
    K.plane(14, 3.8, new T.MeshBasicMaterial({ color: '#392e54' }), 4.2, 1.9, 0, 0, -Math.PI / 2);
    K.plane(14, 1.05, new T.MeshBasicMaterial({ color: '#4f3322' }), 4.16, 0.52, 0, 0, -Math.PI / 2);
    // Ceiling plane + warm overhead light bar
    K.plane(10, 14, new T.MeshBasicMaterial({ color: '#2b2242' }), 0, 3.75, -1, Math.PI / 2);
    K.box(2.6, 0.12, 0.65, new T.MeshBasicMaterial({ color: '#ffe5a3' }), 0, 3.55, -2.8);
    // Left & right warm wall plaques / school pennant banners + gold trim frames
    for (const sx of [-2.4, 2.4]) {
      K.box(1.15, 1.55, 0.08, new T.MeshBasicMaterial({ color: '#8f2536' }), sx, 2.05, -4.40);
      K.box(1.26, 0.08, 0.10, new T.MeshBasicMaterial({ color: '#d9ab43' }), sx, 2.84, -4.38);
      K.box(0.45, 0.45, 0.10, new T.MeshBasicMaterial({ color: '#f2c85b' }), sx, 2.15, -4.36);
    }
    // Tall moonlit glass window on left wall
    K.box(0.08, 1.85, 2.2, new T.MeshBasicMaterial({ color: '#7098c9' }), -4.12, 2.05, -1.6);
    // Raised wood pedestal under the cracked trophy cabinet
    K.box(2.2, 0.24, 1.2, new T.MeshBasicMaterial({ color: '#6b442b' }), 0, 0.12, -2.6);
    return { sky: false, floor: 'stone', props: [] };
  },
};
