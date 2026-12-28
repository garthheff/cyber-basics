# Cyber Basics

[Watch Cyber Basics](https://garthheff.github.io/cyber-basics/) for short, narrated stories that explain why everyday online safety advice matters and how to put it into practice.

The original lessons follow Sam and Margaret, fictional characters who encounter everyday online safety problems. The separately numbered [Real Stories](https://garthheff.github.io/cyber-basics/#real-stories) series retells Australian incidents reported by the ABC, Scamwatch, police and consumer protection agencies. Each story links to its original source on the card and in the player. Both series follow release order and offer general guidance.

Lessons 22–24 follow Margaret as she [chooses what an app can see](https://garthheff.github.io/cyber-basics/?watch=app-permissions), [checks an app before installing it](https://garthheff.github.io/cyber-basics/?watch=safe-apps) and [finds a phone left at a café](https://garthheff.github.io/cyber-basics/?watch=device-safety). These three lessons have built-in Australian narration.

[Kids & teens](https://garthheff.github.io/cyber-basics/#kids-teens) covers free Robux scams, unsafe requests in games and helping a friend in a group chat. These three videos have built-in Australian narration.

[Learn more and get more involved](https://garthheff.github.io/cyber-basics/#learn-more) introduces Darknet Diaries, Scammer Payback, John Hammond and Be Connected. Choose a podcast, watch a video or find a free online presentation for older Australians. Find the providers under **Podcasts, talks and more videos**.

The [Australian shows](https://garthheff.github.io/cyber-basics/#australian-creators) episode introduces Girls Talk Cyber, Anatomy of a Scam and Troy Hunt’s Weekly Update. Each Learn more episode has its own links in the library and a shortcut in the player.

Browse **Lessons**, **Real Stories**, **Kids & teens** and **Learn more**. Use the arrows or swipe to move through a shelf. **See all** expands the whole shelf in place, including its watched videos.

Choose **One at a time** for a shorter view. Start with one video, finish it or choose **Mark watched** to unlock the next one, and replay any finished videos. Existing watched ticks count. Select **Show full library** to browse everything again. The browser remembers the viewing mode. Help and trusted sources remain available in both views.

Each video opens centred with the details panel hidden. Move the pointer to the bottom of the video, tap the video, or use Tab to reveal the player menu. Adjust **Speed**, turn on **Captions**, or use **Copy link** or **Share** to send a link to this episode. **Aussie narration** switches to the Australian recording at the same point in the story. Turn it off to hear the original, which is the default. The alternate version may take a moment to load. Choose **Show details** for chapters, the transcript and a link to share the episode. The homepage links to Scamwatch, the Australian Cyber Security Centre and Have I Been Pwned for further help.

The **Safety checklist** above the [video library](https://garthheff.github.io/cyber-basics/#videos) lists the episode numbers for each question. Tick a topic you already know to hide its videos. Untick it to restore those episodes in their original order. The player follows the remaining list. Answers stay on the current page and clear on reload.

The site serves its own videos, artwork and font. It has no accounts, forms, analytics or third-party players. Browsing the home page loads no video files. A shared episode link opens paused. Closing the player or hiding the tab stops playback.

Videos get a small green tick when playback reaches the end. You can also select **Mark watched** between **Captions** and **Speed** at any time. Select **Watched** to undo the tick. Each shelf keeps watched videos in a separate section at the bottom. The browser remembers them on later visits. Marking a video leaves the safety checklist unchanged.

The homepage features the first unwatched episode in release order, skipping topics you’ve ticked on the checklist. Untick a topic to bring its videos back into **Watch next**.

Speed, captions and narration carry over between episodes. The browser saves these settings, watched ticks and viewing mode locally for later visits. If storage is blocked, they last until you reload or leave the page. Choose **Clear my saved progress** in the footer or on the [Privacy page](https://garthheff.github.io/cyber-basics/?info#privacy) to remove just these settings and reset the current checklist and viewing path. The confirmation explains what will change. This leaves browsing history and other sites' data alone.

## Using the videos

Cyber Basics videos are free to show, download and share for non-commercial educational purposes. Commercial use is not permitted. This permission covers material we own. See the [terms of use and educational downloads](https://garthheff.github.io/cyber-basics/?info#terms) to select a video, choose the original or Aussie narration and download the matching English captions.

The [About us page](https://garthheff.github.io/cyber-basics/?info#about) explains how we use AI-generated narration and adapt published reports. GitHub issues are public. Use them only for non-sensitive corrections and leave out personal information.

The [password manager guides](https://garthheff.github.io/cyber-basics/#password-managers) link to the official product and setup pages for Apple Passwords, Google Password Manager, Bitwarden and 1Password. They’re also available under **Show details** in episodes 1 and 4.

The [MFA app guides](https://garthheff.github.io/cyber-basics/#mfa-apps) link to the official iPhone and Android downloads and setup instructions for Google Authenticator and Microsoft Authenticator. Find them under **Show details** in episode 2.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

For a production build, run `npm run build`. The resulting `dist/` folder can be served at the domain root or under a repository name. Alternatively, use `docker compose up -d --build lessons` to build the site and serve it at [localhost](http://127.0.0.1:8081/).

## Add or update a video

Mei, Lachie and Bonnie are the approved Australian narrators for Cyber Basics and Real Stories. They can take turns within a video at natural scene changes. Keep each passage in one voice. For a correction, rerecord the complete sentence or passage with that narrator and keep names intact. The local audition clips and Sound voice references are in `Sound Auditions/Australian Narrators/`.

Use a short slug with lowercase letters, digits and hyphens. Keep the full-resolution master and the raw narration outside this repository. The following commands expect a narrated MP4 and its matching English SRT in the same source folder. They require Python 3, FFmpeg and ffprobe.

```sh
python3 scripts/encode-videos.py /path/to/example-narrated.mp4
python3 scripts/webm.py /path/to/example-narrated.mp4
python3 scripts/captions.py /path/to/exports
python3 scripts/posters.py
```

The library uses files named `example.mp4`, `example.webm`, `example.vtt` and `example.jpg` in `public/videos/`. MP4 is the preferred format and WebM supports browsers without H.264. Each viewer loads one version. The poster is a still from the opening scene.

Append new videos to the end of their series so earlier numbers stay the same. Add the chapter titles and start times in seconds to `src/chapters.json`. Add the description, duration, topic, search terms and recommendation to `src/videos.ts` and the illustration to `src/Covers.tsx`. Each Real Story also requires a publisher, original report URL and short source note. Distinguish the incident date from the report date. Link the new video to a relevant question in `src/SafetyChecklist.tsx`. The player uses the same WebVTT cues for captions and the transcript. Check the start and end of each spoken section before publishing.

### Australian soundtracks

After encoding both original files, run `python3 scripts/aussie.py example --review /path/to/review` with Python 3.12+, FFmpeg and ffprobe. Supply the final stereo mix at `mixes/example.wav` in the review directory. If the words or timing differ, supply `videos/example.vtt` there too and include the slug in `ownCaptions` in `src/narration.ts`. The default review directory is `outputs/narration-review`. Use `--all` to rebuild every alternate soundtrack. For videos released with Australian narration only, add the slug to `src/builtInAussie.json` instead. The player, downloads and build script will use the existing audio.

The small files in `public/aussie/` contain the alternate audio, container information and offsets into the original picture. Rebuild them whenever you change either original video file. The script checks picture bytes, timestamps and decoded audio before saving. The browser prepares one native video on demand, so volume, speed and seeking stay together. If the alternate file is unavailable, the player falls back to the original.

## Test and publish

```sh
npx playwright install --with-deps chromium --only-shell
npm run test:pages
```

Or run `docker compose run --rm --build browser-tests npm run test:pages`. To also test the MP4 path with locally installed Google Chrome, use `TEST_CHROME=1 npm run test:pages`.

The Pages tests serve a production build at `/cyber-basics/`. They check playback, captions, chapter links, transcripts, shelf navigation, watched sections, checklist filters, shared links and small screens. Pushing to the default branch starts the GitHub Pages workflow. It deploys the tested build only when these checks pass.

Use links such as [Margaret's computer warning](https://garthheff.github.io/cyber-basics/?watch=help) to share one episode. The previous password, browser and phishing bookmarks open the matching videos. The old email bookmark opens the phishing episode, which includes an email example.
