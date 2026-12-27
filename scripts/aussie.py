#!/usr/bin/env python3
"""Package alternate narration for one or more public episodes with FFmpeg.

Requires Python 3.12+, ffmpeg and ffprobe. Run
python3 scripts/aussie.py password-safety mfa, or pass --all.
The review folder holds finished stereo mixes/<slug>.wav and optional
videos/<slug>.vtt files. No private videos or working files are copied.

CBA1 stores a little-endian uint32 header (magic, original byte count,
remuxed byte count, frame count), then one (source, target, size) triple
per encoded video packet. The remaining bytes fill the gaps between those
packets in the target file, in order. The browser therefore reuses the
original picture and gets a single native media timeline with the new mix.
"""

import argparse
from array import array
from concurrent.futures import ThreadPoolExecutor
import json
import math
from pathlib import Path
import re
import shutil
from struct import Struct
import subprocess
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "public/videos"
OUTPUT = ROOT / "public/aussie"
HEADER = Struct("<4I")
PACKET = Struct("<3I")
MAGIC = 0x31414243
FFMPEG = ["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-threads", "1"]
RATE = 8000


def input_flags(path):
    # The container already defines packet boundaries. Avoid a false Opus
    # parser warning on the last packet with FFmpeg 8.
    return ["-fflags", "+noparse+nofillin"] if path.suffix == ".webm" else []


def remux(original, mix, target):
    audio = (["-c:a", "aac", "-b:a", "112k", "-movflags", "+faststart"]
             if original.suffix == ".mp4" else
             ["-c:a", "libopus", "-b:a", "80k", "-vbr", "constrained"])
    # Keep the frame timestamps even when the source has a negative Opus pre-roll.
    subprocess.run([
        *FFMPEG, "-copyts", *input_flags(original), "-i", original, "-i", mix,
        "-map", "0:v:0", "-map", "1:a:0", "-map_metadata", "-1", "-map_chapters", "-1",
        "-c:v", "copy", *audio, "-ar", "48000", "-ac", "2", "-bitexact", target,
    ], check=True)


def video_packets(path, data, duration):
    meta = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", *input_flags(path), "-select_streams", "v:0",
        "-show_packets", "-show_entries", "packet=pts_time,pos,size:format=duration",
        "-of", "json", path,
    ]))
    if abs(float(meta["format"]["duration"]) - duration) > .025:
        raise ValueError(f"Picture and narration lengths differ for {path}")
    if len(meta["packets"]) != round(duration * 30):
        raise ValueError(f"Unexpected frame count in {path}")
    end = 0
    for packet in meta["packets"]:
        pos, size = int(packet["pos"]), int(packet["size"])
        if path.suffix == ".webm":
            # Matroska reports the start of a block. Our WebM files use video
            # track 1, a two-byte timecode, then flags with no frame lacing.
            if data[pos] != 0x81 or data[pos + 3] & 0x06:
                raise ValueError(f"Unexpected WebM block in {path} at {pos}")
            pos += 4
        if pos < end or size <= 0 or pos + size > len(data):
            raise ValueError(f"Invalid video packet in {path} at {pos}")
        end = pos + size
        yield pos, size, packet["pts_time"]


def pack(original, target, duration):
    before, after = original.read_bytes(), target.read_bytes()
    sources = video_packets(original, before, duration)
    destinations = video_packets(target, after, duration)
    table, gaps = bytearray(), bytearray()
    end = 0
    for (src, size, pts), (dst, length, timestamp) in zip(sources, destinations, strict=True):
        if (size, pts) != (length, timestamp) or before[src:src+size] != after[dst:dst+size]:
            raise ValueError(f"Encoded video or timing changed in {target} at {pts}s")
        table.extend(PACKET.pack(src, dst, size))
        gaps.extend(after[end:dst])
        end = dst + size
    gaps.extend(after[end:])
    count = len(table) // PACKET.size
    patch = HEADER.pack(MAGIC, len(before), len(after), count) + table + gaps

    # Round-trip the serialized patch once before making it public.
    cursor = HEADER.size + count * PACKET.size
    result = bytearray()
    for src, dst, size in PACKET.iter_unpack(patch[HEADER.size:cursor]):
        stop = cursor + dst - len(result)
        result.extend(patch[cursor:stop])
        result.extend(before[src:src+size])
        cursor = stop
    result.extend(patch[cursor:])
    if result != after:
        raise ValueError(f"Reconstruction failed for {target}")
    return patch


