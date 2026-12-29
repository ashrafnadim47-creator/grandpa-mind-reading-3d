// story.js — v5 ULTRA: FULL 7 min 15.069 s (435.069 s) True-3D Hyrexverse Movie (~165+ fast @toi-histoire cuts!)
import { cast, props, sets } from './assets_story.js';
import acts14 from './acts_1_4.js';
import acts58 from './acts_5_8.js';

export { cast, props, sets };

const TOTAL_LEN = 435.069;

// Deterministic @toi-histoire 2.4–2.8s fast-cut splitter:
// Splits any shot > 3.6s into an alternating 3D reverse-angle / listener reaction / macro orbit!
function expandFastCuts(rawShots, totalLen) {
  const out = [];
  for (let i = 0; i < rawShots.length; i++) {
    const s = rawShots[i];
    const nextT = i + 1 < rawShots.length ? rawShots[i + 1].t : totalLen;
    const dur = nextT - s.t;
    out.push(s);

    // Only split if long enough to keep both beats crisp (>= 1.8s each)
    if (dur <= 3.6) continue;

    // For very long shots (> 6.0s), split into 2 cuts -> 3 crisp beats (~2.2s each)
    const parts = dur > 6.0 ? 3 : 2;
    for (let p = 1; p < parts; p++) {
      const tCut = +(s.t + (dur * p) / parts).toFixed(3);
      const actors = Array.isArray(s.actors) ? s.actors : [];
      let altCam;

      if (actors.length >= 2) {
        // True reverse-angle / listener reaction cut between characters
        const pick = actors[(p + i) % actors.length];
        const sideYaw = ((i + p) % 2 === 0 ? 1 : -1) * (20 + ((i * 7) % 14));
        altCam = {
          on: pick.id,
          size: p === 1 ? 'close' : 'medium',
          yaw: sideYaw,
          pitch: p === 1 ? -3 : 4,
          fov: p === 1 ? 30 : 35,
          to: { yaw: -sideYaw * 0.65, h: p === 1 ? 0.90 : 1.32 },
          ease: 'io',
        };
      } else if (actors.length === 1) {
        // Single-actor dynamic angle flip (close <-> medium <-> ecu)
        const a = actors[0];
        const baseYaw = s.cam && typeof s.cam.yaw === 'number' ? s.cam.yaw : 18;
        const flipYaw = (baseYaw >= 0 ? -1 : 1) * Math.max(16, Math.min(34, Math.abs(baseYaw) + 6));
        const nextSize = (s.cam && s.cam.size === 'close')
          ? (p === 1 ? 'medium' : 'ecu')
          : 'close';
        altCam = {
          on: a.id,
          size: nextSize,
          yaw: p % 2 === 1 ? flipYaw : -flipYaw * 0.8,
          pitch: p % 2 === 1 ? 3 : -3,
          fov: nextSize === 'ecu' ? 27 : (nextSize === 'close' ? 31 : 36),
          push: 0.12,
          to: { yaw: (p % 2 === 1 ? -1 : 1) * 14 },
          ease: 'io',
        };
      } else {
        // Prop / macro insert / empty room: alternate flipped 3D orbit angle
        const c0 = s.cam || {};
        if (c0.spline) {
          const sp = [...c0.spline].reverse();
          const lp = c0.lookSpline ? [...c0.lookSpline].reverse() : undefined;
          altCam = { spline: sp, ...(lp ? { lookSpline: lp } : {}), fov: (c0.fov || 40) - 3 };
        } else {
          const by = typeof c0.yaw === 'number' ? c0.yaw : 12;
          altCam = {
            on: c0.on || [0, 0.8, 0],
            h: Math.max(1.2, (c0.h || 1.8) * (p % 2 === 1 ? 0.88 : 1.08)),
            yaw: -(by || 16),
            pitch: p % 2 === 1 ? 5 : -2,
            push: 0.14,
            fov: 36,
            to: { yaw: by || 14 },
            ease: 'io',
          };
        }
      }

      // Copy shot keeping exact set, actors, props, overlays, and zero duplicate SFX
      const altShot = {
        ...s,
        t: tCut,
        cam: altCam,
        blur: s.blur !== undefined ? s.blur : (actors.length >= 2 ? 6 : undefined),
      };
      delete altShot.sfx; // Never double-trigger SFX on the cut
      out.push(altShot);
    }
  }
  return out;
}

const ALL_SHOTS = expandFastCuts([...acts14, ...acts58], TOTAL_LEN);

export default {
  title: 'What If Your GRANDPA Had Been Secretly Training You to Read Minds… Since You Were 5?',
  aspect: '16:9',
  fps: 25,
  length: TOTAL_LEN,
  season: 'autumn',
  sfxAuto: false, // we mix pure untouched VO + curated real SFX bank externally (-14 LUFS, zero synth music!)
  shots: ALL_SHOTS,
  thumbs: [
    {
      set: { name: 'room.living', time: 'sunset', curtain: 'orange' },
      cam: { on: [0.6, 1.15, 0], h: 2.6, yaw: -10 },
      actors: [
        { id: 'grandpa', at: [1.95, 0.35], scale: 1.32, face: 'smirk', pose: 'hold', yaw: -28 },
        { id: 'hero', at: [1.02, 0.12], scale: 1.08, face: 'shock', pose: 'idle', yaw: 20 },
      ],
      text: ['HE READ', 'MY MIND?!'],
      colors: ['#ffffff', '#ffe066'],
      tx: 0.25, ty: 0.44, size: 155,
    },
  ],
};
