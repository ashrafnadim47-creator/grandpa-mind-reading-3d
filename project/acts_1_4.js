// acts_1_4.js — Acts 1 to 4 (0.0s -> 232.0s)
import { sunOverlay, microRing, ekmanCard, slamLines } from './assets_story.js';

const LIVING = { name: 'room.living', time: 'sunset', curtain: 'orange' };
const KITCHEN = { name: 'room.kitchen', time: 'day', curtain: 'teal' };
const CORRIDOR = { name: 'corridor', time: 'day' };
const CLASSROOM = { name: 'room.classroom', board: 'MATH  •  TEST' };
const BEDROOM = { name: 'room.bedroom', time: 'night', curtain: 'navy' };

const livingBase = (heroId = 'hero_5', heroPose = 'idle', heroFace = 'curious', gpFace = 'smile', gpPose = 'hold') => ({
  actors: [
    { id: 'grandpa', at: [-0.90, -0.48], face: gpFace, pose: gpPose, yaw: 32, sit: 'side' },
    { id: heroId, at: [0.88, 0.14], face: heroFace, pose: heroPose, yaw: -32 },
  ],
  props: [
    { name: 'chair', at: [-0.96, -0.60], c: 'brown' },
    { name: 'table', at: [0.02, -0.02], scale: 0.72 },
    { name: 'teacup', at: [-0.22, 0.02], y: 0.56, scale: 0.50 },
    { name: 'choco', at: [0.22, 0.02], y: 0.56, scale: 0.46 },
  ],
});

const sunWarm = sunOverlay(0.20, '255,228,165');
const sunDay = sunOverlay(0.16, '255,248,215');
const sunNight = sunOverlay(0.12, '100,210,255');

