## Een inbox voor jou en je AI-assistent

Ik wilde dat Claude Code en Codex me konden helpen om mijn inbox bij te houden. In Kinglet kunnen ze mails lezen en sorteren en antwoorden opstellen. Ik bepaal welke wijzigingen ik goedkeur.

Ik noemde mijn mailprogramma Kinglet, de Engelse naam voor een goudhaantje. Dat is een piepkleine zangvogel met een felgekleurde streep op zijn kruin. Je gebruikt je eigen Claude- of Codex-abonnement en je eigen mailaccounts: Gmail, Outlook, iCloud of elke andere IMAP-server. De server draait op je eigen computer en slaat de gegevens daar op. De wachtwoorden van je accounts staan buiten de database en alleen jouw gebruikersaccount kan ze lezen.

## Wat Kinglet doet

- **Sorteren en voorstellen.** Met één klik labelt de agent nieuwe mails als te beantwoorden, te doen, ter info, updates of promoties. Bij een geopende mail stelt Kinglet passende opdrachten voor: samenvatten, een antwoord opstellen, taken en datums op een rij zetten of vertalen.
- **Eerst vragen, dan doen.** Via MCP-tools kan de agent mails zoeken, lezen, markeren, verplaatsen en versturen. In de modus "Ask before acting" vraagt de agent voor elke wijziging je toestemming. Heeft de agent meer informatie nodig, dan stelt hij een meerkeuzevraag in plaats van te gokken.
- **Grip op je inbox.** Je kunt mails snoozen tot een moment dat je zelf kiest. Blijft een verstuurde mail onbeantwoord, dan krijg je een herinnering. Je kunt ook gesprekken dempen, zodat nieuwe antwoorden niet in je inbox belanden. Links naar GitHub, GitLab, Jira en Linear verschijnen als labels boven de mail.
- **Je verbruik opvolgen.** Kinglet toont je gebruikslimieten bij Claude en Codex, hoe snel je verbruik oploopt en wanneer je die limieten waarschijnlijk bereikt. Je ziet ook hoeveel tokens elk gesprek verbruikt en wat het kost. Loopt een opdracht mis, dan kun je het opnieuw proberen met dezelfde of met de andere agent.
- **Handig voor elke dag.** Dicteer mails en berichten, laat mails en antwoorden voorlezen, zet vervolgvragen in de wachtrij terwijl de agent nog antwoordt, exporteer een gesprek naar Markdown en ontvang meldingen op je bureaublad.

## Hoe het in elkaar zit

Kinglet is een pnpm-monorepo in TypeScript. De server gebruikt Effect en SQLite en communiceert via getypeerde WebSocket-RPC met een webclient in React 19. Server en client delen dezelfde schemacontracten. De architectuur is gebaseerd op t3code, een opensource-webinterface voor coding agents. De agents draaien in een afgeschermde omgeving (Claude zonder ingebouwde tools, Codex in alleen-lezenmodus). Ze hebben dus alleen toegang tot je mails via de MCP-tools van Kinglet zelf.

Elke functie begon als een OpenSpec-specificatie en kreeg een eigen pull request. Bij elke pull request controleert CI de opmaak en de types, draait de linter en gaat na of de build slaagt. Ook worden de unittests uitgevoerd, en de integratietests gebruiken een GreenMail-mailserver.

De screenshots tonen een demomailbox met fictieve mails. Kinglet is een persoonlijk project; de broncode staat [op GitHub](https://github.com/fgaens/kinglet) onder de MIT-licentie.
