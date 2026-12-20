# Krillion

A daily trivia game with a retro pixel-art style. Dive into a collection of questions, make your guesses, and see how rare your finds can get.

## About

Krillion is a standalone browser game built around quick trivia and guessing challenges. It combines a deep-sea-inspired visual theme, pixel-art presentation, rarity levels, and personal stats.

## Getting started

1. Open [Krillion](index.html) in a modern web browser.
2. Play directly in the browser. No installation or build step is required.

The game runs from a single HTML page. Its Press Start 2P and VT323 typefaces are bundled locally under `assets/fonts/`, with their SIL Open Font License files included. The game does not request fonts from Google Fonts.

## Deploy to Vercel

The repository includes a `vercel.json` configuration for a static HTML deployment. Connect this GitHub repository to Vercel, choose the **Other** framework preset, and use the repository root as the output directory. No build command or environment variables are required.

## Project structure

- `index.html`: the complete game, including its styles, question content, visuals, and game logic.
- `assets/fonts/`: locally hosted retro typefaces and their license files.
- `social-preview.svg` and `favicon.svg`: share preview and browser icon.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.


## Data and privacy

- Game progress and stats are stored in this browser using `localStorage`. They are not an account record and can be changed or cleared by the visitor.
- Press Start 2P and VT323 are served from this repository. The browser does not contact Google Fonts to load them.
- When the host-provided Claude integration is available, answers submitted for AI judging may be sent to that AI service. Do not submit sensitive personal information as an answer.
- The current game does not provide server-side accounts, payments, or a persistent profile service.

