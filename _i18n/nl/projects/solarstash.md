## Verdien je een thuisbatterij terug?

Hoeveel van je overtollige zonnestroom kan je opslaan? Hoe groot moet je batterij dan zijn? Dat kan je uit je jaarverbruik alleen niet afleiden.

We bouwden SolarStash om Vlaamse gezinnen te helpen hun opties te vergelijken. Het prototype gebruikt je kwartiergegevens om per scenario de kosten en de besparingen te ramen.

## Van metergegevens naar een bruikbare vergelijking

- **Importeren en verkennen.** Lees CSV-exports van Fluvius in, spoor ontbrekende gegevens op en bekijk hoe netafname en injectie van zonnestroom doorheen de tijd veranderen.
- **Scenario's vergelijken.** Modelleer het gedrag van een batterij, energieverliezen, vermogenslimieten, tariefstructuren en de effecten van het capaciteitstarief.
- **Afwegingen begrijpen.** Vergelijk geraamde besparingen, terugverdientijd, netto contante waarde en verschillende batterijcapaciteiten. Je kan ook uitrekenen wat extra zonnepanelen opleveren, met of zonder batterij.

Je ziet de aannames naast de resultaten. Ook als je geen enkele van de geteste batterijen terugverdient, zie je dat meteen.

## De techniek achter de interface

Een frontend in React en TypeScript toont grafieken en instelbare analyses. De backend met Java en Spring Boot verwerkt tijdreeksgegevens, voert simulaties per tijdsinterval uit en slaat resultaten op in PostgreSQL. De simulatie-engine staat los van het inladen van gegevens, zodat de berekeningen onafhankelijk getest kunnen worden.

De onderstaande schermen komen uit de echte applicatie en gebruiken een synthetische dataset met een jaar aan huishoudelijke elektriciteitsgegevens. SolarStash wordt hier getoond als softwareproject, niet als financieel advies of als een operationele dienst voor energiebeheer.
