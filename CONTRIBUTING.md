# Contributing to SmartLekha AI

Thanks for your interest in improving SmartLekha AI by Shakil Khan.

## Getting started

1. Fork this repository and clone your fork.
2. Create a branch: git checkout -b feature/short-description
3. Follow the setup in README.md and docs/README.md.
4. If .env.example exists, copy it to .env.local and fill in your own values. Never commit secrets.

## Development

- Keep changes small and focused.
- Match the existing code style.
- Do not commit API keys, tokens, or personal data.
- Update documentation when behavior changes.

## Tests

Run the smoke test before opening a pull request:

    node --test tests/smoke.test.js

## Pull requests

- Describe what changed and why.
- Link any related issue.
- Add screenshots for visible UI changes.
- Confirm the smoke test passes.

## Issues

For bugs, include steps to reproduce, expected behavior, and screenshots if helpful.

By contributing, you agree that your contributions will be licensed under the MIT License.
