## Slimme toestellen, op elkaar afgestemd

Zonnepanelen, een thuisbatterij, een warmtepomp en een laadpaal zijn elk op zich "slim", maar geen enkel toestel weet wat de andere doen. Met een dynamisch contract, kwartierprijzen en een capaciteitstarief kost dat gebrek aan afstemming geld.

De Energiecockpit is ons eigen energiebeheersysteem voor het thuiskantoor van Code Solutions. Het plant alle toestellen samen, elk kwartier, zonder nieuwe hardware.

## Hoe het werkt

- **Meten.** Live gegevens van een CT-meetklem op de hoofdkabel, de omvormer en batterij via Modbus, de laadpaal via OCPP en de lokale interface van de warmtepomp, allemaal samengebracht in Home Assistant.
- **Voorspellen.** Een groot taalmodel (LLM) krijgt onze eigen kwartiergegevens en de weersvoorspelling en voorspelt daarmee zonneproductie en verbruik voor de komende 36 uur.
- **Plannen.** Een optimalisatiealgoritme combineert die voorspellingen met de kwartierprijzen van de volgende dag en vooraf gedefinieerde grenzen: de auto's zijn om 07:30 geladen, het huis blijft comfortabel en de netafname blijft onder een piekdoel van 4 kW. Het plan wordt elk kwartier herberekend.
- **Sturen en uitleggen.** Home Assistant stuurt de toestellen aan, en hetzelfde taalmodel schrijft elke dag een korte uitleg bij het plan. Het model legt uit; het beslist niet.

## Resultaten

Van juni tot november 2026 betaalden we €573 in plaats van €829: een besparing van 31%, en minder dan 4% naast de voorspelling van het model. Over een volledig jaar is dat ongeveer €675 minder, met een gemiddelde maandpiek die daalt van 11,2 kW naar 4,6 kW.

Het volledige verhaal, met alle grafieken, lees je in ons blogartikel [Hoe we met automatisatie en AI 31% besparen op onze stroomfactuur]({{ site.baseurl }}/blog/energy-automation-ai). De referentie "zonder sturing" rekent ons eigen verbruik opnieuw door met het oude gedrag van de toestellen, met behulp van de simulatie-engine van [SolarStash]({{ site.baseurl }}/projects/solarstash).
