---
title: "Hoe we met automatisatie en AI 31% besparen op onze stroomfactuur"
layout: post
lang: nl
translated: true
post-image: "/assets/images/2026-11-30-energy/cover-nl.png"
description: "Hetzelfde gebouw, dezelfde auto's, dezelfde zonnepanelen. Sinds juni beslist software wanneer onze auto's laden, wanneer de warmtepomp draait en wanneer de batterij bijspringt. Met de meetgegevens van zes maanden en een projectie voor een volledig jaar."
author: Frederick Gaens
tags:
- Automatisatie
- AI
- Energie
---
Vrijdag 27 november, 18:00. De elektrische auto rijdt de oprit op en gaat aan de laadpaal. Vorig jaar was dat het duurste moment van de dag: de laadpaal begon meteen te laden op 11 kW, net wanneer ook het fornuis en de warmtepomp aansloegen en de rest van Vlaanderen aan het koken was. Resultaat: **13,1 kW** netafname in één kwartier.

Dit jaar gebeurt er om 18:00 niets. De auto wacht en laadt pas ’s nachts, nooit boven 4 kW, in de goedkoopste kwartieren voor hij om 07:30 vertrekt. De thuisbatterij, die vroeger ’s avonds al leeg was, houdt haar lading nu achter de hand voor die dure avonduren.

Voor dezelfde auto, op dezelfde dag en bij hetzelfde weer kwamen we uit op **€ 9,03 in plaats van € 11,52**. Over zes maanden bedroeg de geschatte besparing 31%.

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-day-nl.webp" alt="Lijngrafiek van 27 november 2026. Boven: de kwartierprijs, die het hoogst is tussen 17:00 en 21:00. Onder: de netafname. Zonder sturing piekt die om 18:00 op 13,1 kW, wanneer de auto begint te laden; met sturing blijft ze de hele dag op maximaal 4 kW en laadt de auto ’s nachts." caption="Eén echte vrijdag in november, met en zonder sturing doorgerekend. De auto krijgt nog altijd zijn 12,8 kWh voor 07:30, alleen later en rustiger." %}

## Geen nieuwe hardware

We werken van thuis uit en hadden al 7,6 kWp zonnepanelen, een thuisbatterij van 10 kWh, een lucht-waterwarmtepomp, een laadpaal van 11 kW voor onze twee auto's (een plug-inhybride en een volledig elektrische) en een digitale meter met een dynamisch contract.

Al die toestellen zijn "slim". Alleen weet het ene toestel niet wat het andere doet. De laadpaal weet niet dat er een warmtepomp is. De batterij ontlaadt ’s nachts, net wanneer stroom het goedkoopst is, en is leeg tegen de avondpiek. En geen enkel toestel houdt rekening met het **capaciteitstarief**: dat deel van je Vlaamse elektriciteitsfactuur dat afhangt van je hoogste kwartierpiek van die maand.

Intussen verandert de stroomprijs elk kwartier. Sinds oktober 2025 rekent de day-aheadmarkt in kwartieren, en met een dynamisch contract kost het duurste kwartier van de dag al snel het dubbele van het goedkoopste. Dat is geen probleem, maar een kans. Op voorwaarde dat iemand, of iets, oplet.

## Zo werkt het systeem

**1. Meten.** Een CT-meetklem op de hoofdkabel meet voortdurend hoeveel stroom we van het net halen en hoeveel we terugleveren en stuurt die gegevens naar Home Assistant. De omvormer en de batterij lezen we uit via Modbus, de laadpaal communiceert via OCPP en de warmtepomp heeft een eigen lokale interface. Op deze manier verzamelden we al twee jaar data.

**2. Voorspellen. Hier bewijst AI zijn waarde.** Een groot taalmodel (LLM) krijgt onze kwartiergegevens en de weersvoorspelling, en voorspelt daarmee hoeveel zonnestroom we de komende 36 uur opwekken en hoeveel we verbruiken. Het herkent patronen die je met vaste regels nooit zou ontdekken: op woensdag werken we thuis, in het weekend koken we een uur later, en in de winter zakt de zon achter het dak van de buren, waardoor de panelen minder opbrengen. Elke week vergelijken we de voorspellingen met wat er echt gebeurde, en met de grootste missers verfijnen we de instructies van het model.

**3. Plannen.** Elke namiddag, zodra de kwartierprijzen voor morgen bekend zijn, maakt een optimalisatiealgoritme een planning voor elk toestel voor de komende 36 uur. Dat gebeurt binnen vooraf gedefinieerde grenzen die we zelf vastleggen:

