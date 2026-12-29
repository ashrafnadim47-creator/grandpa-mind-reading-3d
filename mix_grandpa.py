# mix_grandpa.py — Pure untouched 435.069s ElevenLabs Hindi VO + crisp real SFX (ZERO synth music!) -> 2-pass -14 LUFS
import json, os, subprocess
import numpy as np
import soundfile as sf

BASE = r"C:\Users\WINDOWS\.gemini\antigravity\scratch\grandpa-mind-reading"
MEGA_SFX = r"C:\Users\WINDOWS\.gemini\antigravity\scratch\toi-3d-master\sfx"
FALLBACK_SFX = r"C:\Users\WINDOWS\.gemini\config\skills\toi-style\assets\sfx"
VOICE_SRC = os.path.join(BASE, "project", "voice.wav")
PIC_IN = os.path.join(BASE, "out", "grandpa_3d_picture.mp4")
MIX_RAW = os.path.join(BASE, "out", "mix_raw.wav")
MIX_NORM = os.path.join(BASE, "out", "mix_norm.wav")
FINAL_OUT = os.path.join(BASE, "out", "grandpa_mind_reading_final.mp4")

SR = 48000
DUR = 435.069
N = int(round(DUR * SR))


def load_audio(path):
    tmp = os.path.join(BASE, "out", "_tmp_sfx.wav")
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", path, "-ac", "2", "-ar", str(SR), "-c:a", "pcm_f32le", tmp
    ], check=True)
    data, _ = sf.read(tmp, dtype="float32", always_2d=True)
    os.remove(tmp)
    return data


