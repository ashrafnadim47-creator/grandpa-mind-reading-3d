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
    for (let i = -1; i <= 1; i++) {
      at(i * 68, -42 + Math.sin(t * 2 + i) * 3, i * 0.12, () => {
        box(-38, -56, 76, 108, 10, '#f8f4ec', '#d8d0c0');
        box(-28, -46, 56, 88, 6, i === 0 ? '#a82238' : '#26427a', '#182442');
      });
    }
  },
  silverpen: (o, t) => {
    at(0, -30, -0.35 + Math.sin(t * 3) * 0.04, () => {
      box(-110, -14, 220, 28, 12, '#dfe6f2', '#9ea9bd');
      poly([[105, -12], [148, 0], [105, 12]], '#cfd8e8', '#7d889c');
      oval(-20 + Math.sin(t * 5) * 40, -6, 16, 6, '#ffffff', '#dff5ff');
    });
  },
  envelope: (o, t) => {
    box(-110, -70, 220, 140, 12, '#f5e6c8', '#d9c59e');
    poly([[-108, -68], [0, 8], [108, -68]], '#ebd5ac', '#ccb282');
    oval(0, 6, 20, 20, '#b52835', '#7c1620');
  },
  wristwatch: (o, t) => {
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

// Warm volumetric sunbeams overlay (clean subtle golden shafts)
export const sunOverlay = (alpha = 0.18, col = '255,228,165') => (c, { t, W, H }) => {
  c.save();
  c.globalCompositeOperation = 'screen';
  const drift = Math.sin(t * 0.45) * 28;
  for (let i = 0; i < 2; i++) {
    const x0 = W * 0.24 + i * 320 + drift;
    const g = c.createLinearGradient(x0, 0, x0 + 380, H);
    g.addColorStop(0, `rgba(${col},${alpha})`);
    g.addColorStop(0.6, `rgba(${col},${alpha * 0.38})`);
    g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(x0, -20); c.lineTo(x0 + 165, -20);
    c.lineTo(x0 + 575, H + 20); c.lineTo(x0 + 355, H + 20);
    c.closePath(); c.fill();
  }
  c.restore();
};

// Subtle diegetic 0.15s micro-expression pulse ring (placed neatly beside face — NEVER on forehead!)
export const microRing = (cx = 0.5, cy = 0.42, label = '0.15 s') => (c, { u, W, H }) => {
  const k = Math.min(1, u / 0.45);
  c.save();
  c.translate(W * cx, H * cy);
  c.strokeStyle = '#ff6b6b';
  c.lineWidth = 8;
  c.beginPath();
  c.arc(0, 0, 148 + Math.sin(u * 14) * 5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k);
  c.stroke();
  c.fillStyle = 'rgba(20,10,40,0.88)';
  c.strokeStyle = '#ffe066'; c.lineWidth = 4;
  c.beginPath(); c.roundRect(175, -24, 152, 48, 12); c.fill(); c.stroke();
  c.fillStyle = '#ffe066'; c.font = 'bold 26px sans-serif'; c.textAlign = 'center';
  c.fillText(label, 251, 9);
  c.restore();
};

// Subtle diegetic laptop info card (Paul Ekman real psychology!)
export const ekmanCard = (c, { W, H, t }) => {
  c.save();
  const bx = W * 0.5, by = H * 0.38 + Math.sin(t * 2) * 5;
  c.fillStyle = 'rgba(12, 22, 54, 0.90)';
  c.strokeStyle = '#49cbe8'; c.lineWidth = 7;
  c.beginPath(); c.roundRect(bx - 320, by - 140, 640, 280, 22); c.fill(); c.stroke();
  c.fillStyle = '#49cbe8'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center';
  c.fillText('PAUL EKMAN RESEARCH', bx, by - 78);
  c.fillStyle = '#ffffff'; c.font = '900 54px sans-serif';
  c.fillText('40 – 200 ms', bx, by - 6);
  c.fillStyle = '#ffe066'; c.font = 'bold 26px sans-serif';
  c.fillText('MICRO-EXPRESSIONS  •  BASELINE SHIFT', bx, by + 56);
  c.fillStyle = 'rgba(180,225,255,0.85)'; c.font = '22px sans-serif';
  c.fillText('Real science: no single cue proves a lie', bx, by + 104);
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
    const floorTex = new T.CanvasTexture(makeTileTex('#3c3554', '#2d2642'));
    floorTex.wrapS = floorTex.wrapT = T.RepeatWrapping; floorTex.repeat.set(3, 5);
    K.plane(10, 14, new T.MeshBasicMaterial({ map: floorTex }), 0, 0, -1, -Math.PI / 2);
    K.plane(10, 3.6, new T.MeshBasicMaterial({ color: '#2b2042' }), 0, 1.8, -4.5);
    K.plane(14, 3.6, new T.MeshBasicMaterial({ color: '#221836' }), -4.2, 1.8, 0, 0, Math.PI / 2);
    K.plane(14, 3.6, new T.MeshBasicMaterial({ color: '#221836' }), 4.2, 1.8, 0, 0, -Math.PI / 2);
    // Glowing overhead spotlight strip
    K.box(2.2, 0.08, 0.5, new T.MeshBasicMaterial({ color: '#ffdf9a' }), 0, 3.25, -3.2);
    return { sky: false, floor: 'stone', props: [] };
  },
};
