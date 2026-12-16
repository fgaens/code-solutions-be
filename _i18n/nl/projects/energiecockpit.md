## Slimme toestellen, op elkaar afgestemd

Zonnepanelen, een thuisbatterij, een warmtepomp en een laadpaal zijn elk op zich "slim", maar geen enkel toestel weet wat de andere doen. Met een dynamisch contract, kwartierprijzen en een capaciteitstarief kost dat gebrek aan afstemming geld.

De Energiecockpit is ons eigen energiebeheersysteem voor het thuiskantoor van Code Solutions. Om het kwartier werkt het de planning voor alle toestellen bij. Daar hadden we geen nieuwe hardware voor nodig.

## Hoe het werkt

- **Meten.** Home Assistant verzamelt actuele meetgegevens van een CT-meetklem op de hoofdkabel, de omvormer en de batterij via Modbus, de laadpaal via OCPP en de warmtepomp via de lokale interface.
- **Voorspellen.** Een groot taalmodel (LLM) krijgt onze eigen kwartiergegevens en de weersvoorspelling en voorspelt daarmee zonneproductie en verbruik voor de komende 36 uur.
- **Plannen.** Een optimalisatiealgoritme combineert die voorspellingen met de kwartierprijzen van de volgende dag en onze wensen. De auto’s moeten om 7.30 uur opgeladen zijn en het huis moet aangenaam warm blijven. We mikken op een piek van maximaal 4 kW. Het plan wordt elk kwartier herberekend.
- **Sturen en uitleggen.** Home Assistant stuurt de toestellen aan, en hetzelfde taalmodel schrijft elke dag een korte uitleg bij het plan. Het algoritme bepaalt de planning.

## Resultaten

Van juni tot november 2026 betaalden we € 573 voor elektriciteit. Zonder sturing zou dat volgens onze berekening € 829 geweest zijn. We bespaarden dus 31%. Onze factuur week minder dan 4% af van de voorspelling. De gemiddelde maandpiek daalde van 11,2 kW naar 4,6 kW. Voor een volledig jaar ramen we de besparing op € 675.

Het volledige verhaal, met alle grafieken, lees je in ons blogartikel [Hoe we met automatisatie en AI 31% besparen op onze stroomfactuur]({{ site.baseurl }}/blog/energy-automation-ai). De referentie "zonder sturing" rekent ons eigen verbruik opnieuw door met het oude gedrag van de toestellen, met behulp van de simulatie-engine van [SolarStash]({{ site.baseurl }}/projects/solarstash).
