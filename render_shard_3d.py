# render_shard_3d.py — Renders shot indices [startIdx, endIdx) of grandpa-mind-reading via Hyrexverse Playwright WebGL
import base64, json, os, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "studio", "scripts"))
from common import studio

proj = os.path.join(os.path.dirname(os.path.abspath(__file__)), "project")
start_idx = int(sys.argv[1])
end_idx = int(sys.argv[2])
out_dir = sys.argv[3]
os.makedirs(out_dir, exist_ok=True)

with studio(proj) as g:
    g.wait_for_timeout(1800)  # ensure /project/img/*.jpg macro inserts are 100% decoded before frame 0
    m = g.evaluate("meta()")
    fps = m["fps"]
    shots = m["shots"]
    end_idx = min(end_idx, len(shots))
    print(f"Rendering shots {start_idx}..{end_idx-1} of {len(shots)} @ {fps}fps")
    for i in range(start_idx, end_idx):
        s, e = shots[i][0], shots[i][1]
        f0, f1 = round(s * fps), round(e * fps)
        fn = os.path.join(out_dir, f"shot_{i:04d}.mp4")
        tmp = fn + ".part.mp4"
        en = subprocess.Popen([
            "ffmpeg", "-v", "error", "-y",
            "-f", "image2pipe", "-framerate", str(fps), "-c:v", "mjpeg", "-i", "-",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
            "-pix_fmt", "yuv420p", "-r", str(fps), "-video_track_timescale", "12800", tmp
        ], stdin=subprocess.PIPE)
        for f in range(f0, f1):
            b64 = g.evaluate(f"frame({f / fps})").split(",")[1]
            en.stdin.write(base64.b64decode(b64))
        en.stdin.close()
        if en.wait() != 0:
            raise RuntimeError(f"ffmpeg failed on shot {i}")
        os.replace(tmp, fn)
        print(f"  DONE shot {i:04d} ({f1 - f0} frames) -> {fn}", flush=True)
