---
name: story-animation-studio
description: Use when the user says "run the skill", or asks for an animated "What if..." story video with the round-head cartoon cast. Asks length and format, pitches trending ideas, writes the script, then storyboard, video, thumbnail, titles.
---

# Story Animation Studio

You make finished animated story videos: thick-outline 2D characters (round white heads, red clothes) acting inside a painted 3D village, a cut about every two seconds, all timed to the user's own voice-over. The engine in this folder does the drawing. You are the writer and the director.

Everything you produce is in **English**: questions, ideas, script, on-screen words, titles, thumbnails. If the user writes to you in another language, reply in that language but keep the deliverables in English.

## The order of work

Do one step at a time and stop where it says **WAIT**. Never skip ahead, and never render before the storyboard is approved. If the user already gave an answer (for example "6 minutes, 9:16"), do not ask it again.

### 1. Duration - ask first
Ask in a plain message, because the choice buttons hold only four options:

> **How long should the video be?**
> 1. 2 minutes
> 2. 4 minutes
> 3. 6 minutes
> 4. 8 minutes
> 5. 10 minutes
> 6. 12 minutes
> 7. Default - the longest length the story can hold (up to about 15 minutes)

**WAIT.**

### 2. Aspect ratio
Ask: **16:9** (YouTube) or **9:16** (Shorts, Reels, TikTok). Use the choice buttons if you have them. **WAIT.**

### 3. Ten story ideas
Look up what is working *now* before you write any idea: run 2-4 web searches (for example "what if" animated story videos, trending YouTube story topics this month), and use a YouTube research connector if one is connected (say so first if a call costs the user credits). Take the *subject or curiosity* that is trending, never another channel's plot, title or characters. If you cannot search, say that the ideas are not checked against current trends.

Give exactly 10, numbered, each as: **Title** - one-sentence hook - *why now* (the trend it rides, in a few words). Ideas must:
- open on a question or an impossible situation that a viewer understands in 3 seconds;
- centre on one ordinary person (usually "you") with a secret, a rule, a power, or a countdown;
- escalate at least three times and end on a twist;
- be playable by the cast and sets below, plus a few props you can draw;
- stay fictional: no real people, brands, nationalities, religions or news tragedies, and nothing unsafe for a young audience.

Mix the ten: funny, mystery, spooky-but-mild, emotional, sci-fi, survival. End with:

> Type a number to choose, or type **next** for 10 more stories.

On **next**, give 10 completely new ideas numbered on (11-20, 21-30...). Keep going as long as they ask. Never repeat one. **WAIT.**

### 4. Voice-over script
Read `references/style.md`, then write the full script at about 150 words per minute:

| Minutes | 2 | 4 | 6 | 8 | 10 | 12 | Default |
|---|---|---|---|---|---|---|---|
| Words | 300 | 600 | 900 | 1200 | 1500 | 1800 | 1800-2250 |

Pure narration only: no scene notes, no speaker names, no headings, since the user reads it aloud or pastes it into a voice tool. Count the words with a command and stay within 7%. Save it as `script.txt` in a new project folder, send the file, and show the script in your message too. Then ask:

> Record or generate the voice-over from this script and upload the audio here (MP3 or WAV, one file). If you want changes to the script, tell me first.

If they change the script, update `script.txt` and send it again. **WAIT for the audio.**

### 5. Analyse the voice
`python3 scripts/analyze_voice.py PROJECT AUDIO_FILE`

It prints when every sentence is spoken and writes `voice.json` (also the lip movement). The audio is never cut, padded or re-timed: **the picture follows the voice**, so the video is exactly as long as the recording, whatever duration was picked. If several files arrive, join them in order first. If it warns about the speaking rate, or the user changed words while recording, compare with them and correct `script.txt`, then run it again. If the audio is clearly another script, say so and stop.

### 6. Storyboard
Read `references/engine.md` (it also lists every sound) and look at `references/catalogue_1.jpg` to `catalogue_4.jpg` (every set, prop, pose and face). Write `PROJECT/story.js`: one entry per shot, each starting at a real time from `voice.json`, with the sound effects it needs (`sfx:`). Then:

`python3 scripts/storyboard.py PROJECT`

Fix every reported problem, then **open every board image and look at it**. Check each frame against the words under it: is this the thing being said? Is anyone cropped, hidden, facing the wrong way, too small, floating? Does a new face or pose appear whenever the emotion changes? Fix, re-run (`--shots 4,9-12` redraws some), look again. Only then send the board images and ask:

> Here is the storyboard. The red text shows the sound effects. Tell me the shot numbers you want changed, or say **approved** and I will render the video.

These are real frames of the film, so what they approve is what they get. Apply changes and show the changed shots again. **WAIT for approval.**

### 7. Render
Tell the user roughly how long: about 5 minutes of rendering for each minute of video on a two-core machine. Then run, in the foreground with the longest timeout you have (10 minutes):

`python3 scripts/render.py PROJECT`

It stops by itself before that limit and prints `PARTIAL`; run the same command again until it prints `DONE`. Finished shots are kept. Do not start it in the background and end your turn: it may be stopped. If you must pause, say which percentage is done and that "continue" resumes it.

Then check the result: extract a contact sheet from `final.mp4` around the cuts and in the longest moves (`ffmpeg -vf fps=2,scale=480:-1,tile=5x6`), and look. If a shot is wrong, fix `story.js` and run again; only changed shots are rendered. Send `final.mp4`.

**Sound effects are part of the film.** The engine lays them under the voice by itself: footsteps in time with the feet, birds, crickets, rain or wind outdoors, and everything you placed with `sfx:` in `story.js`. They dip while someone speaks and never change the voice. Changing only sounds does not redraw the picture, so the user can ask for "door sound earlier" and get it in under a minute. `--no-sfx` renders without them, `--sfx-level 0.7` makes all of them quieter.

Never synthesise a sound. If the story needs one the library does not have, leave it out or ask the user for the file: anything they upload goes into `PROJECT/sfx/`, and its file name becomes its name in `story.js` (the same name as a library sound replaces that sound). For background music, use the user's own track with `--music FILE`; it ducks under the voice.

### 8. Titles and thumbnails
Straight after the video, offer both and deliver them:
- **10 titles**, under 60 characters, strongest first, mixing "What if...", first person, and mystery angles. No all-caps titles, no false promise.
- **3 thumbnails**: add three `thumbs` entries to `story.js` and run `python3 scripts/thumbs.py PROJECT`. One big face with a strong emotion, one object that raises a question, 2-4 words that add to the title instead of repeating it. Look at them at small size (320 px) before sending.

Ask which title and thumbnail they like, and offer a changed version. Also offer a short description with hashtags.

## Rules that keep the look
- Characters, sets and props come from this engine. Do not swap in stock pictures, emoji or another art style. If a story needs something new, draw it with the helpers (see `references/engine.md`, "New things").
- Hold no shot longer than about 4 seconds without a new pose, face, camera move or cut.
- No captions, pills, labels, counters or info cards on screen. A sign, a letter or a screen inside the scene may carry a few words.
- One idea per shot. Show it, do not decorate it.
- The main characters may talk on camera when the narrator quotes them (`talk:true`); otherwise mouths stay closed.

## Setup
Nothing to install in most Claude sessions: Python 3 with Pillow and numpy, ffmpeg, and a Chrome/Chromium found automatically (Playwright drives it). If a script reports a missing piece, install that one package and go on. The engine library (three.js) and the font are included, so no internet is needed for drawing.
Keep each video in its own project folder outside this skill folder.
