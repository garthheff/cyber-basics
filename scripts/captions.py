"""Convert narrated English SRT exports to WebVTT. Requires ffprobe on PATH."""

import argparse
import re
import subprocess
from decimal import Decimal
from html import escape
from pathlib import Path

VIDEOS = Path(__file__).resolve().parents[1] / 'public' / 'videos'
SUFFIX = '-narrated.en.srt'
STAMP = r'\d{2,}:[0-5]\d:[0-5]\d,\d{3}'


def millis(stamp):
    h, m, s, ms = map(int, re.split('[:,]', stamp))
    return ((h * 60 + m) * 60 + s) * 1000 + ms


def convert(srt, slug):
    movie = srt.with_name(f'{slug}-narrated.mp4')
    duration = Decimal(subprocess.check_output([
        'ffprobe', '-v', 'error', '-show_entries', 'format=duration',
        '-of', 'csv=p=0', movie,
    ], text=True).strip()) * 1000
    cues = ['WEBVTT']
    previous = 0
    blocks = srt.read_text(encoding='utf-8-sig').strip().split('\n\n')
    for i, block in enumerate(blocks, 1):
        lines = block.splitlines()
        if len(lines) < 3 or lines[0] != str(i):
            raise ValueError(f'{srt.name} cue {i} is missing or malformed')
        timing = re.fullmatch(f'({STAMP}) --> ({STAMP})', lines[1])
        if not timing:
            raise ValueError(f'{srt.name} cue {i} has invalid timestamps')
        start, end = map(millis, timing.groups())
        if not previous <= start < end <= duration:
            raise ValueError(f'{srt.name} cue {i} overlaps or falls outside the video')
        if not all(line.strip() and '\0' not in line for line in lines[2:]):
            raise ValueError(f'{srt.name} cue {i} contains an invalid line')
        previous = end
        text = escape('\n'.join(lines[2:]), quote=False)
        cues.append(lines[1].replace(',', '.') + '\n' + text)
    return '\n\n'.join(cues) + '\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('exports', type=Path, help='Shorts output folder with SRT and MP4 pairs')
    parser.add_argument('--check', action='store_true', help='Verify existing files without writing')
    args = parser.parse_args()
    files = sorted(args.exports.glob(f'*{SUFFIX}'))
    if not files:
        parser.error(f'No *{SUFFIX} files found in {args.exports}')
    if not args.check:
        VIDEOS.mkdir(parents=True, exist_ok=True)
    for srt in files:
        slug = srt.name.removesuffix(SUFFIX)
        dest = VIDEOS / f'{slug}.vtt'
        vtt = convert(srt, slug)
        if args.check:
            if not dest.is_file() or dest.read_text(encoding='utf-8') != vtt:
                raise ValueError(f'Missing or outdated captions in {dest}')
        else:
            dest.write_text(vtt, encoding='utf-8')
        print(dest.name, vtt.count(' --> '), 'cues')


if __name__ == '__main__':
    main()
