## 1. Build

- [x] 1.1 Add the Worker with validation, rate limiting, and tests in `workers/contact/`.
- [x] 1.2 Add `_includes/contact-form.html`, its translations, styles, and submission handling, and include it on the homepage and the cybersecurity service pages.
- [x] 1.3 Add the bilingual privacy policy and link it from the footer and the form.

## 2. Verify

- [x] 2.1 Run `npm test` in `workers/contact/` and `JEKYLL_ENV=production bundle exec jekyll build --baseurl ""`.
- [x] 2.2 Check the form and privacy policy in both languages on desktop and at 390px, and check success and error messages.
- [x] 2.3 Build with a nonempty base URL and verify the privacy links keep the prefix.

## 3. Release

- [x] 3.1 Set up DMARC, Email Sending, and the destination address, and deploy the Worker as described in `workers/contact/README.md`.
- [ ] 3.2 Set `contact-form-endpoint` and verify a real submission arrives.
