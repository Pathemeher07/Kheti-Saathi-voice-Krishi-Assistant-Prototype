# Kheti Saathi

**A lightweight, voice-first Krishi assistant prototype for Hindi- and Marathi-speaking farmers.**

## Overview & Problem Solved

Kheti Saathi provides a simple place to ask everyday farming questions by voice or text. Farmers can save a crop profile, track an estimated growth stage, view weather-informed spray and watering guidance, check mandi rates, and read basic fertilizer handling information.

The project is intentionally self-contained: a dependency-free Node.js server serves a browser UI and a small set of data endpoints on port `3000`. It needs no account, database, `.env` file, or secret API key to run. Farm details are stored in the browser rather than a server-side profile database.

## Key Features & Safety Guardrails

- **Farm profile:** Enter a crop, land area, and days since sowing by voice or text. Values are saved in `localStorage`; the crop-stage timeline and stage tip are calculated from the information provided. No farm values are prefilled.
- **Weather and field decisions:** Spray recommendations use forecast rain probability, wind speed, and temperature. Watering advice considers the rain forecast and shows the weather details. These are cautious prototype heuristics, not agronomic guarantees.
- **Mandi rates:** Rates and trends are clearly labelled `sample` when demonstration data is used. Sample values are illustrative, not current market quotations.
- **Input guidance:** General-use and safe-handling information is limited to **Urea, DAP, Potash, and SSP**. The app does not give exact doses or brand names. Always follow the product label and confirm with a local agriculture officer or Krishi Vigyan Kendra (KVK). Unknown items are referred to KVK.
- **Hindi and Marathi:** The interface supports both languages, with browser speech recognition and speech synthesis where available. Text answers remain available when voice features are unsupported.
- **Demo and hands-free mode:** A 60-second demo walks through example flows. “Hey Kheti Saathi” hands-free listening works only while the app page is open and the browser permits speech recognition.
- **Practical UI:** Responsive layout, day/night theme, keyboard focus styling, reduced-motion support, and Mukta typography.

## Architecture & Data Transparency (`live` vs `sample`)

The browser app (`public/index.html`, `public/style.css`, and `public/app.js`) renders the interface, manages voice and text interaction, saves farm details in `localStorage`, and requests data from `server.js`. The Node.js server serves static files and the `/api/weather` and `/api/mandi` endpoints on port `3000`.

| Data | Live source | Sample behavior |
| --- | --- | --- |
| Weather | Open-Meteo forecast, without an API key. The UI labels it live when available. | If the request fails or times out, `/api/weather` returns clearly labelled `sample` weather. |
| Mandi | data.gov.in modal prices when an optional `MANDI_API_KEY` is provided to the server environment. | With no key, or if the request fails, `/api/mandi` returns labelled sample rates and trends. The live feed does not provide the app’s weekly trend. |

No external AI service is used. The mandi key is optional, is read only by the server, and must never be placed in browser code. The app runs without it.

## Quick Start (Node.js & Docker Compose)

Open a terminal in the project root. No `.env` file, API key, or dependency installation is required.

### Node.js

Requires Node.js 18 or newer:

```sh
node --version
node server.js
```

Alternatively, run `npm start`. The server listens on port `3000` by default.

### Docker Compose

Requires Docker with the Compose plugin:

```sh
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000). To run in the background, add `-d`; stop that service with `docker compose down`.

## Project Structure & Future Scope

```text
.
├── server.js             # Static server and weather/mandi endpoints
├── package.json          # Node.js metadata and start script
├── Dockerfile
├── docker-compose.yml    # Publishes host port 3000
├── .env.example          # Optional settings reference; not required
└── public/
    ├── index.html        # App markup
    ├── style.css         # Responsive themes and components
    └── app.js            # UI, language, voice, farm profile, and advice
```

Practical next steps include adding focused automated tests for intent routing and voice fallbacks, making farm location configurable in the UI, expanding verified regional crop-stage guidance, and improving live mandi coverage and date transparency. Any expanded agronomy guidance should remain sourced and safety-reviewed.
