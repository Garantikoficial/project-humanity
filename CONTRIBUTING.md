# Contributing

Thank you for helping make useful information easier to find. Code, documentation, translations, accessibility improvements, and carefully verified resources are welcome.

## Before starting

Search existing issues and pull requests. For substantial changes, open an issue first and explain the problem and proposed approach.

## Adding a resource

Records live in `data/resources.json` and use this shape:

```json
{
  "name": "Name of the service",
  "description": "A concise, factual description.",
  "category": "Food",
  "location": "City or area served",
  "url": "https://provider.example/",
  "reviewed": "YYYY-MM-DD"
}
```

This is a schema example, not a real listing. For each real listing:

1. Confirm the organization and service exist.
2. Link to a public source, preferably the provider's own website.
3. State only what the source supports. Never promise eligibility, availability, outcomes, or response times without evidence.
4. Record the actual service area and date checked.
5. Re-check information when a correction is reported.

Do not publish private contact details, private addresses, personal stories, case details, or sensitive information about service users. Do not add information about an individual without informed consent.

## Code quality

- Use semantic HTML and accessible labels.
- Preserve keyboard navigation and visible focus states.
- Avoid dependencies unless they solve a clear problem.
- Do not add tracking, accounts, or collection of personal data without a public design discussion.

## Pull requests

Describe what changed and why, how it was tested, and any known limitations. Include screenshots for significant visual changes when practical.

By participating, you agree to follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).