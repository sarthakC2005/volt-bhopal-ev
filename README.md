# VoltBhopal — India & Bhopal Smart EV Charging Grid (MP-04)

A zero-build, futuristic Single-Page Application (SPA) for discovering, reserving, navigating, and managing EV charging stations across **Bhopal, Madhya Pradesh, India**.

## Features
- **Authentication Starting Gate & Admin Access:** Login / Create Account gate (`#view-landing-auth`) with 1-click Demo EV Driver and direct Admin Panel access.
- **Interactive Bhopal EV Map (20 Stations):** Covers MP Nagar Zone-1, DB City Mall, Kolar Road, Chuna Bhatti, Arera Colony, Shahpura, Habibganj / Rani Kamalapati, ISBT, Hoshangabad Road, BHEL / Govindpura, New Market / TT Nagar, Lalghati, Raja Bhoj Airport, and Ayodhya Bypass.
- **3-Tier Resilient Mapping:** OpenStreetMap (dark-filtered) → Esri World Gray Canvas → Interactive Bhopal Cyber-Grid SVG fallback.
- **Near Me GPS & 1-Tap Navigation:** Haversine distance sorting, in-app route plotting with ETA HUD, and Google Maps turn-by-turn deep-linking.
- **Advance Slot Booking & VoltPay India Gateway:** Conflict-checked date/time slot locking, 5% Indian EV GST billing, Eco-Points discounts, and UPI / Card / NetBanking / VoltWallet checkout.
- **Issue Reporting & Admin Control Panel:** Report station/bay issues directly into the Admin Panel, toggle live station status/tariffs, deploy new Bhopal hubs, and track revenue KPIs.
- **Top EV Drivers Leaderboard:** Dynamic rankings by `kWh` charged, sessions, and `CO₂` saved (`0.82 kg/kWh`).
- **Cyber-Snake Arcade & VoltAI Assistant:** HTML5 Canvas Snake game synced to charging progress + India/MP-specific EV chatbot.

## Tech Stack
- **Frontend:** Semantic HTML5, CSS3 (Glassmorphism & Neon Tokens), Modular Vanilla ES6+ JavaScript (`defer` scripts)
- **Mapping & Geo:** Leaflet 1.9.4, OpenStreetMap, Esri REST Tiles, Browser Geolocation API
- **Persistence & Arcade:** `localStorage` reactive store (`VoltStore`) & HTML5 2D Canvas
- **Local Server:** PowerShell `System.Net.HttpListener` (`start-server.ps1`)

## Run Locally
Open `index.html` directly in your browser, or start the local server on Windows:
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\start-server.ps1
```
Then visit `http://localhost:8765/`.
