## Smart devices, coordinated

Solar panels, a home battery, a heat pump and an EV charger are each "smart" in isolation, but none of them knows what the others are doing. On a dynamic contract with quarter-hour prices and a capacity tariff, that lack of coordination is expensive.

Energiecockpit is our own energy-management system for the Code Solutions office. It plans all devices together, every quarter hour, without any new hardware.

## How it works

- **Measure.** Live data from a CT measurement clamp on the incoming mains, the inverter and battery over Modbus, the charger over OCPP and the heat pump's local interface, all brought together in Home Assistant.
- **Forecast.** A large language model (LLM), given our own quarter-hour history and the weather forecast, predicts solar production and consumption for the next 36 hours.
- **Plan.** An optimiser combines those forecasts with the next day's quarter-hour prices and hard constraints: the cars are charged by 07:30, the house stays comfortable, and grid demand stays below a 4 kW peak target. The plan is recalculated every 15 minutes.
- **Act and explain.** Home Assistant controls the devices, and the same language model writes a short daily explanation of the plan. The model explains; it does not decide.

## Results

From June to November 2026 we paid €573 instead of €829: a saving of 31%, and within 4% of the model's prediction. Projected over a full year, that is about €675 less, with the average monthly peak falling from 11.2 kW to 4.6 kW.

The full story, with all the charts, is in our blog post [How automation and AI cut our electricity bill by 31%]({{ site.baseurl }}/blog/energy-automation-ai). The "not optimised" reference replays our own consumption with the old device behaviour, using the simulation engine from [SolarStash]({{ site.baseurl }}/projects/solarstash).
