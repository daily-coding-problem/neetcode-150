# Banner source

`kit.js` draws the layout and `neetcode-150.js` says what it shows. The build runs the unit tests first and stops if any fails, then writes `../banner.png` and `../banner.gif`. `../logo.svg` is drawn by hand.

It needs Node.js, [uv](https://docs.astral.sh/uv/), ffmpeg, and Chrome or chrome-headless-shell:

```bash
cd brand/source
npm ci
npx @puppeteer/browsers install chrome-headless-shell@stable
CHROME="/path/printed/above" npm run build
```

`assets/` holds the Daily Coding Problem avatar and the Geist Mono and Libre Franklin fonts, under the SIL Open Font License in `assets/GEIST-LICENSE.txt` and `assets/LibreFranklin-OFL.txt`.
