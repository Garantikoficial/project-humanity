# Project Humanity

An open-source, community-maintained directory intended to help people discover practical support and trustworthy resources.

**Status: early prototype.** The site currently includes a small starter set of public Lithuania resources, including Kaunas municipal services and national emergency/support information. Listings are not endorsements and do not guarantee eligibility, availability, or outcomes.

## Goals

- Make public support information easier to discover.
- Show a public source and the date each listing was checked.
- Support accessible, multilingual information.
- Keep the site simple and privacy-conscious.

## Run locally

No build step or dependencies are required.

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Directory data

Listings are stored in `data/resources.json`. Every record must include a factual description, location, HTTPS source URL, and review date. Optional language and phone fields are displayed when provided. Check the original provider source before relying on details; information can change.

Run the validation script with Node.js:

```bash
node scripts/validate.mjs
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Never invent services, eligibility rules, contact details, or availability. Add only information supported by a reliable public source and record when it was checked.

## Project documents

- [Roadmap](ROADMAP.md)
- [Contribution guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security and privacy](SECURITY.md)

## License

MIT. See [LICENSE](LICENSE).
