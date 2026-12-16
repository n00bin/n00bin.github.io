# n00bin.github.io

The root of the n00bin GitHub Pages address: the N00bin Apps site (app list and tester sign-up) and
`.well-known/assetlinks.json`. To open a test, edit `config.js` only: the Google Group link, the feedback and idea form links,
and each app's `status` and `testUrl`. Add `?preview=1` to the address to see the page as it looks with tests open.

`.well-known/assetlinks.json` must stay. It tells
Android that the Wordami app (`com.n00bin.wordami`) belongs to this address, so the app opens
https://n00bin.github.io/gintaras/ full-screen with no browser bar.

The fingerprints in that file are public by design. When Google Play signs the app with its own key, that key's
SHA-256 fingerprint (Play Console > Test and release > App integrity) must be added to the list.

`.nojekyll` is needed, or GitHub Pages skips the `.well-known` folder.

The app itself lives at https://n00bin.github.io/gintaras/.
