---
title: "How automation and AI cut our electricity bill by 31%"
layout: post
lang: en
translated: true
post-image: "/assets/images/2026-11-30-energy/cover-en.png"
description: "Same building, same cars, same solar panels. Since June, software decides when our cars charge, when the heat pump runs and when the battery steps in. Six months of measurements and a full-year projection."
author: Frederick Gaens
tags:
- Automation
- AI
- Energy
---
Friday 27 November, 18:00. The electric car pulls into the driveway and plugs in. Last year, that was the most expensive moment of the day: the charger started immediately at 11 kW, just as the cooker, the heat pump and half of Flanders were drawing power too. Grid demand: **13.1 kW** in a single quarter hour.

This year, nothing happens at 18:00. The car waits. It charges overnight, never above 4 kW, in the cheapest quarter hours before its 07:30 departure. The home battery, which used to be empty by evening, now saves its charge for exactly that expensive evening peak.

Same day, same car, same weather: **€9.03 instead of €11.52**. Do that every day for a year and the bill ends up almost a third lower.

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-day-en.webp" alt="Line chart of 27 November 2026. Top: quarter-hour electricity price, highest between 17:00 and 21:00. Bottom: grid demand. Without optimisation it peaks at 13.1 kW at 18:00, when the car starts charging; with optimisation it stays at or below 4 kW all day, with the car charging overnight." caption="One real Friday in November, replayed with and without optimisation. The car still gets its 12.8 kWh before 07:30, just at a different time and pace." %}

## No new hardware

Our office is at home, and the energy installation was already in place: 7.6 kWp of solar panels, a 10 kWh home battery, an air-to-water heat pump, an 11 kW charging point for our two cars (a plug-in hybrid and a fully electric car) and a digital meter on a dynamic contract.

Every one of those devices is sold as "smart". The trouble is that each is smart only about itself. The charger does not know the heat pump exists. The battery drains at night, when electricity is cheapest, and is empty by the time the evening peak arrives. And none of them takes the **capacity tariff** into account: the part of a Flemish electricity bill that is based on your highest quarter-hour peak each month.

Meanwhile, prices change every quarter hour. Since October 2025 the day-ahead market has settled in 15-minute intervals, and on a dynamic contract the most expensive quarter hour of a day can easily cost twice as much as the cheapest. That is not a problem. It is an opportunity, as long as something is paying attention.

## What we built: four layers

**1. Measure.** A CT measurement clamp on the incoming mains cable measures live consumption and injection and feeds it into Home Assistant. The inverter and battery are read over Modbus, the charger communicates over OCPP, and the heat pump has its own local interface. Two years of history were already in the database.

**2. Forecast. This is where AI earns its place.** A large language model (LLM), given our own quarter-hour history and the weather forecast, predicts solar production and household consumption for the next 36 hours. It picks up patterns that no fixed rule would capture: we work from home on Wednesdays, the cooking peak shifts by an hour at weekends, and in winter the panels lose output when the sun drops behind the neighbour's roof. Every week we compare its forecasts with what actually happened and use the biggest misses to sharpen its instructions.

**3. Plan.** Every afternoon, once the next day's quarter-hour prices are published, an optimiser calculates a schedule for each device for the next 36 hours, within hard constraints we set ourselves:

- the cars always have enough charge by 07:30;
- the indoor temperature stays within our comfort band;
- appliances such as the dishwasher are done by the next morning;
- grid demand stays below a 4 kW peak target wherever possible.

The plan is recalculated every 15 minutes with fresh measurements. If a cloud rolls in earlier than forecast, the plan simply adjusts.

**4. Act.** Home Assistant carries out the plan: it sets the charging current, shifts the heat pump setpoint so the house pre-heats during cheap or sunny hours, switches the battery between charging, holding and discharging, and starts appliances remotely.

{% include article-figure.html src="/assets/images/2026-11-30-energy/cockpit-today.webp" alt="Energiecockpit dashboard for 27 November 2026 showing the expected cost of €9.03 versus €11.52 without optimisation, a 4.0 kW peak, 6.4 kWh of solar, battery at 56%, a quarter-hour price chart with a planned grid-demand line, device schedules for the charger, heat pump, dishwasher and battery, and an AI-written explanation of the plan." caption="Our Energiecockpit dashboard (Dutch interface) at 14:45 on 27 November. The schedule lanes show what each device does; the panel on the right explains why, in plain language." %}

The same language model has a second job on the screen above: it turns each day's plan into a short, readable explanation. *Why did the battery charge at three in the morning?* The answer is on the dashboard. The model explains the plan; it does not make the decisions.

## The numbers: six months measured

