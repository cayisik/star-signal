# gods-eye-view — open-source spatial intelligence simulator that unifies real public signals (flights, ships, satellites, cameras, earthquakes, weather) in a single cockpit on a photorealistic 3D globe in the browser

**Repo:** https://github.com/bilawalsidhu/gods-eye-view · **Language:** JavaScript · **License:** MIT (code; GitHub API `NOASSERTION` — data/licenses are separate, see below)

## What does it do?
It looks like a spy satellite simulator, but the data is real: on a Cesium/WebGL-based 3D globe, you can click and track aircraft transponders, ship beacons (AIS), satellite orbital elements (TLE), public cameras, seismographs, weather, fires, rocket launches, and radio broadcasts on the same map. It runs locally in the browser with inspectable source code; each layer is a separate module, so you can add your own data source. It also includes voice querying ("ask the planet"), cockpit view, GLSL sensor views such as FLIR/NVG/CRT, Director Mode, and an MCP server that lets agents query the same live picture.

## Use cases
- Global awareness / OSINT exploration: browsing flights, ships, satellites, earthquakes, fires, storms, and public cameras on a single globe, clicking an object to track it
- Incident tracking: drawing a box around a fire to fetch Sentinel-2 imagery without API keys, scrubbing weather animations forward/backward on a timeline, monitoring transit/radio layers
- Presentations and demo recordings: cinematic camera tours with Director Mode, annotations/route overlays, and shareable scene URLs (serializing camera, layers, and tracked target)
- Working with agents: letting coding/research agents query the same live picture via MCP and add findings to a shared canvas
- Adding your own layer: each data source is a separate module; connecting an SDR/RF receiver to visualize detections on the globe, leveraging the 3D fleet models (125 procedural models)

## Pros
- Keyless startup: no account/API key required; launches with Esri satellite imagery + keyless terrain, falling back to OSM if Esri is unreachable — flights, military traffic, satellites, earthquakes, cameras, radio, and launches work without keys
- Rich live layers: 125 procedural 3D models, cockpit view (third-person + cockpit), FLIR/NVG/CRT/Noir modes, detection boxes, military HUD, and keyless weather with GFS/ECMWF wind and cyclone cones
- Local-first and extensible: code is MIT-licensed, each layer is a separate module; installation options include one-click via Pinokio (Windows/macOS/Linux), terminal (`npm run dev`, `http://localhost:4173`), or Docker Compose
- Agent/MCP-friendly: natural-language voice queries point the globe; the MCP server lets agents query the same picture
- Very active: launched in June 2026 and reached 69,875 stars in ~6 months, hit #1 on GitHub Trending; last commit yesterday, with CI and regular releases

## Cons
- **Data is not always "observation":** Traffic is simulated on real roads; CCTV camera poses and rocket trajectories are rough estimates. The README warns: data may be delayed, incomplete, modeled, or inaccurate; do not use for flight/maritime navigation, emergency response, or safety-critical decisions—verify from authoritative sources
- **Pre-1.0 and fast-moving:** v0.4.0 (December 2026) is still immature; issue numbers have reached the 2,400s with 423 open issues, carrying a high risk of breaking flows (older versions ran with empty layers due to OSM Overpass rejections)
- **Split licensing:** The code is MIT, but bundled/third-party data is not MIT — which is why GitHub reports `NOASSERTION`. E.g., TeleGeography submarine cable data is CC BY-NC-SA 3.0 (no commercial use), OSM derivatives are ODbL 1.0; commercial use requires stripping out those data files
- **Dependent on external feeds:** Some layers break when third-party services shut down (e.g., an open issue to replace AISStream before its December 31, 2026 shutdown); an independent review noted a camera health-check case where "HTTP 200 returned an image, but with no content / test card"
- **Client performance depends on the browser:** A user reporting stutter in Pinokio's embedded view noted smooth performance when opening the same server in an external hardware-accelerated browser (issue #365); the root cause is the embedded browser, not a hardware requirement
- **Commercial key complexity and sharing risk:** Photorealistic 3D requires a Cesium ion token (personal/non-commercial) or a paid Google Maps key; if you expand sampling, Provider Settings also expose keys externally — read the README security notes and set `.env` manually

## Repo health
- **Live (2026-12-22):** Stars: **69,938** · Forks: **13,942** · Open issues/PRs: **420** · Last commit: **2026-12-22** · Latest release: **v0.4.0** (2026-12-04) · Last push: 2026-12-22 · Archived: no
- Assessment: **active** — Last commit and last push today (2026-12-22), latest release 18 days ago (v0.4.0, 2026-12-04); at ~6 months since launch, very high-paced activity continues with 69,938 stars.

## Best practices
- **One-click setup:** Install via Pinokio 8.2+ → launch. If the globe stutters in the embedded window, copy the server URL and open it in a normal (GPU-accelerated) browser (the workaround in issue #365)
- **Terminal path:** Node.js 24.x (24.14.0 or later; 24.22.1+ includes security fixes) → `npm ci && npm run doctor && npm run dev` → `http://localhost:4173`. Start with keyless Esri/OSM; if you want photorealistic 3D, add a Cesium ion token or Google key from the POWER UP panel
- **When taking OSINT notes:** Record source + timestamp in your notes. Do not conflate simulated/estimated layers (traffic simulation, camera poses, rocket trajectories) with real telemetry in the same sentence; verify important claims from authoritative sources
- **Shareable scene:** Serialize the target you are tracking into a URL in one click and send it to someone else; the live target is a handoff, not a "bookmark." Anyone opening the link sees the same layers
- **With agents:** Connect the MCP server to your agent's context; let the agent query the globe and add findings to the Director canvas. Keep in mind that local MCP and ChatGPT OAuth voice are unavailable under Docker (voice requires an OpenAI key)

## Alternatives
- **CesiumJS** — if you want to build this kind of globe yourself as a library rather than a pre-packaged feed bundle
- **Kepler.gl** — if exploring your own geospatial datasets is your primary job (rather than built-in live feeds)
- **NASA Worldview** — if you want scientific satellite imagery focus without an intelligence cockpit UI
- **Flightradar24 / ADS-B Exchange** — if aircraft tracking alone is enough; Flightradar24 is closed/freemium, whereas this is multi-layered and self-hosted
- **Windy** — if you only want a weather globe and don't need the rest of the OSINT layers
- **Google Earth** — if a pretty globe is enough; lacks live OSINT layers (transponders, AIS, camera networks)

## Verdict summary
- ✅ **Use:** If you want to monitor public flight/ship/satellite/camera/earthquake/weather feeds on a single explorable globe, record presentation/demo tours, let agents query the live picture via MCP, or inspect each layer as a separate module to add your own source; and if keyless local startup and very active development matter to you.
- ❌ **Skip:** As a sole source for navigation, emergency response, medical/investment, or safety-critical decisions; if you plan to embed bundled data into a commercial product assuming it is MIT-licensed (TeleGeography data is non-commercial CC BY-NC-SA, and ODbL terms apply); if you need a stable API or long-term feed guarantees in a pre-1.0 project; or if smooth 3D performance in a GPU-less/embedded browser is mandatory.
