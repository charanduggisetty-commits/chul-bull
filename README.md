# CHUL BULL — Little Minds, Big Dreams!

A colourful classic storybook woodland learning universe for children aged **5–10**, parents, and teachers.

## Features

- **Storybook Woodland Atmosphere**: Sky-blue header with soft rolling green hills, a smiling sun in **Day Sky** mode, and a smiling moon with twinkling stars in **Night Moon** mode.
- **Original Mascots & Colourful Cards**: Pip the Bear, Hootie the Owl, and Clover the Rabbit guide children across rounded double-bordered cards, large touch-friendly buttons, gentle animations (`Calm Motion` toggle), and soft chimes (`Sound On/Muted`).
- **Story Time Area (`/storytime`)**: Original woodland rhymes and short stories read in a warm female voice with **line-by-line highlighting**. Drop pre-recorded studio `.mp3`/`.wav` files into `static/audio/storytime/<slug>.mp3` and the player uses them automatically; otherwise it falls back smoothly to a warm female Web Speech voice.
- **Age-Based Learning Paths**: Little Explorers (`5–6`), Curious Learners (`7–8`), and Young Champions (`9–10`) across Story World, GK Corner, Maths Fun, Science Lab, Nature Walk, and Brain Games.
- **Protected Parent & Teacher Desk (`/admin`)**: Server-side session authentication, CSRF tokens, strict input validation, SQLite-backed login rate limiting (`5` attempts / 15 min), and secure HTTP headers (`CSP`, `X-Frame-Options`, `nosniff`, `Permissions-Policy`).
- **Accessibility & Child Safety**: Large Text toggle, Calm Motion (`prefers-reduced-motion` aware), multilingual UI (`en`, `te`, `hi`, `ta`, `kn`), zero ads, zero external trackers, and no unnecessary personal data collection.

## Environment Variables (Required for Production)

See [`.env.example`](.env.example). On Vercel (`https://chul-bull.vercel.app/`), set:
- `CHULBULL_SECRET_KEY`: Long random string for signing Flask session cookies.
- `CHULBULL_ADMIN_PASSWORD` (or `CHULBULL_ADMIN_PASSWORD_HASH`): Parent/teacher passcode for `/admin`. (In production `VERCEL=1`, admin login stays disabled until this is configured. Locally without env vars, dev mode defaults to `chulbull-parent`.)

## Run Locally

```bash
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

## Run Automated Tests

```bash
python -m unittest discover -s tests -v
```
