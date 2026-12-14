# Shreyas & Saloni — wedding invitation

Mobile-first Next.js invitation: a wine-velvet book that opens into the gold-arch hero page, a pull-the-tassel save-the-date with a live countdown, a 3D festivities carousel, the Our Story photo carousel, the reception card, an illustrated map and a closing page.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Add the couple's photos

1. Copy the original photos into `public/story/` using the names listed in `lib/data.ts` (`z (1).jpeg`, `DSC01855.JPG`, …).
2. Install [ffmpeg](https://ffmpeg.org), then run:

```bash
npm run photos
```

This writes 1100px-wide `.webp` versions plus `public/story/manifest.json`. The invite reads that manifest on load, so real photos replace the illustrated stand-ins automatically — `z (10).jpeg` becomes the hero background behind the names.

Until then the site shows generated artwork so nothing is ever broken on a guest's phone.

## Add the music

Replace `public/wedding-song.mp3` with your track. Keep the same filename. It fades in when the book is opened, loops, and has a play/pause button fixed at the bottom right.

## Content

All copy — names, parents, functions, dress codes, address, map link, photo captions — is in `lib/data.ts`. Styles are in `app/globals.css`.
