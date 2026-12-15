## Mail an agent can work with

Most email clients put AI in a chat box on the side. Kinglet turns that around: coding agents such as Claude Code and Codex read, sort and draft mail themselves, while the person at the keyboard decides what actually happens.

Kinglet is my own AI-native email client, named after kinglets, tiny songbirds with a bright crown stripe. You bring your own agent subscription and mail accounts: Gmail, Outlook, iCloud or any other IMAP server. The server runs on your own computer and keeps its data there; account passwords are stored outside the database and are readable only by your user account.

## What it does

- **Triage and suggestions.** One click lets the agent label new mail as needs reply, to do, FYI, updates or promotions. For the message you have open, Kinglet suggests relevant prompts: summarise, draft a reply, list to-dos and dates, or translate.
- **An assistant that asks first.** Through MCP tools, the agent can search, read, flag, move and send mail. In "Ask before acting" mode, every change waits for your approval. When the agent needs input, it asks a multiple-choice question rather than guessing.
- **Inbox management.** Snooze messages until a time of your choosing, get a reminder when a sent message goes unanswered, and mute conversations to keep their replies out of the inbox. Links to GitHub, GitLab, Jira and Linear appear as work-item chips in the reader.
- **Usage tracking.** Kinglet shows your Claude and Codex usage limits, how quickly you are using up your allowance and when you are likely to run out. You can also see the token count and cost of each conversation. If a turn fails, you can retry it with the same agent or the other one.
- **Everyday conveniences.** Dictate mail and messages, have messages and replies read aloud, queue follow-up questions while the agent is still answering, export a conversation to Markdown and get desktop notifications.

## How it is built

Kinglet is a pnpm monorepo written in TypeScript. The server uses Effect and SQLite and talks to a React 19 web client over typed WebSocket RPC, with schema contracts shared by both sides. The architecture is modelled on t3code, an open-source web interface for coding agents. Agent sessions run in a sandbox (Claude without built-in tools, Codex in read-only mode), so they can reach mail only through Kinglet's own MCP tools.

Every feature started as an OpenSpec specification and landed in its own pull request. For each pull request, CI checks formatting and types, runs the linter and verifies the build. It also runs unit tests and uses a GreenMail mail server for the integration tests.

The screenshots show a demo mailbox with fictional messages. Kinglet is a personal project; the source code is [on GitHub](https://github.com/fgaens/kinglet) under the MIT licence.
