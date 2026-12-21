# Krillion

A daily trivia game with a retro pixel-art style. Dive into a collection of questions, make your guesses, and see how rare your finds can get.

## About

Krillion is a standalone browser game built around quick trivia and guessing challenges. It combines a deep-sea-inspired visual theme, pixel-art presentation, rarity levels, and personal stats.

## Getting started

1. Open [Krillion](index.html) in a modern web browser.
2. Play directly in the browser. No installation or build step is required.

The game uses a static HTML shell and a separate browser script. Typography uses local system monospace fallbacks, so the game does not request fonts from a third-party service. The daily challenge is keyed to the UTC date and resets at 00:00 UTC.

## Deploy to Vercel

The repository includes a `vercel.json` configuration for a static HTML deployment. Connect this GitHub repository to Vercel, choose the **Other** framework preset, and use the repository root as the output directory. No build command or environment variables are required.

## Project structure

- `index.html`: page shell, metadata, and visual styles.
- `app.js`: game modes, question content, scoring, and local progress.
- `privacy.html`, `terms.html`, `cookie-policy.html`: prototype notices describing current storage and behavior.
- `favicon.svg`, `og-image.svg`: site icon and social preview.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
