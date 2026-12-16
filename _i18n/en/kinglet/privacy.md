Last updated: 15 December 2026

Kinglet is an open-source mail client made by Code Solutions. It runs on your own computer. You don’t need a Kinglet account. Code Solutions runs no central server for Kinglet and does not collect, receive or store any of your data. The app includes no analytics or telemetry.

This policy covers the Kinglet application, not this website.

## What is stored, and where

Everything Kinglet keeps stays on your computer, in the `.kinglet` folder of your home directory:

| Data | Location |
| --- | --- |
| Mail, senders, settings and assistant history | `~/.kinglet/userdata` |
| Account passwords, OAuth clients and OAuth tokens | `~/.kinglet/secrets` |

Deleting that folder removes all of it.

## What leaves your computer

Kinglet only connects to services you set up yourself:

| Connection | What is sent |
| --- | --- |
| Your mail provider (IMAP and SMTP) | Your sign-in and the mail you read, send and organise |
| Google or Microsoft sign-in | The OAuth sign-in and token refresh for the accounts you add |
| Your own agent (Claude Code, Codex) | The mail the assistant features work on, under your own subscription and the terms of that provider |
| Account discovery | The domain of the email address you add, to DNS, to that domain and to `autoconfig.thunderbird.net` |
| Unsubscribe | A request to the sender's unsubscribe address, when you unsubscribe |
| Remote content in a message | Nothing until you choose "Load remote content" |
| Updates (desktop app) | A version check against the releases on GitHub |

## Google user data

When you sign in with Google, Kinglet asks for the `https://mail.google.com/` scope and your email address. It uses them only to read, send and organise the mail of that account over IMAP and SMTP, on your computer.

- Kinglet signs in with the Google client built into the app, or with your own Google Cloud client when you save one. The tokens Google issues, and the id and secret of your own client, are stored in `~/.kinglet/secrets` and are sent only to Google.
- Kinglet does not transfer Google user data to Code Solutions or to any third party. Mail reaches an AI agent only when you use the assistant features, and then goes to the agent you installed and signed in to yourself.
- Kinglet's use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

To withdraw access, remove the account in Kinglet and revoke Kinglet at [myaccount.google.com/connections](https://myaccount.google.com/connections).

## Questions

Mail [{{ site.email }}](mailto:{{ site.email }}) or open an issue at [github.com/fgaens/kinglet](https://github.com/fgaens/kinglet/issues).