- de auto's zijn om 07:30 altijd voldoende opgeladen;
- de binnentemperatuur blijft binnen onze comfortzone;
- huishoudtoestellen zoals de vaatwasser zijn tegen de volgende ochtend klaar;
- de netafname blijft waar mogelijk onder ons piekdoel van 4 kW.

Elk kwartier berekent het systeem de planning opnieuw met de nieuwste meetgegevens. Schuift er vroeger dan voorspeld een wolk voor de zon, dan past het plan zich gewoon aan.

**4. Sturen.** Home Assistant voert het plan uit: het regelt de laadstroom, past de insteltemperatuur van de warmtepomp aan zodat het huis voorverwarmt tijdens goedkope of zonnige uren, laat de batterij laden of ontladen of haar lading vasthouden, en start huishoudtoestellen op afstand.

{% include article-figure.html src="/assets/images/2026-11-30-energy/cockpit-today.webp" alt="Dashboard van de Energiecockpit voor 27 november 2026, met een verwachte kost van €9,03 tegenover €11,52 zonder sturing, een piek van 4,0 kW, 6,4 kWh zonne-energie, een batterij op 56%, een grafiek met de kwartierprijzen en de geplande netafname, de planning van laadpaal, warmtepomp, vaatwasser en batterij, en een door AI geschreven uitleg bij het plan." caption="Ons dashboard, de Energiecockpit, op 27 november om 14:45. De balken tonen wat elk toestel doet; het paneel rechts legt in gewone taal uit waarom." %}

Op dit scherm heeft hetzelfde taalmodel nog een tweede taak: het vat het plan elke dag samen in een korte, leesbare uitleg. *Waarom laadde de batterij om drie uur ’s nachts?* Het antwoord staat gewoon op het dashboard. Het model legt het plan uit, maar beslist zelf niets.

## De cijfers na zes maanden

Wat er zonder sturing zou zijn gebeurd, kun je niet meten. Daarom kozen we de beste benadering: we namen ons echte kwartierverbruik en rekenden het opnieuw uit met het oude gedrag (de auto laadt meteen bij thuiskomst, de warmtepomp volgt haar eigen thermostaat, de batterij staat in standaardmodus), tegen dezelfde prijzen en tarieven. Zo krijg je een eerlijke referentie "zonder sturing". Daarvoor gebruikten we de simulatie-engine die we oorspronkelijk voor [SolarStash]({{ site.baseurl }}/projects/solarstash) bouwden.

Van juni tot november 2026:

| | Kost |
|---|---:|
| Zonder sturing (zelfde verbruik, oud gedrag) | €829 |
| Wat ons model met sturing voorspelde | €551 |
| **Wat we echt betaalden** | **€573** |

Volgens ons dashboard bespaarden we **€ 257 in zes maanden, of 31%**. We betaalden 3,9% meer dan het model voorspelde. Dat verschil komt door voorspellingsfouten (een grijze week in oktober die het model zonnig had ingeschat), een koude periode en een paar avonden waarop we het plan zelf aanpasten omdat we de auto vroeger nodig hadden. Door de voorspelling naast onze factuur te leggen, zien we waar het model nog tekortschiet.

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-monthly-cost-nl.webp" alt="Lijngrafiek van de elektriciteitskost per maand, van juni 2026 tot mei 2027. De gemeten kosten met sturing (juni tot november) volgen de projectie met sturing op de voet en liggen ruim onder de projectie zonder sturing. In de winter groeit het verschil: €333 tegenover €240 in december." caption="Kost per maand, inclusief capaciteitstarief. Volle lijn: gemeten. Stippellijn: projectie met sturing. Oranje: projectie zonder sturing." %}

## Wat we op een jaar verwachten te besparen

De zomer was het makkelijke deel: met zon in overvloed deden de panelen en de batterij al het meeste werk. De grote winst zit in de winter, wanneer de warmtepomp het hardst werkt, de zon weinig opbrengt en de avondprijzen het hoogst liggen. In december alleen al: €333 zonder sturing, €240 met sturing.

Tellen we zes gemeten en zes geprojecteerde maanden op, dan komen we op:

