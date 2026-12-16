# FlowSight AI • Scenario Explorer

**Mahipal Reddy Pidugu** · Progressive web app (PWA)

Select an hour, day type, weather and road demand. The app updates the score and lists the points contributed by each choice. The mint bar marks the selected hour. The other bars show how the same scenario would score if only the hour changed. On a phone, press **Calculate score** to move to the result.

The app runs a fixed scoring rule in your browser. It collects no location data and makes no requests to traffic services. It is an academic simulation, unsuitable for navigation.

## Run and install

Open index.html directly for the calculator. For installation and offline caching, serve this folder over HTTPS or run the following command inside it with Python 3 installed.

    python -m http.server 8000

Open http://localhost:8000/ on the same computer. On a phone, use the HTTPS deployment. In a supported browser choose Install app or Add to Home Screen. Allow the first online load to finish, reopen the app and test a reload with networking disabled.

## What changed from the project webpage

- The calculator is the main screen, with automatic updates and a mobile layout.
- The breakdown explains the starting value, peak period, day, weather, road demand and any adjustment needed to stay within 5–95.
- The 24 bars use the same calculation as the selected hour.
- The manifest provides a name, icons and standalone display mode. The service worker caches the app files for offline fallback. Increase the cache version in sw.js when revising the offline files.

## Check the conversion

The JavaScript scores matched the original webpage across all 432 combinations of 24 hours, 2 day types, 3 weather choices and 3 road demand settings. This comparison checks implementation consistency only. It does not validate predictions against real traffic.

| Hour | Day | Weather | Demand | Expected score |
| --- | --- | --- | --- | --- |
| 08 | Weekday | Clear | Normal | 57 · Moderate |
| 12 | Weekend | Clear | Quiet | 5 · Low |
| 17 | Weekday | Severe | Busy | 93 · High |
