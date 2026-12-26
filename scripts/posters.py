"""Take a still from the opening scene for links opened with playback paused."""
from pathlib import Path
import subprocess

for movie in sorted((Path(__file__).resolve().parents[1] / 'public/videos').glob('*.mp4')):
    start = '4.7' if movie.stem == 'password-safety' else '5'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-xerror', '-y', '-ss', start, '-i', movie,
                    '-frames:v', '1', '-q:v', '3', '-update', '1', movie.with_suffix('.jpg')], check=True)
