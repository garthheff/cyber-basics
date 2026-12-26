#!/usr/bin/env python3
"""Encode the fallback WebM streams from narrated masters using FFmpeg."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory

DEST = Path(__file__).resolve().parents[1] / "public" / "videos"


def inspect(path):
    # WebM already stores packet boundaries. Use them directly to avoid a
    # spurious Opus parser warning at EOF on FFmpeg 8.0.
    flags = ["-fflags", "+noparse+nofillin", "-count_packets"] if path.suffix == ".webm" else []
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", *flags, "-show_format", "-show_streams", "-of", "json", path
    ]))


def convert(master):
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*-narrated\.mp4", master.name):
        raise ValueError(f"Expected a <slug>-narrated.mp4 file, got {master}")
    name = master.name.removesuffix("-narrated.mp4") + ".webm"
    source = next(s for s in inspect(master)["streams"] if s["codec_type"] == "video")
    if source["width"] * 16 != source["height"] * 9 or source["avg_frame_rate"] != "30/1":
        raise ValueError(f"Expected 9:16, 30 fps video in {master}")
    print(f"Encoding {name}", flush=True)
    with TemporaryDirectory(dir=DEST.parents[1]) as stage:
        target = Path(stage) / name
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-threads", "2", "-i", master,
            "-map", "0:v:0", "-map", "0:a:0", "-map_metadata", "-1", "-map_chapters", "-1",
            "-filter_threads", "1", "-vf", "scale=540:960:flags=lanczos,setsar=1",
            "-c:v", "libvpx-vp9", "-deadline", "good", "-cpu-used", "4", "-row-mt", "1",
            "-threads", "4", "-tile-columns", "1", "-crf", "33", "-b:v", "0", "-g", "180",
            "-pix_fmt", "yuv420p", "-c:a", "libopus", "-b:a", "64k", "-vbr", "constrained",
            "-ar", "48000", "-ac", "2", "-t", source["duration"], target,
        ], check=True)
        result = inspect(target)
        v, a = result["streams"]
        if not (
            v["codec_name"] == "vp9" and v["avg_frame_rate"] == "30/1"
            and (v["width"], v["height"]) == (540, 960)
            and v["nb_read_packets"] == source["nb_frames"]
            and a["codec_name"] == "opus" and a["channels"] == 2
            and abs(float(result["format"]["duration"]) - float(source["duration"])) < .025
        ):
            raise ValueError(f"Unexpected WebM metadata in {name}")
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-threads", "2",
            "-fflags", "+noparse+nofillin", "-i", target,
            "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-",
        ], check=True)
        target.replace(DEST / name)
        print(f"Verified {name}  {(DEST / name).stat().st_size / 1e6:.2f} MB", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("masters", type=Path, nargs="+", help="Narrated MP4 master or folder")
    parser.add_argument("--jobs", type=int, default=1, help="Number of concurrent encodes")
    args = parser.parse_args()
    DEST.mkdir(parents=True, exist_ok=True)
    sources = []
    for item in args.masters:
        items = sorted(item.glob("*-narrated.mp4")) if item.is_dir() else [item]
        if not items:
            parser.error(f"No narrated MP4s in {item}")
        sources.extend(items)
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        list(pool.map(convert, sources))