You cannot measure what would have happened without optimisation, so we did the next best thing. We took our actual quarter-hour consumption and replayed it with the old behaviour (car charging on arrival, heat pump on its own thermostat, battery in standard mode) against the same prices and tariffs. That gives a fair "not optimised" reference. To do so, we reused the simulation engine we originally built for [SolarStash]({{ site.baseurl }}/projects/solarstash).

From June to November 2026:

| | Cost |
|---|---:|
| Not optimised (same consumption, old behaviour) | €829 |
| What our model predicted with optimisation | €551 |
| **What we actually paid** | **€573** |

That is **€257 saved in six months, or 31%**. Reality came out 3.9% above the model. The gap comes down to forecast errors (a grey week in October that the model expected to be sunny), a cold spell and a few evenings when we overrode the plan because we needed the car earlier. We are comfortable with that: a model you can check against reality is a model you can trust.

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-monthly-cost-en.webp" alt="Line chart of monthly electricity cost from June 2026 to May 2027. Measured optimised costs (June to November) closely follow the optimised projection and are well below the not-optimised projection. The gap widens in winter: €333 versus €240 in December." caption="Monthly cost including the capacity tariff. Solid line: measured. Dashed: projection with optimisation. Orange: projection without." %}

## The projection: a full year

Summer was the easy part: with plenty of sun, the panels and battery were already doing most of the work. The biggest gains come in winter, when the heat pump works hardest, the sun contributes little and evening prices peak. In December alone: €333 without optimisation, €240 with it.

Combining six measured months with six projected ones gives:

- **Not optimised:** €2,154 per year
- **Optimised:** €1,479 per year
- **Difference:** **€675 per year, or 31% less**

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-cumulative-en.webp" alt="Cumulative electricity cost over twelve months. The not-optimised line ends at €2,154 and the optimised line ends at €1,479, a difference of €675." caption="Running total over twelve months. Measured up to today, projected after that." %}

## The capacity tariff: the quiet winner

The largest single gain comes not from cheaper kilowatt-hours but from lower peaks. Without optimisation, our average monthly peak was **11.2 kW**, mostly because of the car. With optimisation it is **4.6 kW**, or 59% lower. That alone takes roughly €370 per year off the capacity tariff.

{% include article-figure.html src="/assets/images/2026-11-30-energy/chart-peaks-en.webp" alt="Bar chart of the highest quarter-hour grid demand per month. Without optimisation, peaks range from 7 to 14 kW. With optimisation they stay close to the 4 kW target, with autumn months around 6 kW." caption="Highest quarter-hour demand per month. The black line is our 4 kW target." %}

Two caveats. First, the autumn peaks (around 6 kW) are above our target: on cold evenings, cooking sometimes coincides with a heat-pump defrost cycle. The next version will briefly pause the heat pump during cooking. Second, Fluvius calculates the capacity tariff on the average of your monthly peaks over the past twelve months, so the full effect will only show on the bill after a year.

## What surprised us

- **Self-consumption barely changed.** It stayed at about 72%; the battery was already taking care of that. The savings come from *when* and *how hard* you draw from the grid, not in how much of your own solar power you use.
- **We use only slightly less energy.** Consumption fell by just under 4%, because standby equipment now switches off at night and the heating turns down more intelligently overnight. Optimisation is not about using less energy; it is about using it more wisely.
- **Nobody noticed.** The house stayed warm and the cars were charged every morning. The best automation is the kind you forget about.

{% include article-figure.html src="/assets/images/2026-11-30-energy/cockpit-year.webp" alt="Energiecockpit annual overview: €257 saved since June, €675 expected savings per year, average monthly peak 4.6 kW versus 11.2 kW, and reality 3.9% above the model, with a monthly cost chart and a table of measured months." caption="The annual overview in our dashboard compares every measured month with the model and with the not-optimised reference." %}

## What AI does, and what it does not

AI forecasts and explains. The decisions are made by an optimiser that works within limits we define, and anyone at home can override the plan with a single tap. If the internet connection drops, every device falls back to its own safe default behaviour. That is how we approach AI in general: useful where it adds value, within clear boundaries, and with a person always in control.

## Would this work for you?

That depends on two things: a dynamic or time-of-use contract, and at least one large load that can be shifted, such as an EV, a heat pump or a battery. Without flexibility there is little to optimise. On a fixed-price contract, the gain comes mainly from the capacity tariff.

Curious what it could mean for you? Download your quarter-hour data from Fluvius and [get in touch](mailto:{{ site.email }}). We are happy to go through it with you, and we will tell you just as plainly if it is *not* worth it.

*Figures: measured on our own installation from June to November 2026; December to May projected by replaying our own quarter-hour data at the same tariffs. Costs are variable electricity costs including network charges and VAT, plus the capacity tariff; fixed fees are excluded. Your results will depend on your consumption, installation and contract.*
