# Krillion

A daily trivia game with a retro pixel-art style. Dive into a collection of questions, make your guesses, and see how rare your finds can get.

## About

Krillion is a standalone browser game built around quick trivia and guessing challenges. It combines a deep-sea-inspired visual theme, pixel-art presentation, rarity levels, and personal stats.

## Getting started

1. Open [Krillion](index.html) in a modern web browser.
2. Play directly in the browser. No installation or build step is required.

The game is contained in a single HTML file. Google Fonts are loaded online for the intended retro typography; fallback monospace fonts are provided.

## Project structure

- `index.html`: the complete game, including its styles, question content, visuals, and game logic.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.


## Data and privacy

- Game progress and stats are stored in this browser using `localStorage`. They are not an account record and can be changed or cleared by the visitor.
- The page loads its Press Start 2P and VT323 fonts from Google Fonts. That request shares normal connection metadata with Google.
- When the host-provided Claude integration is available, answers submitted for AI judging may be sent to that AI service. Do not submit sensitive personal information as an answer.
- The current game does not provide server-side accounts, payments, or a persistent profile service.