def add_sfx(buf, filename, t_sec, gain_db=-12.0, max_dur=None):
    p = os.path.join(MEGA_SFX, filename)
    if not os.path.exists(p):
        p = os.path.join(FALLBACK_SFX, filename)
    if not os.path.exists(p):
        return
    data = load_audio(p)
    if max_dur is not None:
        m = int(round(max_dur * SR))
        if len(data) > m:
            data = data[:m]
            fade = min(int(0.22 * SR), len(data) // 3)
            if fade > 0:
                data[-fade:] *= np.linspace(1.0, 0.0, fade, dtype=np.float32)[:, None]
    data *= 10.0 ** (gain_db / 20.0)
    i0 = int(round(t_sec * SR))
    if 0 <= i0 < N:
        i1 = min(N, i0 + len(data))
        buf[i0:i1] += data[: i1 - i0]


def main():
    os.makedirs(os.path.join(BASE, "out"), exist_ok=True)
    print("Loading untouched 435.069s ElevenLabs Hindi VO (ZERO synth music)...")
    v_full = load_audio(VOICE_SRC)
    voice = np.zeros((N, 2), dtype=np.float32)
    voice[: min(N, len(v_full))] = v_full[: min(N, len(v_full))]

    sfx = np.zeros((N, 2), dtype=np.float32)
    cues = [
        # Act 1 (0 - 55s): living room chocolate game
        ("whoosh-medium-soft.ogg", 0.2, -16.0, None),
        ("clock_tick-3.ogg", 19.1, -18.0, 2.5),
        ("gasp-1.ogg", 27.9, -18.0, None),
        ("paper-2.ogg", 50.4, -15.0, None),
        # Act 2 (55 - 116s): cards & mom & school corridor
        ("paper-2.ogg", 55.2, -15.0, None),
        ("footstep_concrete_000.ogg", 91.8, -17.0, None),
        ("footstep_concrete_001.ogg", 92.4, -17.0, None),
        ("footstep_concrete_002.ogg", 93.0, -17.0, None),
        ("footstep_concrete_003.ogg", 96.8, -17.0, None),
        ("crowd-1.ogg", 96.6, -26.0, 8.0),
        ("click-mouse-medium.ogg", 101.8, -12.0, None),
        ("impactWood_heavy_000.ogg", 106.7, -12.0, None),
        # Act 3 (116 - 162s): classroom & alok 0.15s tell
        ("heartbeat-1.ogg", 131.3, -13.0, 2.2),
        ("clock_tick-3.ogg", 131.5, -16.0, 2.0),
        ("whoosh-medium-soft.ogg", 141.1, -15.0, None),
        ("click-mouse-medium.ogg", 157.2, -13.0, None),
        # Act 4 (162 - 232s): bedroom night Paul Ekman research
        ("click-mouse-medium.ogg", 162.4, -14.0, None),
        ("electric-1.ogg", 167.7, -18.0, 1.5),
        ("electric-1.ogg", 178.6, -18.0, 1.5),
        ("heartbeat-1.ogg", 189.8, -15.0, 2.0),
        ("crowd-1.ogg", 217.8, -26.0, 6.0),
        # Act 5 (232 - 275s): exam & best friend & trophy break
        ("heartbeat-1.ogg", 237.7, -14.0, 2.2),
        ("traffic-3.ogg", 243.5, -24.0, 9.0),
        ("031-glass-break.ogg", 270.3, -8.5, 2.0),
        ("boom-hit-medium.ogg", 270.3, -10.0, None),
        # Act 6 (275 - 350s): principal office climax
        ("impactWood_heavy_000.ogg", 296.6, -9.0, None),
        ("clock_tick-3.ogg", 306.0, -14.0, 3.0),
        ("heartbeat-2.ogg", 316.5, -14.0, 4.0),
        ("heartbeat-1.ogg", 321.7, -11.5, 2.8),
        ("boom-hit-medium.ogg", 344.2, -12.0, None),
        # Act 7 (350 - 385s): grandpa secret envelope + Hindi handwritten note
        ("paper-2.ogg", 350.3, -12.0, None),
        ("paper-2.ogg", 356.2, -13.0, None),
        ("gasp-1.ogg", 356.8, -19.0, None),
        # Act 8 (385 - 435s): bookend tea finale (richer real foley, ZERO synth music!)
        ("bell-3.ogg", 385.4, -22.0, 2.5),
        ("sip.ogg", 389.0, -17.0, 1.8),
        ("paper-2.ogg", 392.4, -18.0, None),
        ("clock_tick-3.ogg", 396.0, -21.0, 2.5),
        ("laugh-man.ogg", 399.5, -20.0, 2.0),
        ("whoosh-medium-soft.ogg", 413.2, -16.0, None),
        ("whoosh-medium-soft.ogg", 422.2, -17.0, None),
    ]
    print(f"Mixing {len(cues)} crisp real SFX cues...")
    for fn, ts, db, md in cues:
        add_sfx(sfx, fn, ts, db, md)

    mix = voice + sfx
    peak = np.max(np.abs(mix))
    if peak > 0.98:
        mix *= 0.98 / peak
    sf.write(MIX_RAW, mix, SR, subtype="PCM_24")

    p1 = subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-i", MIX_RAW,
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
        "-f", "null", "-"
    ], capture_output=True, text=True, check=True)
    st = json.loads(p1.stderr[p1.stderr.rfind("{"):p1.stderr.rfind("}") + 1])
    ln = (
        f"loudnorm=I=-14:TP=-1.5:LRA=11:"
        f"measured_I={st['input_i']}:measured_TP={st['input_tp']}:"
        f"measured_LRA={st['input_lra']}:measured_thresh={st['input_thresh']}:"
        f"offset={st['target_offset']}:linear=true"
    )
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", MIX_RAW, "-af", ln, "-ar", str(SR), "-ac", "2",
        "-c:a", "pcm_s24le", MIX_NORM
    ], check=True)

    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", PIC_IN, "-i", MIX_NORM,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", str(SR),
        "-shortest", "-movflags", "+faststart", FINAL_OUT
    ], check=True)
    print(f"FINAL GRANDPA MOVIE READY: {FINAL_OUT}")


if __name__ == "__main__":
    main()
