# Project Humanity

**An open, source-linked directory that helps people find practical support.**

Project Humanity is a community-oriented prototype for making reliable public-service information easier to discover. It starts with a small set of Lithuania resources and a multilingual interface (English, Lithuanian, Russian).

> **Current status:** early prototype, not a comprehensive or officially endorsed directory. Listings are starting points, not guarantees of eligibility, availability, or outcomes.

## Why this exists

Useful support information is often scattered across municipal, nonprofit, and public-service websites. Project Humanity aims to make the next step easier by presenting concise descriptions, locations, source links, and review dates in one accessible place.

## Features

- Search by keyword, category, and location.
- Interface available in English, Lithuanian, and Russian.
- Source links and review dates for each listing.
- Responsive layout and keyboard-friendly native controls.
- No account, analytics, tracking, or visitor location collection.
- Static site: no build step and no third-party runtime dependencies.

## Run locally

Requires Python 3 or another static HTTP server:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Validate directory data

Requires Node.js 22 or later:

```bash
node scripts/validate.mjs
```

GitHub Actions runs the validator on pushes and pull requests to `main`.

## Data quality principles

Every listing must link to a public source, preferably the service provider. Descriptions must not claim more than the source supports. Review dates must reflect an actual check, not an automated timestamp. Never invent services, eligibility rules, contact details, languages, or availability.

The directory is not an emergency dispatch service. In an immediate emergency in Lithuania, use the official emergency number 112.

## Contributing

Code, documentation, accessibility improvements, translations, and carefully verified resources are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Please do not submit private or sensitive personal information.

## Project governance

- [Roadmap](ROADMAP.md)
- [Contribution guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security and privacy](SECURITY.md)
- [MIT License](LICENSE)

## Project status and limitations

The current directory is small and Lithuania-focused. Translation of the interface does not mean every resource description or provider service is available in all three languages. Community participation and long-term maintenance are still developing.
