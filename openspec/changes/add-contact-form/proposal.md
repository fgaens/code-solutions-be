## Why

Code Solutions is preparing a paid Facebook and Instagram campaign for local businesses. The site only offers `mailto:` links, so visitors without a configured mail client cannot respond, and a request does not show which advert it came from.

## What Changes

- Add a bilingual contact form to the homepage contact section and the cybersecurity service pages.
- Add a Cloudflare Worker in `workers/contact/` that validates a submission and emails it to `info@codesolutions.be`.
- Pass `utm_source`, `utm_campaign`, and `utm_content` from the landing URL along with the submission.
- Add a bilingual privacy policy at `/privacy.html` and `/nl/privacy.html`, linked from the footer and the form.

## Non-goals

- No tracking pixel, advertising cookie, or consent banner.
- No storage of submissions, confirmation email to the visitor, CRM, or newsletter.
- No removal of the existing `mailto:` links, which remain the fallback.

## Capabilities

### New Capabilities

- `contact-form`: Visitors can send a message from the website, and Code Solutions receives it by email.

### Modified Capabilities

None.

## Impact

- The website stays static on GitHub Pages. The Worker is a new runtime dependency on the existing Cloudflare account.
- Email Sending adds DNS records under `cf-bounce`. A `p=none` DMARC record must exist first, because onboarding otherwise adds `p=reject`.
- The site processes personal data for the first time: name, email address, message, and optionally company and phone number.
- The form stays hidden until `contact-form-endpoint` is set in `_config.yml`.