- **Zonder sturing:** €2.154 per jaar
- **Met sturing:** €1.479 per jaar
- **Verschil:** **€675 per jaar, of 31% minder**

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-cumulative-nl.webp" alt="Opgetelde elektriciteitskost over twaalf maanden. De lijn zonder sturing eindigt op €2.154, de lijn met sturing op €1.479: een verschil van €675." caption="Het lopende totaal over twaalf maanden: gemeten tot vandaag, daarna een projectie." %}

## Waarom lagere pieken ons het meest opleveren

Onze verbruikspieken afvlakken levert ons meer op dan stroom verbruiken tijdens de goedkoopste kwartieren. Zonder sturing lag onze gemiddelde maandpiek op **11,2 kW**, vooral door de auto. Met sturing is dat **4,6 kW**, 59% lager. Dat alleen al scheelt zo’n €370 per jaar aan capaciteitstarief.

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-peaks-nl.webp" alt="Staafgrafiek van de hoogste kwartierpiek per maand. Zonder sturing liggen de pieken tussen 7 en 14 kW. Met sturing blijven ze dicht bij het doel van 4 kW, met herfstmaanden rond 6 kW." caption="Hoogste kwartierpiek per maand. De zwarte lijn is ons doel van 4 kW." %}

Twee kanttekeningen. Ten eerste liggen de herfstpieken (rond 6 kW) nog boven ons doel: op koude avonden valt het koken soms samen met een ontdooicyclus van de warmtepomp. In de volgende versie legt het systeem de warmtepomp tijdens het koken even stil. Ten tweede rekent Fluvius het capaciteitstarief aan op het gemiddelde van je maandpieken van de voorbije twaalf maanden. Het volledige effect zie je dus pas na een jaar op je factuur.

## Wat ons verraste

- **Het zelfverbruik veranderde nauwelijks.** Het bleef rond 72%; daar zorgde de batterij al voor. De winst zit in *wanneer* en *hoe hard* je stroom van het net haalt, niet in hoeveel van je eigen zonnestroom je verbruikt.
- **We verbruiken maar een beetje minder.** Het verbruik daalde met net geen 4%, omdat toestellen in stand-by nu ’s nachts uitgaan en de verwarming dan slimmer terugschakelt. Optimaliseren draait niet om minder verbruiken, maar om slimmer verbruiken.
- **Niemand merkte er iets van.** Het huis bleef warm en de auto's waren elke ochtend opgeladen. Goede automatisatie merk je gewoon niet.

{% include article-figure.html src="/assets/images/2026-11-30-energy/cockpit-year.webp" alt="Jaaroverzicht in de Energiecockpit: €257 bespaard sinds juni, €675 verwachte besparing per jaar, een gemiddelde maandpiek van 4,6 kW tegenover 11,2 kW en werkelijke kosten die 3,9% boven het model liggen, met een grafiek van de kost per maand en een tabel met de gemeten maanden." caption="Het jaaroverzicht in ons dashboard zet elke gemeten maand naast het model en naast de referentie zonder sturing." %}

## Wat AI doet en wat niet

AI voorspelt en legt uit. De beslissingen neemt een optimalisatiealgoritme, binnen grenzen die wij bepalen, en iedereen thuis kan het plan met een klik bijsturen. Valt de internetverbinding weg, dan schakelt elk toestel terug naar zijn eigen, veilige standaardgedrag. Zo kijken we naar AI in het algemeen: inzetten waar het iets toevoegt, binnen duidelijke grenzen, en altijd met een mens aan het stuur.

## Werkt dit ook voor jou?

Dat hangt af van twee dingen: een dynamisch of tijdsafhankelijk contract, en minstens één groot toestel waarvan je het verbruik kunt verschuiven, zoals een elektrische auto, een warmtepomp of een batterij. Zonder die flexibiliteit valt er weinig te optimaliseren. Met een vast contract zit de winst vooral in het capaciteitstarief.

Benieuwd wat het voor jou kan opleveren? Download je kwartiergegevens bij Fluvius en [neem contact met ons op](mailto:{{ site.email }}). We bekijken ze graag samen met jou, en als het *niet* de moeite loont, zeggen we dat ook eerlijk.

*Cijfers: gemeten op onze eigen installatie van juni tot november 2026. December tot mei is een projectie, berekend met onze eigen kwartiergegevens aan dezelfde tarieven. De kosten zijn variabele elektriciteitskosten inclusief nettarieven en btw, plus het capaciteitstarief; vaste vergoedingen zijn niet meegerekend. Jouw resultaat hangt af van je verbruik, je installatie en je contract.*
