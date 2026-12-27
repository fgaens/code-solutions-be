## Context

GitHub Pages cannot process a form. DNS for `codesolutions.be` is on Cloudflare; incoming mail is on iCloud.

## Decisions

- **Cloudflare Worker instead of a form service.** It adds no new vendor and stores nothing. The free plan sends to verified destination addresses, which covers this use. Web3Forms and Formspree were considered, but add a processor for the visitor's data.
- **Email Sending without Email Routing.** Routing requires Cloudflare MX records on the root domain and would break iCloud mail.
- **Own hostname, `contact.codesolutions.be`.** The website hostname points directly to GitHub Pages, so a route on it is not available.
- **Spam control through a hidden field, an origin check, and a rate limit.** A challenge widget is left out until spam proves it necessary. The Worker can only mail one fixed address, so it cannot be used to send mail to others.
- **Progressive enhancement.** The form is revealed by JavaScript; without it, the `mailto:` links remain.

## Risks

- Email Sending is in beta. A failed delivery returns an error that shows the visitor the email address.
- The rate limit is approximate and applies per Cloudflare location.
