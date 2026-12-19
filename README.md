# Birthday website for my love

Plain HTML / CSS / JavaScript, no build step. Live at https://blessedmagz.github.io/karabo-s-birthday/

## What to upload when you update the site
Only upload the files that changed. **Never re-upload content.js from a download** - it holds YOUR edits.
This update changed: `index.html` (replace), `sw.js` (new), `media-optimizer.html` (new, optional).

GitHub: open the repo -> Add file -> Upload files -> drop the files -> Commit changes. Wait about a minute, then open the link in a private tab.

## Your content
Everything personal is in content.js. Photos and videos go in the photos folder: video-1.mp4, photo-2.jpg, video-3.mp4, photo-4.jpg, video-5.mp4, photo-6.jpg.

## Making it load fast on mobile data (without losing quality)
- **Photos:** open `media-optimizer.html` in Chrome on your PC (double-click it), drop your photos in, download the results, rename them to the names above. A 6 MB photo becomes ~300-600 KB and looks identical on a phone.
- **Videos (5-10 seconds, square works best):** use HandBrake (free): Preset "Fast 720p30", tick "Web optimized", set RF 22, trim to 5-10 s. Or with ffmpeg:
  `ffmpeg -i in.mov -t 8 -vf "scale=720:720:force_original_aspect_ratio=increase,crop=720:720" -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k video-1.mp4`
  Aim for under 3 MB per video. GitHub's web upload limit is 25 MB per file.
- The site already loads photos and videos only when she gets near them, shows a loading screen instantly, caches itself after the first visit, and works again offline.

## Music
By default the site plays a gentle original lullaby (made inside the page, nothing to download) and a music-box "Happy Birthday" when she blows out the candles. A small button at the top-right lets her turn it off; it remembers her choice.
Use YOUR song instead: put an mp3 in a folder called `music` (128 kbps, under ~4 MB) and in content.js set
`music:{src:"music/our-song.mp3",volume:.6}`.
Other options: `music:{enabled:false}` turns music off; `hint:"..."` changes the cover line; `chime:false` removes the candle chime.
(Only use music you have the rights to share.)

## Her answers by email
Her game answers and wishes are sent via FormSubmit.co to the address in `notify.email`. First time only: open the live site, go through to "One more surprise", then click the activation link FormSubmit emails you (check spam).