export default [
  // ================= ACT 1: Age 5 Childhood Chocolate Game (0.0 -> 55.0s) =================
  { t: 0.0, vo: 'जब तुम सिर्फ़ पाँच साल के थे', set: LIVING,
    cam: { spline: [[-3.1, 1.45, 3.6], [0.0, 1.55, 4.4], [2.9, 1.38, 3.4]], lookSpline: [[0.0, 0.95, -0.4], [0.0, 1.05, -0.4], [0.1, 1.0, -0.4]], fov: 38 },
    ...livingBase('hero_5', 'idle', 'curious', 'smile', 'hold'), draw: sunWarm },

  { t: 3.5, vo: 'एक भी chocolate तब तक नहीं देते थे', set: LIVING, blur: [18, 12],
    cam: { on: [0, 0.6, 0], h: 1.9, push: 0.12, yaw: 12 },
    props: [
      { name: 'handBig', kind: 'fist', at: [-0.38, 0.2], r: -0.24, c: 'burgundy', anim: 'float' },
      { name: 'handBig', kind: 'fist', at: [0.38, 0.2], r: 0.24, c: 'burgundy', dir: -1, anim: 'float' },
    ], draw: sunWarm },

  { t: 7.2, vo: 'किस हाथ में छुपी है', set: LIVING, blur: [8, 2],
    cam: { on: 'grandpa', size: 'close', yaw: -24, pitch: -4, fov: 30, to: { yaw: 18, h: 0.92 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'smirk', pose: 'hold', yaw: 24, talk: [[0.1, 3.0]] }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 10.6, vo: 'boring सा बचपन का game है', set: LIVING, blur: [6, 0],
    cam: { on: 'hero_5', size: 'medium', yaw: 32, pitch: 4, fov: 34, to: { yaw: -18, h: 1.05 }, ease: 'io' },
    actors: [{ id: 'hero_5', at: [0.88, 0.14], face: 'think', pose: 'think', yaw: -28, do: [[0, 'idle', 'curious'], [1.2, 'think', 'think', -16]] }],
    draw: sunWarm },

  { t: 14.5, vo: 'हर शाम वे तुम्हें chair पर बिठाते', set: LIVING,
    cam: { spline: [[3.2, 1.85, 3.1], [0.8, 1.45, 4.3], [-2.2, 1.25, 3.6]], lookSpline: [[0, 0.9, -0.3], [0, 0.95, -0.3], [0, 0.95, -0.3]], fov: 40 },
    actors: [
      { id: 'grandpa', at: [-0.90, -0.48], face: 'calm', pose: 'idle', yaw: 32, sit: 'side' },
      { id: 'hero_5', at: [0.88, 0.14], face: 'curious', pose: 'idle', yaw: -32, sit: 'side' },
    ],
    props: [
      { name: 'chair', at: [-0.96, -0.60], c: 'brown' },
      { name: 'chair', at: [0.92, 0.08], c: 'brown' },
      { name: 'table', at: [0.02, -0.02], scale: 0.72 },
      { name: 'teacup', at: [-0.22, 0.02], y: 0.56, scale: 0.50 },
      { name: 'choco', at: [0.22, 0.02], y: 0.56, scale: 0.46 },
    ], draw: sunWarm },

  { t: 19.0, vo: 'दोनों मुट्ठियाँ आगे करते', set: LIVING, blur: 14,
    cam: { on: [0, 0.65, 0], h: 1.85, push: 0.14, yaw: -10 },
    props: [
      { name: 'handBig', kind: 'fist', at: [-0.36, 0.2], r: -0.2, c: 'burgundy' },
      { name: 'handBig', kind: 'fist', at: [0.36, 0.2], r: 0.2, c: 'burgundy', dir: -1 },
    ], sfx: ['clock'], draw: sunWarm },

  { t: 23.0, vo: 'मेरे हाथों को मत देखो, आँखों के कोनों को देखो', set: LIVING, blur: [10, 4],
    cam: { on: 'grandpa', size: 'ecu', yaw: 20, fov: 28, to: { yaw: -14, h: 0.50 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'smirk', pose: 'hold', yaw: 18, talk: true }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 27.6, vo: 'कई बार गलत guess करते', set: LIVING, blur: 6,
    cam: { on: 'hero_5', size: 'close', yaw: -22, fov: 30, to: { yaw: 18, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'hero_5', at: [0.88, 0.14], face: 'sad', pose: 'shrug', yaw: -20, do: [[0, 'point', 'worried'], [1.5, 'shrug', 'sad']] }],
    draw: sunWarm },

  { t: 31.8, vo: 'धीमी मुस्कान के साथ चाय का घूँट', set: LIVING, blur: 10,
    cam: { on: 'grandpa', size: 'medium', yaw: -28, to: { yaw: 16, h: 1.32 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'happy', pose: 'hold', hold: 'cup', yaw: 28, sit: 'side' }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], sfx: ['sip'], draw: sunWarm },

  { t: 36.2, vo: 'फिर से देखो, चेहरा पहले बोलता है', set: LIVING, blur: 14,
    cam: { on: [0, 0.55, 0], h: 1.65, push: 0.12 },
    props: [
      { name: 'handBig', kind: 'open', at: [-0.15, 0.15], r: -0.1, c: 'burgundy', anim: 'float' },
      { name: 'choco', at: [0.06, 0.24], y: 0.42, scale: 1.05, anim: 'pop', t0: 0.6 },
    ], draw: sunWarm },

  { t: 40.8, vo: 'दस साल तक यह game ऐसे ही चलता रहा', set: LIVING,
    cam: { spline: [[-2.9, 1.5, 3.8], [0, 1.6, 4.5], [2.8, 1.4, 3.6]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 39 },
    ...livingBase('hero_12', 'idle', 'happy', 'smile', 'hold'), draw: sunWarm },

  { t: 45.6, vo: 'छठी class में दादाजी ने rules मुश्किल किए', set: LIVING, blur: 8,
    cam: { on: 'hero_12', size: 'close', yaw: 24, to: { yaw: -16, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'hero_12', at: [0.88, 0.14], face: 'curious', pose: 'think', yaw: -22 }],
    draw: sunWarm },

  { t: 50.2, vo: 'पुरानी playing cards उल्टी रखकर', set: LIVING, blur: 10,
    cam: { on: [0, 0.72, 0], h: 1.55, push: 0.16, yaw: 14, to: { yaw: -14 }, ease: 'io' },
    props: [
      { name: 'table', at: [0, 0.0], scale: 0.96 },
      { name: 'cards', at: [0, 0.0], y: 0.72, scale: 1.15 },
    ], draw: sunWarm },

  // ================= ACT 2: Bluff Cards & Mom's Tea Table (55.0 -> 116.0s) =================
  { t: 55.0, vo: 'एक second में बताना होता सच या bluff', set: LIVING,
    cam: { on: 'grandpa', size: 'medium', yaw: 26, to: { yaw: -22, h: 1.35 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'smirk', pose: 'show', yaw: 30, sit: 'side' }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }],
    draw: sunWarm },

  { t: 60.0, vo: 'आठवीं class तक habit बन चुका था', set: LIVING,
    cam: { spline: [[2.9, 1.4, 3.6], [0, 1.5, 4.2], [-2.8, 1.4, 3.6]], lookSpline: [[0, 1.0, -0.3], [0, 1.0, -0.3], [0, 1.0, -0.3]], fov: 38 },
    ...livingBase('hero', 'hips', 'smirk', 'proud', 'idle'), draw: sunWarm },

  { t: 65.2, vo: 'चाय की table पर जब mom कहतीं', set: KITCHEN,
    cam: { spline: [[-2.6, 1.45, 3.7], [0, 1.5, 4.2], [2.4, 1.35, 3.5]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 38 },
    actors: [
      { id: 'mom', at: [-0.75, -0.35], face: 'smile', pose: 'hold', hold: 'cup', yaw: 26, talk: true },
      { id: 'hero', at: [0.85, 0.05], face: 'curious', pose: 'idle', yaw: -28 },
    ],
    props: [{ name: 'table', at: [0.05, -0.05], scale: 0.72 }, { name: 'teacup', at: [-0.15, -0.02], y: 0.56, scale: 0.48 }],
    draw: sunDay },

  { t: 70.6, vo: 'मुझे आज कुछ नहीं हुआ है', set: KITCHEN, blur: [8, 3],
    cam: { on: 'mom', size: 'close', yaw: -20, fov: 30, to: { yaw: 16, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'mom', at: [-0.75, -0.35], face: 'worried', pose: 'hold', hold: 'cup', yaw: 20, talk: [[0, 2.2]], do: [[0, 'idle', 'smile'], [1.8, 'idle', 'worried']] }],
    draw: sunDay },

  { t: 75.5, vo: 'खिंची हुई eyebrows और दबे हुए lips', set: KITCHEN, blur: 12,
    cam: { on: 'mom', size: 'ecu', yaw: 12, fov: 28, push: 0.14 },
    actors: [{ id: 'mom', at: [-0.75, -0.35], face: 'sad', pose: 'idle', yaw: 14 }],
    draw: microRing(0.5, 0.44, 'BASELINE') },

  { t: 80.5, vo: 'random hobby की practice नहीं करा रहे थे', set: KITCHEN, blur: 6,
    cam: { on: 'hero', size: 'close', yaw: 24, to: { yaw: -16, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.85, 0.05], face: 'think', pose: 'think', yaw: -24 }],
    draw: sunDay },

  { t: 85.8, vo: 'real human lie-detector बना रहे थे', set: LIVING, blur: 10,
    cam: { on: 'grandpa', size: 'close', yaw: -26, to: { yaw: 20, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'smirk', pose: 'pointup', yaw: 24 }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 91.2, vo: 'सोमवार सुबह school में कुछ ऐसा हुआ', set: 'street', time: 'day',
    cam: { spline: [[-4.5, 1.8, 5.2], [0, 1.5, 4.6], [3.5, 1.5, 4.2]], lookSpline: [[0, 1.0, 0], [0, 1.0, 0], [0.5, 1.0, 0]], fov: 40 },
    actors: [{ id: 'hero', path: [[0, -2.5, 0.5], [4.5, 1.2, 0.5]], face: 'calm' }],
    draw: sunDay },

  { t: 96.4, vo: 'तुम corridor से गुज़र रहे थे', set: CORRIDOR,
    cam: { spline: [[-2.0, 1.4, 3.8], [0.0, 1.3, 2.9], [1.8, 1.35, 2.2]], lookSpline: [[0.4, 1.0, -2.0], [0.8, 1.0, -2.4], [1.2, 1.0, -2.5]], fov: 42 },
    actors: [
      { id: 'hero', path: [[0, -0.8, 1.2], [4.5, -0.2, -0.6]], face: 'neutral' },
      { id: 'alok', at: [2.2, -1.6], face: 'scared', pose: 'sneak', yaw: 60 },
    ],
    draw: sunDay },

  { t: 101.6, vo: 'खोया हुआ silver pen locker में छुपा दिया', set: CORRIDOR, blur: 12,
    cam: { on: [0, 0.6, 0], h: 1.65, push: 0.14, yaw: -12 },
    props: [
      { name: 'handBig', kind: 'open', at: [-0.20, 0.18], r: -0.2, c: 'white' },
      { name: 'silverpen', at: [0.16, 0.25], y: 0.55, scale: 1.25, anim: 'float' },
    ], draw: sunDay },

  { t: 106.4, vo: 'जल्दी से locker बंद किया', set: CORRIDOR,
    cam: { on: 'alok', size: 'medium', yaw: -22, to: { yaw: 18, h: 1.38 }, ease: 'io', shake: 0.45, shakeFor: 0.35 },
    actors: [{ id: 'alok', at: [2.75, -1.2], face: 'scared', pose: 'push', yaw: 68, do: [[0, 'push', 'scared'], [1.5, 'idle', 'worried', -35]] }],
    sfx: ['door-close'], draw: slamLines },

  { t: 111.2, vo: 'पूरे school में बात फैलने लगी', set: CORRIDOR,
    cam: { on: 'hero', size: 'close', yaw: 26, to: { yaw: -16, h: 0.92 }, ease: 'io' },
    actors: [{ id: 'hero', at: [-0.4, 0.2], face: 'curious', pose: 'idle', yaw: 24 }],
    draw: sunDay },

  // ================= ACT 3: Classroom & 0.15s Micro-Expression (116.0 -> 180.0s) =================
  { t: 116.0, vo: 'पाँच minute बाद class teacher ने पूछा', set: CLASSROOM,
    cam: { spline: [[-2.8, 1.55, 3.8], [0, 1.5, 4.3], [2.6, 1.45, 3.6]], lookSpline: [[0, 1.05, -0.5], [0, 1.05, -0.5], [0, 1.05, -0.5]], fov: 39 },
    actors: [
      { id: 'teacher', at: [-1.1, -0.9], face: 'serious', pose: 'point', yaw: 30, talk: true },
      { id: 'alok', at: [0.55, -0.2], face: 'calm', pose: 'idle', yaw: -24 },
      { id: 'hero', at: [1.75, 0.4], face: 'curious', pose: 'idle', yaw: -35 },
    ],
    draw: sunDay },

  { t: 121.2, vo: 'आलोक ने एकदम calm चेहरे से हाथ ऊपर किया', set: CLASSROOM, blur: 6,
    cam: { on: 'alok', size: 'medium', yaw: -22, to: { yaw: 18, h: 1.32 }, ease: 'io' },
    actors: [{ id: 'alok', at: [0.55, -0.2], face: 'smile', pose: 'pointup', yaw: -18, talk: true }],
    draw: sunDay },

  { t: 126.4, vo: 'मैंने तो उसे छुआ भी नहीं', set: CLASSROOM, blur: 10,
    cam: { on: 'alok', size: 'close', yaw: 18, to: { yaw: -14, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'alok', at: [0.55, -0.2], face: 'calm', pose: 'shrug', yaw: -12, talk: [[0, 2.5]] }],
    draw: sunDay },

  { t: 131.2, vo: 'आधे second से भी कम समय के लिए', set: CLASSROOM, blur: 14,
    cam: { on: 'alok', size: 'ecu', yaw: -14, fov: 26, push: 0.16 },
    actors: [{ id: 'alok', at: [0.55, -0.2], face: 'scared', pose: 'idle', yaw: -6, do: [[0, 'idle', 'calm'], [0.8, 'idle', 'scared'], [1.5, 'idle', 'worried']] }],
    draw: microRing(0.5, 0.43, '0.15 s') },

  { t: 136.0, vo: 'आलोक के होंठ हल्के से दबे', set: CLASSROOM, blur: 12,
    cam: { on: 'alok', size: 'ecu', yaw: 16, fov: 25, to: { yaw: -12, h: 0.46 }, ease: 'io' },
    actors: [{ id: 'alok', at: [0.55, -0.2], face: 'worried', pose: 'idle', yaw: -12 }],
    draw: microRing(0.51, 0.72, 'LIPS') },

  { t: 141.0, vo: 'दादाजी की आवाज़ गूँज उठी', set: LIVING, time: 'sunset', blur: 14,
    cam: { on: 'grandpa', size: 'close', yaw: -22, to: { yaw: 18, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'smirk', pose: 'hold', yaw: 24, talk: true }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 146.5, vo: 'जब आवाज़ ज़्यादा smooth हो', set: CLASSROOM,
    cam: { spline: [[2.4, 1.4, 3.6], [0, 1.35, 4.0], [-2.5, 1.4, 3.6]], lookSpline: [[0.5, 1.0, -0.2], [0.5, 1.0, -0.2], [0.5, 1.0, -0.2]], fov: 38 },
    actors: [
      { id: 'alok', at: [0.55, -0.2], face: 'worried', pose: 'idle', yaw: -18 },
      { id: 'hero', at: [1.75, 0.4], face: 'smirk', pose: 'cross', yaw: -32 },
    ],
    draw: sunDay },

  { t: 151.8, vo: 'और शरीर अचानक रुक जाए', set: CLASSROOM, blur: 10,
    cam: { on: 'alok', size: 'close', yaw: -24, to: { yaw: 16, h: 0.86 }, ease: 'io' },
    actors: [{ id: 'alok', at: [0.55, -0.2], face: 'scared', pose: 'idle', yaw: -20 }],
    draw: sunDay },

  { t: 157.0, vo: 'वहाँ कुछ छुपा है', set: CORRIDOR, blur: 8,
    cam: { on: [0, 0.78, 0], h: 1.6, push: 0.16, yaw: 10, to: { yaw: -10 }, ease: 'io' },
    props: [
      { name: 'desk', at: [0, 0.0], scale: 1.05 },
      { name: 'silverpen', at: [0, 0.0], y: 0.66, scale: 1.45 },
    ],
    draw: sunDay },

  // ================= ACT 4: Night Research — Real Psychology (162.0 -> 232.0s) =================
  { t: 162.0, vo: 'घर लौटते ही तुमने internet पर search किया', set: BEDROOM,
    cam: { spline: [[-2.6, 1.5, 3.5], [0, 1.45, 4.0], [2.5, 1.35, 3.4]], lookSpline: [[0.4, 1.0, -0.4], [0.4, 1.0, -0.4], [0.4, 1.0, -0.4]], fov: 38 },
    actors: [{ id: 'hero', at: [0.22, -0.5], face: 'curious', pose: 'hold', yaw: 38 }],
    props: [{ name: 'desk', at: [0.85, -0.5] }, { name: 'laptop', at: [0.85, -0.5], y: 0.75, scale: 0.9 }],
    sfx: ['typing'], draw: sunNight },

  { t: 167.5, vo: 'इन्हें micro-expressions कहा जाता है', set: BEDROOM, blur: 12,
    cam: { on: [0, 1.0, 0], h: 2.2, push: 0.10 },
    draw: ekmanCard(0) },

  { t: 173.0, vo: 'सिर्फ़ 1/25 से 1/5 second तक', set: BEDROOM, blur: 8,
    cam: { on: 'hero', size: 'close', yaw: 24, to: { yaw: -18, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'hero', at: [-0.2, -0.35], face: 'shock', pose: 'think', yaw: 20 }],
    draw: sunNight },

  { t: 178.4, vo: 'Paul Ekman की research ने दिखाया', set: BEDROOM, blur: 12,
    cam: { on: [0, 1.0, 0], h: 2.0, push: 0.12, yaw: 14, to: { yaw: -14 }, ease: 'io' },
    draw: ekmanCard(1) },

  { t: 184.0, vo: 'डर, गुस्सा और घबराहट एक जैसे दिखते हैं', set: BEDROOM,
    cam: { spline: [[2.4, 1.4, 3.5], [0, 1.5, 4.1], [-2.5, 1.35, 3.4]], lookSpline: [[0, 1.0, -0.3], [0, 1.0, -0.3], [0, 1.0, -0.3]], fov: 38 },
    actors: [{ id: 'hero', at: [-0.2, -0.35], face: 'think', pose: 'cross', yaw: 10 }],
    props: [{ name: 'desk', at: [0.85, -0.5] }, { name: 'laptop', at: [0.85, -0.5], y: 0.75, scale: 0.9 }],
    draw: sunNight },

  { t: 189.6, vo: 'लेकिन एक catch था', set: BEDROOM, blur: 10,
    cam: { on: 'hero', size: 'ecu', yaw: -18, fov: 28, push: 0.15 },
    actors: [{ id: 'hero', at: [-0.2, -0.35], face: 'worried', pose: 'idle', yaw: 12 }],
    draw: sunNight },

  { t: 194.8, vo: 'कोई भी एक sign झूठ prove नहीं करता', set: BEDROOM, blur: 12,
    cam: { on: [0, 1.0, 0], h: 2.1, push: 0.10 },
    draw: ekmanCard(2) },

  { t: 200.4, vo: 'असली skill normal baseline देखना है', set: LIVING, time: 'sunset', blur: 8,
    cam: { on: 'grandpa', size: 'medium', yaw: -24, to: { yaw: 20, h: 1.32 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'proud', pose: 'pointup', yaw: 28, sit: 'side' }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 206.0, vo: 'तभी समझ आया दादाजी क्यों लेते थे test', set: LIVING, time: 'sunset',
    cam: { spline: [[-2.9, 1.5, 3.8], [0, 1.6, 4.4], [2.9, 1.4, 3.6]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 39 },
    ...livingBase('hero_12', 'think', 'shock', 'smile', 'hold'), draw: sunWarm },

  { t: 212.0, vo: 'हर सवाल पर आवाज़ या posture बदलता है', set: BEDROOM, blur: 8,
    cam: { on: 'hero', size: 'close', yaw: -20, to: { yaw: 18, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'hero', at: [-0.2, -0.35], face: 'smirk', pose: 'hips', yaw: 14 }],
    draw: sunNight },

  { t: 217.5, vo: 'अब school में जो दिखता, किसी को नज़र न आता', set: CORRIDOR,
    cam: { spline: [[-2.4, 1.4, 3.8], [0, 1.35, 3.2], [2.2, 1.4, 2.8]], lookSpline: [[0, 1.0, -1.5], [0, 1.0, -1.5], [0, 1.0, -1.5]], fov: 40 },
    actors: [
      { id: 'hero', at: [-0.3, 0.3], face: 'calm', pose: 'hips', yaw: 15 },
      { id: 'alok', at: [1.5, -1.0], face: 'worried', pose: 'idle', yaw: -35 },
    ],
    draw: sunDay },

  { t: 223.0, vo: 'हर चेहरा एक खुली किताब बन गया', set: CLASSROOM,
    cam: { on: 'hero', size: 'medium', yaw: -28, to: { yaw: 24, h: 1.35 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.0, 0.2], face: 'smirk', pose: 'cross', yaw: 18 }],
    draw: sunDay },

  { t: 227.5, vo: 'जो बाकी किसी को नज़र नहीं आता', set: CLASSROOM, blur: 8,
    cam: { on: 'hero', size: 'close', yaw: 18, to: { yaw: -18, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.0, 0.2], face: 'think', pose: 'idle', yaw: -10 }],
    draw: sunDay },
];
