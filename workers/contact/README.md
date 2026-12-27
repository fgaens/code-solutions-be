# Contact form Worker

Receives the contact form on www.codesolutions.be and emails it to info@codesolutions.be. It stores nothing.

## First deployment

1. In Cloudflare DNS, add `TXT _dmarc` with `v=DMARC1; p=none;` before step 2. Without it, onboarding adds `p=reject`, which can affect mail sent through iCloud.
2. Under Email Service, onboard `codesolutions.be` for Email Sending only. Do not enable Email Routing: it needs the MX records iCloud uses.
3. Add `info@codesolutions.be` as a destination address and confirm the verification mail.
4. Run `npm install`, `npx wrangler login` and `npm run deploy` in this folder.
5. Set `contact-form-endpoint: https://contact.codesolutions.be/` in `_config.yml`. The site hides the form while this value is empty.

Run the tests with `npm test`.
