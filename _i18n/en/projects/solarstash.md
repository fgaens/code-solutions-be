## Would a home battery pay for itself?

How much of your surplus solar power could you store? What size battery would you need? Your annual electricity bill alone can’t tell you.

We built SolarStash to help households in Flanders compare their options. The prototype uses meter readings taken every 15 minutes to estimate the costs and savings for each scenario.

## From meter data to a useful comparison

- **Import and inspect.** Read Fluvius CSV exports, identify gaps in the data, and explore how much electricity you draw from the grid and how much you feed back over time.
- **Compare scenarios.** Model battery behaviour, energy losses, power limits, tariff structures, and capacity-tariff effects.
- **Understand the trade-offs.** Compare projected savings, payback, net present value, and different battery capacities. You can also try adding solar panels, with or without a battery.

You can see the assumptions alongside the results, including when none of the batteries would pay for themselves.

## Engineering behind the interface

A React and TypeScript frontend presents charts and configurable analyses. The Java and Spring Boot backend processes time-series data, runs interval-by-interval simulations, and stores the results in PostgreSQL. The simulation engine is separated from data loading so its calculations can be tested independently.

The screens below come from the actual application, using a synthetic year of household data. SolarStash is presented here as a software project, not a financial recommendation or a production energy-management service.
