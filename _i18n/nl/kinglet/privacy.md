Laatst bijgewerkt: 15 december 2026

Kinglet is een opensource-mailclient van Code Solutions. De applicatie draait op je eigen computer. Je hebt geen Kinglet-account nodig. Code Solutions beheert geen centrale server voor Kinglet en verzamelt, ontvangt of bewaart geen gegevens van jou. De app bevat geen analytics of telemetrie.

Dit beleid gaat over de applicatie Kinglet, niet over deze website.

## Wat er bewaard wordt, en waar

Alles wat Kinglet bijhoudt, blijft op je computer, in de map `.kinglet` van je thuismap:

| Gegevens | Locatie |
| --- | --- |
| Mail, afzenders, instellingen en de geschiedenis van de assistent | `~/.kinglet/userdata` |
| Wachtwoorden van accounts, OAuth-clients en OAuth-tokens | `~/.kinglet/secrets` |

Verwijder je die map, dan is alles weg.

## Wat je computer verlaat

Kinglet maakt alleen verbinding met diensten die je zelf instelt:

| Verbinding | Wat er verstuurd wordt |
| --- | --- |
| Je mailprovider (IMAP en SMTP) | Je aanmelding en de mail die je leest, verstuurt en ordent |
| Aanmelden met Google of Microsoft | De OAuth-aanmelding en het vernieuwen van tokens voor de accounts die je toevoegt |
| Je eigen agent (Claude Code, Codex) | De mail waarmee de assistent werkt, binnen je eigen abonnement en onder de voorwaarden van die aanbieder |
| Accountinstellingen opzoeken | Het domein van het e-mailadres dat je toevoegt, naar DNS, naar dat domein en naar `autoconfig.thunderbird.net` |
| Uitschrijven | Een verzoek naar het uitschrijfadres van de afzender, wanneer je je uitschrijft |
| Externe inhoud in een bericht | Niets, tot je kiest voor "Load remote content" |
| Updates (desktopapp) | Een versiecontrole bij de releases op GitHub |

## Gebruikersgegevens van Google

Wanneer je je aanmeldt met Google, vraagt Kinglet de scope `https://mail.google.com/` en je e-mailadres. Kinglet gebruikt die alleen om de mail van dat account te lezen, te versturen en te ordenen via IMAP en SMTP, op je eigen computer.

- Kinglet meldt je aan met de Google-client die in de app ingebouwd is, of met je eigen Google Cloud-client als je er een bewaart. De tokens die Google uitgeeft, en het id en het geheim van je eigen client, staan in `~/.kinglet/secrets` en gaan alleen naar Google.
- Kinglet geeft geen gebruikersgegevens van Google door aan Code Solutions of aan derden. Mail komt alleen bij een AI-agent terecht wanneer je de assistent gebruikt, en gaat dan naar de agent die je zelf geïnstalleerd hebt en waarbij je zelf aangemeld bent.
- Het gebruik door Kinglet van informatie die via Google-API's ontvangen wordt, voldoet aan de [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), inclusief de Limited Use-vereisten.

Wil je de toegang intrekken, verwijder dan het account in Kinglet en trek de toegang van Kinglet in op [myaccount.google.com/connections](https://myaccount.google.com/connections).

## Vragen

Mail naar [{{ site.email }}](mailto:{{ site.email }}) of open een issue op [github.com/fgaens/kinglet](https://github.com/fgaens/kinglet/issues).
