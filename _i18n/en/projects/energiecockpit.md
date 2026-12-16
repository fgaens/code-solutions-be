## Getting smart devices to work together

Solar panels, a home battery, a heat pump and an EV charger are each "smart" in isolation, but none of them knows what the others are doing. On a dynamic contract with quarter-hour prices and a capacity tariff, that lack of coordination is expensive.

We built Energiecockpit for our home office at Code Solutions. Every 15 minutes it updates a single schedule for all our devices, using the hardware we already had.

## How it works

- **Measure.** Home Assistant collects live readings from a CT clamp on the mains cable, the inverter and battery via Modbus, the charger via OCPP and the heat pump via its local interface.
- **Forecast.** A large language model (LLM), given our historical 15-minute readings and the weather forecast, predicts solar production and consumption for the next 36 hours.
- **Plan.** An optimiser combines those forecasts with the next day's quarter-hour prices and our priorities. We want the cars charged by 07:30 and the house to stay comfortable. We aim to keep peak demand at or below 4 kW. The plan is recalculated every 15 minutes.
- **Act and explain.** Home Assistant controls the devices, and the same language model writes a short daily explanation of the plan. The optimiser makes the scheduling decisions.

## Results

From June to November 2026 we paid €573 for electricity. We estimate we would have paid €829 without the system. That’s a saving of 31%. Our actual bill was within 4% of the model’s forecast. Our average monthly peak fell from 11.2 kW to 4.6 kW, and we expect to save about €675 over a full year.

The full story, with all the charts, is in our blog post [How automation and AI cut our electricity bill by 31%]({{ site.baseurl }}/blog/energy-automation-ai). The "not optimised" reference replays our own consumption with the old device behaviour, using the simulation engine from [SolarStash]({{ site.baseurl }}/projects/solarstash).