def samples(path):
    pcm = subprocess.check_output([
        *FFMPEG, *input_flags(path), "-i", path, "-map", "0:a:0", "-ac", "1",
        "-ar", str(RATE), "-f", "s16le", "-",
    ])
    return array("h", pcm)


def sound_check(reference, target):
    decoded = samples(target)
    if abs(len(decoded) - len(reference)) > RATE * .025:
        raise ValueError(f"Incorrect decoded duration for {target}")
    # Compare at the same sample positions throughout to catch drift, missing
    # sections or accidental reuse of the original voice. AAC may pad its tail.
    worst = 1.0
    for start in range(0, min(len(reference), len(decoded)), 5 * RATE):
        end = min(start + 5 * RATE, len(reference), len(decoded))
        a, b = reference[start:end], decoded[start:end]
        power = math.sumprod(a, a)
        if power == 0:
            continue
        match = math.sumprod(a, b) / math.sqrt(power * max(1, math.sumprod(b, b)))
        if match < .95:
            raise ValueError(f"Audio mismatch at {start / RATE:g}s in {target} ({match:.3f})")
        worst = min(worst, match)
    return worst


def build(slug, review):
    mix = review / "mixes" / f"{slug}.wav"
    captions = review / "videos" / f"{slug}.vtt"
    reference = samples(mix)
    duration = len(reference) / RATE
    if not any(reference):
        raise ValueError(f"Empty soundtrack for {slug}")
    with TemporaryDirectory(dir=ROOT) as directory:
        stage = Path(directory)
        total, match = 0, 1
        for ext in ("mp4", "webm"):
            original = ORIGINALS / f"{slug}.{ext}"
            target = stage / original.name
            remux(original, mix, target)
            patch = pack(original, target, duration)
            match = min(match, sound_check(reference, target))
            (stage / f"{original.name}.bin").write_bytes(patch)
            total += len(patch)
        if captions.exists():
            shutil.copyfile(captions, stage / captions.name)
            (stage / captions.name).replace(OUTPUT / captions.name)
        for file in stage.glob("*.bin"):
            file.replace(OUTPUT / file.name)
    print(f"Verified {slug}: {duration:g}s, {total:,} bytes, minimum sound match {match:.4f}",
          flush=True)
    return total


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slugs", nargs="*", help="Public episode slugs")
    parser.add_argument("--all", action="store_true", help="Build all published alternate soundtracks")
    parser.add_argument("--review", type=Path, default=ROOT / "outputs/narration-review")
    parser.add_argument("--jobs", type=int, default=4)
    args = parser.parse_args()
    if args.all == bool(args.slugs) or args.jobs < 1:
        parser.error("Choose --all or episode slugs, and use a positive job count")
    published = json.loads((ROOT / "src/chapters.json").read_text())
    built_in = set(json.loads((ROOT / "src/builtInAussie.json").read_text()))
    slugs = [s for s in published if s not in built_in] if args.all else list(dict.fromkeys(args.slugs))
    for slug in slugs:
        if slug in built_in:
            parser.error(f"Australian narration is already in the video: {slug}")
        if slug not in published or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
            parser.error(f"Unknown public episode: {slug}")
        for ext in ("mp4", "webm", "vtt"):
            if not (ORIGINALS / f"{slug}.{ext}").is_file():
                parser.error(f"Missing public file: {slug}.{ext}")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        size = sum(pool.map(lambda slug: build(slug, args.review), slugs))
    print(f"Verified {len(slugs)} episode pairs. Total patch size {size:,} bytes.")
