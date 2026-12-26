#!/usr/bin/env python3
"""Prepare web copies of finished narrated episodes with FFmpeg and ffprobe."""

import argparse
import json
import re
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

OUTPUT = Path(__file__).resolve().parents[1] / "public" / "videos"


def inspect(path):
    data = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-of", "json", path,
    ])
    streams = json.loads(data)["streams"]
    return {s["codec_type"]: s for s in streams}


def encode(master):
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*-narrated\.mp4", master.name):
        raise SystemExit(f"Expected a file named <slug>-narrated.mp4, got {master}")
    original = inspect(master)
    source = original["video"]
    if source["width"] * 16 != source["height"] * 9 or source["avg_frame_rate"] != "30/1":
        raise SystemExit(f"Expected a vertical 9:16, 30 fps master, got {master}")
    name = master.name.removesuffix("-narrated.mp4") + ".mp4"
    print(f"Encoding {name}", flush=True)
    with TemporaryDirectory(dir=OUTPUT) as stage:
        target = Path(stage) / name
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-threads", "2", "-i", master,
            "-map", "0:v:0", "-map", "0:a:0", "-map_metadata", "-1", "-map_chapters", "-1",
            "-filter_threads", "1", "-vf", "scale=720:1280:flags=lanczos,setsar=1",
            "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", "25",
            "-g", "150", "-pix_fmt", "yuv420p", "-profile:v", "high", "-level:v", "3.1",
            "-refs", "5", "-threads", "6", "-c:a", "aac", "-b:a", "96k", "-ar", "48000",
            "-ac", "2", "-t", source["duration"], "-movflags", "+faststart", target,
        ], check=True)
        result = inspect(target)
        picture, sound = result["video"], result["audio"]
        if not (
            picture["codec_name"] == "h264" and picture["pix_fmt"] == "yuv420p"
            and (picture["width"], picture["height"]) == (720, 1280)
            and picture["avg_frame_rate"] == "30/1" and picture["nb_frames"] == source["nb_frames"]
            and sound["codec_name"] == "aac" and sound["channels"] == 2
            and all(abs(float(result[k]["duration"]) - float(source["duration"])) < .001
                    for k in ("video", "audio"))
        ):
            raise SystemExit(f"Failed media or timing checks for {name}")
        with target.open("rb") as video:
            first_box = int.from_bytes(video.read(4), "big")
            video.seek(first_box + 4)
            if video.read(4) != b"moov":
                raise SystemExit(f"Missing fast-start header in {name}")
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-threads", "3",
            "-i", target, "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-",
        ], check=True)
        print(f"Verified {name}  {float(picture['duration']):g}s  "
              f"{target.stat().st_size / 1e6:.2f} MB", flush=True)
        target.replace(OUTPUT / name)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("masters", type=Path, nargs="+", metavar="MASTER",
                        help="A finished <slug>-narrated.mp4 file or a folder of masters")
    sources = parser.parse_args().masters
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for source in sources:
        files = sorted(source.glob("*-narrated.mp4")) if source.is_dir() else [source]
        if not files:
            parser.error(f"No narrated MP4s found in {source}")
        for video in files:
            encode(video)
