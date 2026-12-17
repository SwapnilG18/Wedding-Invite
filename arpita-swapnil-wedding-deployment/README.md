# Arpita & Swapnil Wedding Invitation

Mobile-first static wedding invitation site with envelope-opening interaction, countdown, ceremony cards, venue directions, WhatsApp RSVP, floating music control, and romantic instrumental playback.

## Add music
Place a licensed/royalty-free Bollywood-style romantic instrumental MP3 at:
`public/music/wedding-instrumental.mp3`

The site starts music after the guest taps **Open Your Invitation**. The music button pauses/resumes it. Audio is intentionally not included because no licensed track was provided.

## Local setup
Requires Node.js 18+.

```bash
npm run build
npm run preview
```

Open `http://localhost:4173`.

## Deploy to Vercel
1. Extract this ZIP.
2. Upload the folder to a GitHub repository, or import the repository into Vercel.
3. Framework preset: **Other**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

If you add the MP3 after deployment, commit and push it, then redeploy.

## Update before sharing
- Confirm the WhatsApp RSVP number in `index.html`.
- Confirm venue names/addresses and event schedule.
- Add the licensed MP3 as described above.
