# Contributing

Thank you for helping make useful information easier to find. Code, documentation, translations, accessibility improvements, and carefully verified resources are welcome.

## Before starting

Search existing issues and pull requests. For substantial changes, open an issue first and explain the problem and proposed approach. Small, focused pull requests are easier to review.

## Adding or correcting a resource

Listings live in `data/resources.json`. A record uses this shape:

```json
{
  "name": "Name of the service",
  "description": "A concise, factual description.",
  "category": "Food",
  "location": "City or area served",
  "url": "https://provider.example/",
  "reviewed": "YYYY-MM-DD",
  "languages": ["Language name"],
  "phone": "Public service phone number"
}
```

This is a schema example, not a real listing. For each real listing:

1. Confirm that the organization and specific service exist.
2. Link to a public source, preferably the provider's own website.
3. State only what the source supports. Never promise eligibility, availability, outcomes, or response times without evidence.
4. Record the actual service area and the date a person checked the source.
5. Include only public contact details and languages explicitly supported by the source.
6. Re-check information when a correction is reported.

Do not use the review date as a release date or update it automatically. If a detail cannot be confirmed, omit it or explain the uncertainty.

## Translations

The interface translations are maintained in `app.js`. Keep the same translation keys in all supported languages. Prefer clear, plain language. Do not translate official organization names, legal names, or phone numbers in a way that makes them harder to identify. A translation of the interface must not imply that a provider offers service in that language.

## Privacy and safety

Do not publish private contact details, private addresses, personal stories, case details, or sensitive information about service users. Do not add information about an individual without informed consent. Do not add visitor tracking, precise location collection, accounts, or personal-data forms without a public design discussion.

## Code quality

- Use semantic HTML and accessible labels.
- Preserve keyboard navigation and visible focus states.
- Respect reduced-motion preferences.
- Avoid dependencies unless they solve a clear problem.
- Keep the site usable on small screens and slow connections.

## Pull requests

Describe what changed and why, how it was tested, and any known limitations. Include screenshots for significant visual changes when practical. Never claim a test passed unless you ran it.

By participating, you agree to follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
