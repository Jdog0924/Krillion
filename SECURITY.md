# Security Policy

## Status and scope

Krillion is a standalone browser trivia game contained in `index.html`. It stores personal game progress locally and does not currently provide a server-side account or payment system. The supported development line is `main`.

## Report a vulnerability

Do not publish exploit details in a public issue. Use GitHub's private vulnerability reporting feature from the repository's **Security** tab when enabled. Otherwise contact the repository owner privately through GitHub before disclosure.

## Initial review findings

- The game uses browser `localStorage` for stats and history. Treat it as user-controlled and validate its shape and ranges before using it.
- The inspected HTML loads fonts from Google Fonts. This creates a third-party browser request and shares normal connection metadata with that provider. Consider self-hosting properly licensed font files and documenting any remaining third-party requests.
- Trivia answers and any future AI-judged content are untrusted input. Keep strict length limits, timeouts, and output validation. Do not treat model output as trusted executable content.
- Generated SVG and HTML must only contain trusted constants or correctly escaped user-controlled values.

## Required controls before launch or adding online features

- Validate local state and safely handle corrupt storage.
- Keep external scripts and dependencies to a minimum; pin and review any added dependencies.
- Add a privacy notice if analytics, accounts, remote services, or other personal-data processing are introduced.
- For leaderboards or accounts, validate scores and identity on a trusted server rather than trusting browser state.
- Test keyboard access, contrast, reduced motion, mobile overflow, and performance.

Only test systems and accounts you own or are explicitly authorized to assess.
