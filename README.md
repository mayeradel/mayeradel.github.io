# Mayer Adel, portfolio site

One static page. No framework, no build step, no dependencies outside this folder.

```
index.html
styles.css
script.js
assets/
  fonts/    two typefaces, self hosted (woff2)
  img/      four stills used on the cards and video posters
  favicon.svg
```

## Publish it

**Netlify (fastest, free):** go to https://app.netlify.com/drop and drag this whole folder onto the page. You get a live link in a few seconds, and you can rename the site under Site settings.

**GitHub Pages (free, keeps the source):** create a new repository, upload the contents of this folder to it, then go to Settings > Pages and set Source to "Deploy from a branch", branch `main`, folder `/ (root)`. The site appears at `https://<username>.github.io/<repo>/` within a minute or two.

Both are free, and both serve this folder as it is. No build command, no environment variables.

## To change something

- Text lives in `index.html`. Sections are marked `id="work"`, `id="watch"`, `id="credits"`, `id="contact"`.
- Colours and type are in the `:root` block at the top of `styles.css`.
- Videos: the two YouTube IDs sit in `data-video-id` on the `.video-media` divs in `index.html`. Nothing loads from YouTube until a visitor clicks play.
- Images are in `assets/img/`. Swap a file, keep the same filename, and the page picks it up. Cards expect a landscape crop around 16:9.

## Still to confirm

- Years shown as `20XX`: the Youth Podcast seasons, the worship video productions, the short film Al Warsha, and the voice-over work.
- The Lessa Badri card has no still yet. It uses a typographic panel instead. A frame or the poster goes there once the film is cut.
- No showreel yet. The two embedded videos stand in for one.
