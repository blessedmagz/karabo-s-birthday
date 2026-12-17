# Birthday website

Plain HTML / CSS / JavaScript. No build step. Fonts are bundled in `fonts/`.

## Edit your content
Everything personal is in **content.js** (name, nickname, game questions, reasons, captions, letter, wishes, email settings).
Put your files in **photos/** (see photos/README.txt): video-1.mp4, photo-2.jpg, video-3.mp4, photo-4.jpg, video-5.mp4, photo-6.jpg.
Optional music: put an mp3 in the folder and set `music:"yourfile.mp3"` in content.js.

## Publish on GitHub Pages
1. Create a new repository (e.g. `birthday`) and upload ALL files and folders from this project, keeping `index.html` at the top level.
2. Repository -> Settings -> Pages -> Source: "Deploy from a branch" -> Branch: `main` / folder `/ (root)` -> Save.
3. After about a minute your site is at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Email of her answers
Her game answers and wishes are sent through FormSubmit.co to the address in `notify.email` (content.js).
First time only: after the site is online, open it, go through to "One more surprise", then check that inbox (and spam) for a FormSubmit message and click "Activate". Answers sent before activation may not arrive.
It does not send when the page is opened as a local file; it must be on the web.
