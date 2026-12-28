// story.js — FULL 7 min 15.069 s (435.069 s) True-3D Hyrexverse Movie!
import { cast, props, sets } from './assets_story.js';
import acts14 from './acts_1_4.js';
import acts58 from './acts_5_8.js';

export { cast, props, sets };

export default {
  title: 'What If Your GRANDPA Had Been Secretly Training You to Read Minds… Since You Were 5?',
  aspect: '16:9',
  fps: 25,
  length: 435.069,
  season: 'autumn',
  sfxAuto: false, // we mix pure untouched VO + curated 253-file mega SFX bank externally (-14 LUFS, zero synth music!)
  shots: [...acts14, ...acts58],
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
