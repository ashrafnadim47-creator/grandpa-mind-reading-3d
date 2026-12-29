// acts_5_8.js — Acts 5 to 8 (232.0s -> 435.069s)
import { sunOverlay, microRing, pocketGlance, blushTint, gpWritingCard } from './assets_story.js';

const CLASSROOM = { name: 'room.classroom', board: 'FINAL  EXAM' };
const STREET_EVE = { name: 'street', time: 'sunset' };
const TROPHY = { name: 'trophyHall', time: 'night' };
const OFFICE = { name: 'room.office', time: 'sunset', curtain: 'dark' };
const LIVING = { name: 'room.living', time: 'sunset', curtain: 'orange' };

const sunDay = sunOverlay(0.16, '255,248,215');
const sunEve = sunOverlay(0.20, '255,195,130');
const sunWarm = sunOverlay(0.22, '255,228,165');
const sunMoon = sunOverlay(0.22, '175,215,255');

export default [
  // ================= ACT 5: Behind Every Smile (232.0 -> 275.0s) =================
  { t: 232.0, vo: 'Exam के दौरान जो confident बना घूम रहा था', set: CLASSROOM,
    cam: { spline: [[-2.6, 1.5, 3.6], [0, 1.45, 4.1], [2.4, 1.4, 3.5]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 39 },
    actors: [
      { id: 's1', at: [-0.8, -0.4], face: 'proud', pose: 'hips', yaw: 24, do: [[0, 'hips', 'proud'], [2.5, 'facepalm', 'scared']] },
      { id: 'hero', at: [1.0, 0.2], face: 'curious', pose: 'idle', yaw: -30 },
    ],
    draw: sunDay },

  { t: 237.5, vo: 'जबड़े की muscle कस गई, अंदर से panic', set: CLASSROOM, blur: 10,
    cam: { on: 's1', size: 'close', yaw: -20, to: { yaw: 16, h: 0.88 }, ease: 'io' },
    actors: [{ id: 's1', at: [-0.8, -0.4], face: 'scared', pose: 'idle', yaw: 18 }],
    draw: microRing(0.5, 0.45, 'PANIC') },

  { t: 243.0, vo: 'तुम्हारा सबसे अच्छा दोस्त जो हँसते हुए कह रहा था', set: STREET_EVE,
    cam: { spline: [[-3.2, 1.55, 4.4], [0, 1.45, 4.6], [3.0, 1.5, 4.2]], lookSpline: [[0, 1.0, 0], [0, 1.0, 0], [0, 1.0, 0]], fov: 39 },
    actors: [
      { id: 'best_friend', at: [-0.75, 0.0], face: 'laugh', pose: 'wave', yaw: 28, talk: true },
      { id: 'hero', at: [0.85, 0.2], face: 'sad', pose: 'idle', yaw: -28 },
    ],
    draw: sunEve },

  { t: 248.5, vo: 'party में न बुलाने का कोई फ़र्क नहीं पड़ा', set: STREET_EVE, blur: 10,
    cam: { on: 'best_friend', size: 'close', yaw: 20, to: { yaw: -16, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'best_friend', at: [-0.75, 0.0], face: 'sad', pose: 'idle', yaw: 18, do: [[0, 'wave', 'smile'], [1.8, 'idle', 'sad']] }],
    draw: sunEve },

  { t: 254.0, vo: 'आँखों के नीचे की हल्की थकान', set: STREET_EVE, blur: 12,
    cam: { on: 'hero', size: 'close', yaw: -22, to: { yaw: 16, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.85, 0.2], face: 'worried', pose: 'idle', yaw: -20 }],
    draw: sunEve },

  { t: 259.5, vo: 'power cool कम और भारी ज़्यादा है', set: STREET_EVE,
    cam: { on: 'hero', size: 'wide', yaw: -25, to: { yaw: 25, h: 3.6 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.2, 0.2], face: 'sad', pose: 'idle', yaw: 0 }],
    draw: sunEve },

  { t: 265.0, vo: 'मुस्कान के पीछे छुपा सच अनदेखा नहीं कर सकते', set: STREET_EVE, blur: 8,
    cam: { on: 'hero', size: 'medium', yaw: 22, to: { yaw: -20, h: 1.32 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.2, 0.2], face: 'think', pose: 'cross', yaw: -14 }],
    draw: sunEve },

  { t: 270.0, vo: 'फिर आया सबसे बड़ा test', set: TROPHY, blur: 4,
    cam: { on: [0, 1.15, -2.0], h: 2.35, push: 0.18 },
    props: [{ name: 'trophyCase', at: [0, -2.5], y: 0.24, scale: 1.35 }],
    sfx: ['glass-break'], draw: sunMoon },

  // ================= ACT 6: Trophy Cabinet & Principal's Office Climax (275.0 -> 350.0s) =================
  { t: 275.0, vo: 'trophy cabinet टूट गया, gold medal गायब', set: TROPHY,
    cam: { spline: [[-2.6, 1.35, 3.0], [0, 1.55, 3.8], [2.6, 1.35, 3.0]], lookSpline: [[0, 1.25, -2.5], [0, 1.25, -2.5], [0, 1.25, -2.5]], fov: 42 },
    props: [{ name: 'trophyCase', at: [0, -2.5], y: 0.24, scale: 1.45 }], draw: sunMoon },

  { t: 280.5, vo: 'Principal ने तुम्हें और चार seniors को बुलाया', set: OFFICE,
    cam: { spline: [[-3.3, 1.65, 3.9], [0, 1.55, 4.6], [3.3, 1.6, 3.9]], lookSpline: [[0, 1.0, -0.5], [0, 1.0, -0.5], [0, 1.0, -0.5]], fov: 42 },
    actors: [
      { id: 'principal', at: [0, -1.2], face: 'angry', pose: 'hips', yaw: 0, talk: true },
      { id: 's1', at: [-2.1, -0.1], face: 'angry', pose: 'point', yaw: 36 },
      { id: 's2', at: [-1.05, 0.3], face: 'rage', pose: 'push', yaw: 20 },
      { id: 's3', at: [0.95, 0.3], face: 'calm', pose: 'cross', yaw: -18 },
      { id: 's4', at: [2.05, -0.1], face: 'worried', pose: 'hold', yaw: -35 },
    ],
    props: [{ name: 'desk', at: [0, -0.75], scale: 0.9 }], draw: sunEve },

  { t: 286.0, vo: 'जब तक सच सामने नहीं आता, यहीं रहोगे', set: OFFICE, blur: 8,
    cam: { on: 'principal', size: 'close', yaw: -18, to: { yaw: 18, h: 0.92 }, ease: 'io' },
    actors: [{ id: 'principal', at: [0, -1.2], face: 'angry', pose: 'point', yaw: 0, talk: true }],
    draw: sunEve },

  { t: 291.2, vo: 'पहला लड़का ज़ोर-ज़ोर से सफाई दे रहा था', set: OFFICE, blur: 8,
    cam: { on: 's1', size: 'close', yaw: -22, to: { yaw: 16, h: 0.92 }, ease: 'io' },
    actors: [{ id: 's1', at: [-2.1, -0.1], face: 'angry', pose: 'point', yaw: 30, talk: true }],
    draw: sunEve },

  { t: 296.4, vo: 'दूसरा गुस्से में table पर हाथ पटक रहा था', set: OFFICE, blur: 6,
    cam: { on: 's2', size: 'medium', yaw: 22, to: { yaw: -18, h: 1.32 }, ease: 'io', shake: 0.6, shakeFor: 0.45 },
    actors: [{ id: 's2', at: [-1.05, 0.3], face: 'rage', pose: 'push', yaw: 20 }],
    sfx: ['door-bang'], draw: sunEve },

  { t: 301.2, vo: 'तीसरा शांत बैठा था', set: OFFICE, blur: 10,
    cam: { on: 's3', size: 'close', yaw: 20, to: { yaw: -16, h: 0.88 }, ease: 'io' },
    actors: [{ id: 's3', at: [0.95, 0.3], face: 'calm', pose: 'cross', yaw: -14 }],
    draw: sunEve },

  { t: 305.8, vo: 'चौथा बार-बार अपनी wrist watch देख रहा था', set: OFFICE, blur: 8,
    cam: { on: [0, 0.85, 0], h: 1.55, push: 0.16, yaw: -10, to: { yaw: 10 }, ease: 'io' },
    props: [
      { name: 'desk', at: [0, 0.0], scale: 1.08 },
      { name: 'wristwatch', at: [0, 0.0], y: 0.92, scale: 1.15 },
    ],
    sfx: ['clock'], draw: sunEve },

  { t: 310.6, vo: 'तुम बस हर एक के normal baseline को notice करते रहे', set: OFFICE,
    cam: { spline: [[-2.8, 1.5, 4.2], [0, 1.45, 4.6], [2.8, 1.5, 4.2]], lookSpline: [[0, 1.0, -0.2], [0, 1.0, -0.2], [0, 1.0, -0.2]], fov: 42 },
    actors: [
      { id: 'hero', at: [0, 1.15], face: 'think', pose: 'think', yaw: 0 },
      { id: 's1', at: [-1.95, -0.4], face: 'worried', pose: 'idle', yaw: 24 },
      { id: 's2', at: [-0.75, -0.4], face: 'angry', pose: 'idle', yaw: 12 },
      { id: 's3', at: [0.75, -0.4], face: 'calm', pose: 'cross', yaw: -12 },
      { id: 's4', at: [1.95, -0.4], face: 'worried', pose: 'idle', yaw: -24 },
    ],
    draw: sunEve },

  { t: 316.0, vo: 'क्या किसी ने शाम 6 बजे trophy hall का door देखा', set: OFFICE,
    cam: { spline: [[3.2, 1.5, 3.8], [0, 1.45, 4.4], [-3.0, 1.5, 3.8]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 40 },
    actors: [
      { id: 'principal', at: [0, -1.2], face: 'serious', pose: 'point', yaw: 0, talk: true },
      { id: 's1', at: [-2.1, -0.1], face: 'worried', pose: 'idle', yaw: 30 },
      { id: 's2', at: [-1.05, 0.3], face: 'curious', pose: 'idle', yaw: 20 },
      { id: 's3', at: [0.95, 0.3], face: 'calm', pose: 'cross', yaw: -18 },
      { id: 's4', at: [2.05, -0.1], face: 'worried', pose: 'idle', yaw: -35 },
    ],
    draw: sunEve },

  { t: 321.5, vo: 'नज़र अचानक अपनी ही pocket की तरफ़ गई', set: OFFICE, blur: 8,
    cam: { on: 's3', size: 'medium', yaw: -14, fov: 30, push: 0.14 },
    actors: [{ id: 's3', at: [0.95, 0.3], face: 'scared', pose: 'idle', yaw: -8 }],
    draw: pocketGlance },

  { t: 327.0, vo: 'गले के पास हाथ एक पल के लिए ठहरा', set: OFFICE, blur: 10,
    cam: { on: 's3', size: 'close', yaw: 20, to: { yaw: -16, h: 1.05 }, ease: 'io' },
    actors: [{ id: 's3', at: [0.95, 0.3], face: 'scared', pose: 'think', yaw: -12 }],
    draw: microRing(0.5, 0.62, 'THROAT') },

  { t: 332.5, vo: 'वह पहले से तैयार होकर आया था', set: OFFICE, blur: 6,
    cam: { on: 'hero', size: 'close', yaw: 20, pitch: -4, to: { yaw: -18, h: 0.86 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0, 0.9], face: 'smirk', pose: 'point', yaw: 18, talk: true }],
    draw: sunEve },

  { t: 338.0, vo: 'तुम्हें कैसे पता था door अंदर से lock था', set: OFFICE,
    cam: { on: 'hero', size: 'medium', yaw: -22, to: { yaw: 18, h: 1.30 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0, 0.9], face: 'calm', pose: 'hips', yaw: 16, talk: true }],
    draw: sunEve },

  { t: 344.0, vo: 'पूरा office freeze हो गया, चेहरा लाल पड़ गया', set: OFFICE, blur: 10,
    cam: { on: 's3', size: 'close', yaw: -20, to: { yaw: 18, h: 0.88 }, ease: 'io', shake: 0.4, shakeFor: 0.3 },
    actors: [{ id: 's3', at: [0.95, 0.3], face: 'cry', pose: 'facepalm', yaw: -10 }],
    draw: blushTint },

  // ================= ACT 7: Grandpa's Secret Envelope (350.0 -> 385.0s) =================
  { t: 350.0, vo: 'Principal ने एक पुराना envelope तुम्हारी तरफ़ बढ़ाया', set: OFFICE, blur: 8,
    cam: { on: [0, 0.85, 0], h: 1.55, push: 0.16, yaw: -12, to: { yaw: 12 }, ease: 'io' },
    props: [
      { name: 'desk', at: [0, 0.0], scale: 1.08 },
      { name: 'envelope', at: [0, 0.0], y: 0.88, scale: 1.15 },
    ],
    draw: sunWarm },

  { t: 356.0, vo: 'उस पर दादाजी के हाथ की writing थी', set: OFFICE, blur: 8,
    cam: { on: [-0.25, 0.9, 0.6], h: 1.5, yaw: 10, to: { yaw: -10 }, ease: 'io' },
    actors: [{ id: 'hero', at: [-0.65, 0.6], face: 'shock', pose: 'hold', hold: 'letter', yaw: 20 }],
    draw: gpWritingCard },

  { t: 362.0, vo: 'मैंने तुम्हें कभी smart महसूस करने को train नहीं किया', set: LIVING,
    cam: { spline: [[-2.8, 1.45, 3.6], [0, 1.5, 4.2], [2.6, 1.4, 3.6]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 38 },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'calm', pose: 'hold', hold: 'cup', yaw: 28, sit: 'side' }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 365.6, vo: 'मैं चाहता था तुम सिर्फ़ सुनना सीखो', set: LIVING, blur: 8,
    cam: { on: 'grandpa', size: 'close', yaw: -22, to: { yaw: 18, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'smile', pose: 'hold', hold: 'cup', yaw: 24, talk: true }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 369.0, vo: 'ताकि असली feeling समझ सको', set: OFFICE, blur: 8,
    cam: { on: 'hero', size: 'medium', yaw: -22, to: { yaw: 18, h: 1.3 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0, 0.6], face: 'sad', pose: 'hold', hold: 'letter', yaw: 12 }],
    draw: sunWarm },

  { t: 373.0, vo: 'चाहे कोई कितना भी छुपाए', set: OFFICE, blur: 10,
    cam: { on: 'hero', size: 'ecu', yaw: 16, to: { yaw: -12, h: 0.56 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0, 0.6], face: 'think', pose: 'hold', hold: 'letter', yaw: 10 }],
    draw: sunWarm },

  { t: 377.0, vo: 'डर हो, झूठ हो, या दोस्त की छुपी उदासी', set: STREET_EVE, blur: 10,
    cam: { on: 'best_friend', size: 'close', yaw: -20, to: { yaw: 18, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'best_friend', at: [0, 0], face: 'calm', pose: 'smile', yaw: 0 }],
    draw: sunEve },

  { t: 381.0, vo: 'हर चेहरे की अपनी कहानी होती है', set: STREET_EVE, blur: 6,
    cam: { spline: [[-2.4, 1.45, 3.8], [0, 1.5, 4.2], [2.4, 1.45, 3.8]], lookSpline: [[0, 1.0, 0], [0, 1.0, 0], [0, 1.0, 0]], fov: 39 },
    actors: [
      { id: 'best_friend', at: [-0.65, 0.0], face: 'happy', pose: 'wave', yaw: 24 },
      { id: 'hero', at: [0.75, 0.1], face: 'smile', pose: 'idle', yaw: -24 },
    ], draw: sunEve },

  // ================= ACT 8: Bookend Tea Finale (385.0 -> 435.069s) — Fast 3.5-4.5s Cuts! =================
  { t: 385.0, vo: 'उस शाम घर पहुँचे, दादाजी चाय पी रहे थे', set: LIVING,
    cam: { spline: [[3.1, 1.45, 3.6], [0, 1.55, 4.4], [-3.0, 1.42, 3.5]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 38 },
    actors: [
      { id: 'grandpa', at: [-0.90, -0.48], face: 'happy', pose: 'hold', hold: 'cup', yaw: 32, sit: 'side' },
      { id: 'hero', at: [0.88, 0.14], face: 'happy', pose: 'idle', yaw: -32 },
    ],
    props: [
      { name: 'chair', at: [-0.96, -0.60], c: 'brown' },
      { name: 'table', at: [0.02, -0.02], scale: 0.72 },
      { name: 'teacup', at: [-0.22, 0.02], y: 0.56, scale: 0.50 },
    ],
    draw: sunWarm },

  { t: 388.8, vo: 'गर्म भाप उठती हुई चाय', set: LIVING, blur: 12,
    cam: { on: [-0.22, 0.72, 0.02], h: 1.3, push: 0.16, yaw: -12, to: { yaw: 12 }, ease: 'io' },
    props: [
      { name: 'table', at: [0.02, -0.02], scale: 0.78 },
      { name: 'teacup', at: [-0.22, 0.02], y: 0.62, scale: 0.90 },
    ], draw: sunWarm },

  { t: 392.0, vo: 'तुमने दोनों मुट्ठियाँ रखीं — आज chocolate किस हाथ में है?', set: LIVING, blur: 14,
    cam: { on: [0, 0.6, 0], h: 1.9, push: 0.12 },
    props: [
      { name: 'handBig', kind: 'fist', at: [-0.36, 0.2], r: -0.22, c: 'navy', anim: 'float' },
      { name: 'handBig', kind: 'fist', at: [0.36, 0.2], r: 0.22, c: 'navy', dir: -1, anim: 'float' },
    ], draw: sunWarm },

  { t: 395.8, vo: 'वही पुराना खेल, अब तुम बड़े थे', set: LIVING, blur: 6,
    cam: { on: 'hero', size: 'medium', yaw: -22, to: { yaw: 18, h: 1.32 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.88, 0.14], face: 'smirk', pose: 'hold', yaw: -24 }],
    draw: sunWarm },

  { t: 399.0, vo: 'दादाजी हँसे और बोले — इस बार हाथ देखने की ज़रूरत नहीं', set: LIVING, blur: 8,
    cam: { on: 'grandpa', size: 'close', yaw: -22, to: { yaw: 18, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'laugh', pose: 'hold', yaw: 26, talk: true }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 402.8, vo: 'प्यार भरी चमक उनकी आँखों में', set: LIVING, blur: 10,
    cam: { on: 'grandpa', size: 'ecu', yaw: 14, fov: 26, push: 0.12 },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'happy', pose: 'hold', yaw: 18 }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 406.0, vo: 'आँखें बता रही हैं, मेरे लिए सिर्फ़ सम्मान है', set: LIVING, blur: 6,
    cam: { on: 'hero', size: 'close', yaw: 24, to: { yaw: -18, h: 0.90 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.88, 0.14], face: 'smile', pose: 'idle', yaw: -20 }],
    draw: sunWarm },

  { t: 409.5, vo: 'मुस्कान के साथ दादाजी का सम्मान', set: LIVING, blur: 6,
    cam: { on: 'grandpa', size: 'medium', yaw: -26, to: { yaw: 20, h: 1.35 }, ease: 'io' },
    actors: [{ id: 'grandpa', at: [-0.90, -0.48], face: 'proud', pose: 'hold', hold: 'cup', yaw: 28, sit: 'side' }],
    props: [{ name: 'chair', at: [-0.96, -0.60], c: 'brown' }], draw: sunWarm },

  { t: 413.0, vo: 'असली mind reading तब होती है जब एक शब्द भी न बोला हो', set: LIVING,
    cam: { spline: [[-2.9, 1.5, 3.8], [0, 1.65, 4.6], [2.9, 1.5, 3.8]], lookSpline: [[0, 1.0, -0.4], [0, 1.0, -0.4], [0, 1.0, -0.4]], fov: 40 },
    actors: [
      { id: 'grandpa', at: [-0.90, -0.48], face: 'happy', pose: 'hold', hold: 'cup', yaw: 32, sit: 'side' },
      { id: 'hero', at: [0.88, 0.14], face: 'happy', pose: 'cheer', yaw: -32 },
    ],
    props: [
      { name: 'chair', at: [-0.96, -0.60], c: 'brown' },
      { name: 'table', at: [0.02, -0.02], scale: 0.72 },
      { name: 'teacup', at: [-0.22, 0.02], y: 0.56, scale: 0.50 },
    ],
    draw: sunWarm },

  { t: 417.5, vo: 'और फिर भी कोई तुम्हारा सच समझ जाए', set: LIVING, blur: 6,
    cam: { on: 'hero', size: 'close', yaw: -20, to: { yaw: 16, h: 0.88 }, ease: 'io' },
    actors: [{ id: 'hero', at: [0.88, 0.14], face: 'happy', pose: 'smile', yaw: -22 }],
    draw: sunWarm },

  { t: 422.0, vo: 'तुम सबसे पहले किस इंसान का सच जानना चाहते?', set: LIVING, blur: 2,
    cam: { on: [0.0, 1.0, 0.0], h: 2.8, yaw: 34, pitch: 8, push: -0.22, to: { yaw: -22, h: 3.4 }, ease: 'io', fov: 42 },
    actors: [
      { id: 'grandpa', at: [-0.90, -0.48], face: 'smile', pose: 'hold', hold: 'cup', yaw: 24, sit: 'side' },
      { id: 'hero', at: [0.88, 0.14], face: 'happy', pose: 'wave', yaw: -22 },
    ],
    props: [
      { name: 'chair', at: [-0.96, -0.60], c: 'brown' },
      { name: 'table', at: [0.02, -0.02], scale: 0.72 },
      { name: 'teacup', at: [-0.22, 0.02], y: 0.56, scale: 0.50 },
    ],
    draw: sunWarm },

  { t: 428.5, vo: 'कमेंट में ज़रूर बताना', set: LIVING, blur: 4,
    cam: { spline: [[-2.2, 1.35, 3.8], [0, 1.5, 4.6], [2.4, 1.75, 5.2]], lookSpline: [[0, 1.05, -0.35], [0, 1.05, -0.35], [0, 1.05, -0.35]], fov: 40 },
    actors: [
      { id: 'grandpa', at: [-0.90, -0.48], face: 'laugh', pose: 'hold', hold: 'cup', yaw: 28, sit: 'side' },
      { id: 'hero', at: [0.88, 0.14], face: 'happy', pose: 'cheer', yaw: -26 },
    ],
    props: [
      { name: 'chair', at: [-0.96, -0.60], c: 'brown' },
      { name: 'table', at: [0.02, -0.02], scale: 0.72 },
      { name: 'teacup', at: [-0.22, 0.02], y: 0.56, scale: 0.50 },
    ],
    draw: sunWarm },
];
