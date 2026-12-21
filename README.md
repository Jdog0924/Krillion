# Krillion

A daily trivia game with a retro pixel-art style. Dive into a collection of questions, make your guesses, and see how rare your finds can get.

## About

Krillion is a standalone browser game built around quick trivia and guessing challenges. It combines a deep-sea-inspired visual theme, pixel-art presentation, rarity levels, and personal stats.

## Getting started

1. Open [Krillion](index.html) in a modern web browser.
2. Play directly in the browser. No installation or build step is required.

The game uses a small static page shell with self-hosted styles and game logic. The retro fonts are bundled locally under their open font licenses; no Google Fonts request is made.

## Deploy to Vercel

The repository includes a `vercel.json` configuration for a static HTML deployment. Connect this GitHub repository to Vercel, choose the **Other** framework preset, and use the repository root as the output directory. No build command or environment variables are required.

## Project structure

- `index.html`: page shell and metadata.
- `styles.css`: styling and bundled fonts.
- `game.js`: question data and game logic.
- `tests/smoke.mjs`: source and security checks.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.


## Current project baseline

The public game uses local answer lists and local simulated divers; it does not call an external AI grader or provide live multiplayer. Unknown answers can be accepted only after an explicit unverified Mid-Water confirmation. Browser stats, daily results, question history, and answer-cache data are validated before use.

See `privacy.html`, `terms.html`, and `cookie-policy.html` for prototype notices. Run `node --check game.js` and `node tests/smoke.mjs` before release.
