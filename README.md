# CHUL BULL — Little Minds, Big Dreams!

A classic storybook-inspired interactive learning universe for children aged **5–10**, parents, and teachers.

## Features

- **Classic Storybook Visual Identity**: Warm cream (`#F8F1E5`), sage green (`#A9B99A`), antique gold (`#B47B42`), dusty rose (`#D99A91`), soft sky blue (`#8CAFC0`), warm brown (`#765D4D`), and white (`#FFFFFF`), with double-bordered cards, botanical dividers, hand-crafted SVG mascot illustrations (**Pip the Bear**, **Hootie the Owl**, **Clover the Rabbit**), and readable typography (`Fredoka`, `Nunito`, `Baloo 2`, `Merriweather`).
- **Age-Based Learning Paths**:
  - **Little Explorers (Ages 5–6)**
  - **Curious Learners (Ages 7–8)**
  - **Young Champions (Ages 9–10)**
- **Interactive Storybook Reader**: Book-cover cards, two-page illustrated spread, Web Speech read-aloud narration, keyboard Left/Right page turning, moral lesson cards, and comprehension quizzes.
- **Learning Realms**: General Knowledge Corner, Maths Fun Meadow (with interactive Acorn Counting Table), Science Discovery Lab, Nature Exploration Walk, and Woodland Brain Games (Memory Pairs).
- **My Adventure Scrapbook & Parent/Teacher Desk**: Golden stars jar, achievement badges, journal log, and SQLite-backed library manager to add/remove custom stories and questions.
- **Accessibility & Child Safety**: Large text toggle, calm motion toggle (`prefers-reduced-motion` aware), mute/unmute gentle sound effects, multilingual UI selector (`en` English, `te` Telugu, `hi` Hindi, `ta` Tamil, `kn` Kannada), zero ads, and no personal data collection.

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

## Deploy to GitHub & Vercel

1. Push this repository to GitHub (`git init`, `git add .`, `git commit -m "CHUL BULL classic storybook release"`, `git push`).
2. Import the GitHub repository in **Vercel**.
3. Vercel automatically uses [`vercel.json`](vercel.json) and [`api/index.py`](api/index.py) with [`requirements.txt`](requirements.txt) to run the Flask application and serve static assets.
4. For persistent cloud storage across serverless cold starts, optionally configure a managed database URL or custom writable `CHULBULL_DB_PATH` (default automatically uses `./data/chulbull.db` locally and `/tmp/chulbull.db` on Vercel serverless).
