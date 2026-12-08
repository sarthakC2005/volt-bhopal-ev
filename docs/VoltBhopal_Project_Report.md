## ABSTRACT

India's transition toward electric mobility has accelerated rapidly under national initiatives such as PM E-DRIVE and state-level incentives in Madhya Pradesh. However, electric vehicle (EV) drivers in Tier-2 smart cities like **Bhopal (MP-04)** continue to face fragmented charging discovery across disparate Charge Point Operators (CPOs) such as Statiq, Tata Power EZ Charge, Jio-bp pulse, ChargeOon, Evdoq, ChargeZone, and Ather Grid. Drivers frequently encounter uncertainty regarding real-time connector availability, connector compatibility (`CCS2`, `Type 2`, `CHAdeMO`, `Bharat DC-001`, `Ather Grid`), lack of advance slot reservation, absence of localized fault-reporting loops, and idle waiting periods during 30–60 minute DC fast-charging sessions.

**VoltBhopal** is a modern, futuristic, zero-build Single-Page Application (SPA) engineered to unify Bhopal's urban EV charging infrastructure under a single cohesive platform. The system opens with a dedicated **Authentication & Information Gate** (`#view-landing-auth`) introducing the platform and offering both driver login/registration and direct **Admin Panel** access. Once authenticated, the full platform unlocks across six integrated modules:

1. **Interactive Bhopal Map & Near-Me Finder (`VoltMap`):** A dark-mode Leaflet.js geospatial interface covering **20 charging stations** spanning MP Nagar Zone-1, DB City Mall, Kolar Road, Chuna Bhatti, Arera Colony, Shahpura, Habibganj/Rani Kamalapati, ISBT, Hoshangabad Road, BHEL/Govindpura, New Market/TT Nagar, Lalghati, Raja Bhoj Airport, and Ayodhya Bypass—complete with Haversine GPS distance sorting, multi-provider tile fallback (CartoDB DarkMatter → OpenStreetMap dark filter → interactive SVG Bhopal Cyber-Grid), and 1-tap Google Maps navigation.
2. **Advance & Instant Slot Reservation + VoltPay India Gateway (`VoltBooking`):** Enables date/time slot locking with double-booking conflict prevention, itemized **5% Indian EV GST** billing, Eco-Points redemption, and multi-rail checkout (UPI QR/ID, Cards, NetBanking, VoltWallet) producing digital transaction receipts.
3. **Fault Reporting & Grid Control Center (`VoltAdmin`):** Allows any driver to report charger hardware/grid/bay-blocking issues directly from any station card or map popup, routing tickets immediately into an Admin Control Panel featuring live KPIs, station status/tariff overrides, new hub deployment, and ticket resolution.
4. **Community Drivers Leaderboard (`VoltApp`):** Ranks EV drivers by cumulative kilowatt-hours (`kWh`) charged, sessions completed, and estimated `CO₂` emissions prevented (`0.82 kg/kWh`), updating dynamically after each confirmed booking.
5. **Cyber-Snake Charge & Play Arcade (`VoltSnake`):** An HTML5 2D Canvas arcade game synced with a live vehicle battery charging progress HUD, awarding bonus Volt Eco-Points at score milestones.
6. **India-Specific EV AI Assistant (`VoltChatbot`):** An intent-driven assistant querying live Bhopal station state alongside India and Madhya Pradesh policy, tariff, connector, and highway corridor knowledge (e.g., Bhopal–Indore, Bhopal–Ujjain, Bhopal–Sanchi).

Implemented across **11 modular source files totaling 5,174 lines of code**, VoltBhopal demonstrates how high-reliability reactive state management (`VoltStore` backed by `localStorage`), resilient client-side geospatial engineering, and clean futuristic UI design can operate seamlessly both over local HTTP (`start-server.ps1`) and directly from the filesystem without build tooling.

---

## TABLE OF CONTENTS

- **Front Matter:** Abstract (Page 6), Table of Contents, List of Figures, List of Tables, List of Abbreviations
- **Chapter 1:** Introduction & Domain Context
- **Chapter 2:** Literature Review & Indian EV Market Analysis
- **Chapter 3:** System Requirements & Feasibility Study
- **Chapter 4:** Technology Stack & Architectural Design
- **Chapter 5:** Data Modeling, Schemas & Bhopal Station Directory
- **Chapter 6:** Detailed Module Design, Algorithms & Code Walkthrough
- **Chapter 7:** User Interface Design & Cyber-EV Design System
- **Chapter 8:** Implementation Metrics, Testing & Verification
- **Chapter 9:** Security, Limitations & Future Enhancements
- **Chapter 10:** Program Outcomes (PO), Program Specific Outcomes (PSO) & CO–PO–PSO Mapping
- **Chapter 11:** Conclusion & References
- **Appendix A:** Core Source Code & Configuration Reference

---

## LIST OF FIGURES

- **Figure 4.1:** VoltBhopal High-Level Modular System Architecture
- **Figure 4.2:** Production Cloud & OCPP 2.0.1 Scaling Architecture
- **Figure 5.1:** Entity-Relationship & Client State Schema (`volt_bhopal_state_v1`)
- **Figure 6.1:** Starting Auth Gate & Role-Based Routing Sequence Diagram
- **Figure 6.2:** Multi-Stage Map Initialization & Tile Fallback Flowchart (`CartoDB → OSM → SVG`)
- **Figure 6.3:** Slot Reservation, Conflict Detection & VoltPay India Checkout Flow
- **Figure 7.1:** VoltBhopal View Hierarchy & Responsive Layout Wireframe

---

## LIST OF TABLES

- **Table 2.1:** Comparative Analysis of Indian EV Charging Platforms vs. VoltBhopal
- **Table 2.2:** EV Connector Standards Prevalent in India & Bhopal
- **Table 3.1:** Functional Requirements Specification (`FR-01` to `FR-15`)
- **Table 3.2:** Non-Functional Requirements Specification (`NFR-01` to `NFR-08`)
- **Table 4.1:** Complete Technology Stack Breakdown
- **Table 5.1:** `Station` & `Connector` Entity Data Dictionary
- **Table 5.2:** `User`, `Booking`, `Issue` & `LeaderboardEntry` Data Dictionary
- **Table 5.3:** Complete Directory of 20 Bhopal EV Charging Stations (`bpl-01` to `bpl-20`)
- **Table 6.1:** VoltAI Intent Recognition Categories & Live Data Bindings
- **Table 7.1:** Cyber-EV CSS Design System Tokens
- **Table 8.1:** Project Codebase File Inventory, Line Counts & Byte Sizes
- **Table 8.2:** Comprehensive System Test Case Matrix (`TC-01` to `TC-22`)
- **Table 10.1:** Program Outcomes (`PO1`–`PO12`) Mapping & Justification
- **Table 10.2:** Program Specific Outcomes (`PSO1`–`PSO3`) Alignment
- **Table 10.3:** CO–PO–PSO Correlation Matrix

---

## LIST OF ABBREVIATIONS

| Abbreviation | Full Expansion | Context in VoltBhopal |
| :--- | :--- | :--- |
| **AC / DC** | Alternating Current / Direct Current | Slow/moderate AC (3.3–22 kW) vs. Fast DC (30–120 kW) charging |
| **API** | Application Programming Interface | Browser Geolocation, DOM, Canvas, Leaflet APIs |
| **BHEL** | Bharat Heavy Electricals Limited | Major industrial & residential zone in East Bhopal (`462023`) |
| **CCS2** | Combined Charging System Type 2 | Standard Indian DC fast-charging connector for 4W EVs |
| **CPO** | Charge Point Operator | Operators such as Statiq, Tata Power, Jio-bp, ChargeOon, Evdoq |
| **CSS3** | Cascading Style Sheets Level 3 | Design tokens, glassmorphism, dark-mode tile filters |
| **DB Mall** | Dainik Bhaskar City Mall | Central commercial charging landmark in Arera Hills, Bhopal |
| **DISCOM** | Distribution Company | State power utility (e.g., MPMKVVCL in Central MP) |
| **DOM** | Document Object Model | Programmatic UI updates and modal/view switching |
| **EV** | Electric Vehicle | 2-Wheeler and 4-Wheeler battery electric vehicles |
| **GST** | Goods and Services Tax | 5% concessional tax rate applied to EV charging in India |
| **HUD** | Heads-Up Display | Floating route navigation bar and Snake charging telemetry |
| **IIFE** | Immediately Invoked Function Expression | Encapsulated module pattern (`window.VoltMap`, etc.) |
| **ISBT** | Inter-State Bus Terminal | Major Habibganj transit hub in Bhopal |
| **kW / kWh** | Kilowatt / Kilowatt-hour | Charger power rating (kW) vs. energy dispensed (kWh) |
| **LECCS** | Light Electric Combined Charging System | Indian BIS standard for light electric 2W/3W fast charging |
| **MLCP** | Multi-Level Car Parking | MP Nagar Zone-1 multi-level EV charging hub |
| **MP-04** | Madhya Pradesh RTO Code 04 (Bhopal) | Regional vehicle registration & city identifier |
| **NH-46 / NH-12** | National Highway 46 / 12 | Hoshangabad Road / Narmadapuram highway corridor |
| **NLP** | Natural Language Processing | Keyword/intent matching inside `VoltChatbot` |
| **OCPP** | Open Charge Point Protocol | Industry standard protocol between chargers and CSMS |
| **PM E-DRIVE** | PM Electric Drive Revolution in Innovative Vehicle Enhancement | National Indian EV incentive & charging infrastructure scheme |
| **RTO** | Regional Transport Office | Authority managing EV road tax & registration waivers |
| **SOC** | State of Charge | Battery percentage (`%`) displayed in Charge & Play HUD |
| **SPA** | Single-Page Application | Client-side view switching without full page reloads |
| **UPI** | Unified Payments Interface | Instant Indian mobile payment rail (`@okicici`, `@ybl`, QR) |

---

## CHAPTER 1: INTRODUCTION & DOMAIN CONTEXT

### 1.1 Overview of Electric Mobility in India & Madhya Pradesh
India stands at a transformative inflection point in personal and commercial road transportation. Driven by rising urban air-quality concerns, volatile fossil fuel import costs, and ambitious national decarbonization targets, electric vehicle adoption across Indian metropolitan and Tier-2 cities has grown exponentially between 2022 and 2026. Compact electric SUVs and hatchbacks such as the **Tata Nexon.ev**, **Tata Punch.ev**, **Tata Tiago.ev**, **MG ZS EV**, **MG Windsor EV**, **Mahindra XUV400**, **Mahindra BE 6**, **Hyundai Creta Electric**, and **BYD Atto 3**—alongside high-volume electric two-wheelers including the **Ather 450X** and **Ola S1 Pro**—have moved electric mobility into the mainstream Indian household.

Madhya Pradesh, centrally positioned along major national logistics and passenger corridors, has actively promoted electric vehicle adoption through state-level EV policies offering road tax and registration exemptions, dedicated EV tariff structures from distribution companies (DISCOMs such as MPMKVVCL), and municipal Smart City charging deployments. **Bhopal (RTO Code MP-04)**, the capital city of Madhya Pradesh, serves as both an administrative hub and a critical transit node connecting **Indore**, **Ujjain**, **Sanchi**, **Pachmarhi**, and **Jabalpur**.

### 1.2 Bhopal (MP-04) EV Charging Landscape & Geographic Corridors
Unlike compact grid-planned cities, Bhopal features distinctive topography shaped by **Bhojtal (Upper Lake)**, **Shahpura Lake**, **Arera Hills**, and sprawling residential-industrial corridors. Consequently, EV charging demand in Bhopal clusters along six primary urban corridors:

1. **Central Commercial Core (MP Nagar Zone-1, Arera Hills & DB City Mall):** High daily footfall from offices, coaching institutes, malls, and multiplexes drives continuous daytime demand for both 60 kW DC fast chargers and 7.4–22 kW AC destination chargers (`Statiq MLCP`, `Evdoq DB City Mall`, `ChargeOon`, `Ecoplug`).
2. **Habibganj / Rani Kamalapati Railway & ISBT Axis:** Inter-city rail travelers, app-based EV fleet cabs, and commuters rely on high-uptime transit hubs near **Chetak Bridge**, **Bansal Plaza**, and **ISBT Habibganj**.
3. **Southern Residential & Retail Belts (Arera Colony, Shahpura & Kolar Road):** Rapidly growing residential clusters along **Kolar Road (Sarvadharm Square, Chuna Bhatti)**, **Shahpura Lakefront**, and **Arera Colony E-6** require accessible 24×7 neighborhood AC and fast DC charging.
4. **Hoshangabad Road / Narmadapuram Corridor (NH-46):** Spanning **Bawadiya Kalan**, **Gulmohar / Rohit Nagar**, and **Misrod**, this arterial highway handles heavy outbound EV traffic toward Hoshangabad and Pachmarhi and hosts high-power **120 kW Jio-bp pulse** and **Tata Power** chargers.
5. **BHEL / Govindpura Industrial & Eastern Bypass Axis:** Serving industrial commuters, dealership hubs along **JK Road**, and transit travelers along **Ayodhya Bypass Road**.
6. **Western & Airport Corridor (New Market / TT Nagar, Lalghati & Raja Bhoj Airport):** Essential for West Bhopal shoppers near **New Market / Bhadbhada Road**, airport transfers in **Bairagarh / Laukhedi**, and drivers departing toward **Indore** and **Ujjain** via **Lalghati VIP Road**.

### 1.3 Problem Statement & Existing Fragmentation Challenges
Despite the expanding physical presence of EV chargers across Bhopal, the digital driver experience remains fragmented and frustrating due to five core gaps:

- **Multi-Network Fragmentation:** Chargers across Bhopal are operated by at least eight independent CPOs (`Statiq`, `Tata Power EZ Charge`, `Jio-bp pulse`, `Evdoq`, `ChargeOon`, `ChargeZone`, `BPCL eDrive`, `Terra Charge`). Drivers must install and maintain separate apps and wallets for each operator.
- **Unpredictable Bay Availability & Queueing:** Arriving at a 60 kW charger in MP Nagar or DB Mall only to find all CCS2 guns occupied—or blocked by an internal combustion engine (ICE) vehicle—wastes 30–60 minutes of travel time.
- **Lack of Advance Slot Locking:** Most Indian public chargers operate purely on a walk-in basis, offering no mechanism to reserve a specific connector at a scheduled time window ahead of an office meeting or highway departure.
- **Slow Fault Feedback Loops:** Broken connectors, local power outages, or QR scanner failures often go unreported or take days to surface in operator dashboards, causing repeated failed trips for subsequent drivers.
- **Idle Charging Wait Times & Information Gaps:** Even with 60 kW DC fast charging, topping up from 20% to 80% takes 25–45 minutes. Drivers lack integrated entertainment during waiting periods as well as localized answers regarding Indian EV tariffs, MP RTO policies, and Bhopal-origin highway range planning.

### 1.4 Project Objectives & Scope
**VoltBhopal** was conceived and engineered to solve these real-world problems through the following concrete objectives:

1. **Unified Bhopal EV Station Aggregator:** Catalog **20 charging hubs** spanning all major Bhopal zones with accurate coordinates, Indian postal addresses (`462003`–`462047`), connector inventories, kW ratings, and tariffs (`₹/kWh`).
2. **Authentication-First Starting Gate with Admin Access:** Present a clean entry gate (`#view-landing-auth`) providing concise webapp context, driver login/signup, and a dedicated **Admin Panel** entry option, unlocking the full multi-module workspace only upon authentication.
3. **Interactive Map, Near-Me GPS & 1-Tap Navigation:** Provide a dark futuristic Leaflet map with automatic tile fallback to a Bhopal Cyber-Grid vector view, Haversine GPS sorting (`Near Me` + simulated Bhopal GPS), and per-station navigation plotting both in-app routes and Google Maps directions.
4. **Advance Slot Reservation & Indian Payment Gateway:** Build conflict-checked date/time slot reservations alongside instant charging, integrated with **VoltPay India** (UPI QR/ID, Cards, NetBanking, VoltWallet, Eco-Points discounts, and 5% EV GST invoicing).
5. **Closed-Loop Issue Reporting & Admin Control Center:** Equip every station with a **Report Issue** workflow synced directly to an Admin Panel capable of toggling station operational status, updating tariffs, deploying new Bhopal stations, and triaging fault tickets.
6. **Driver Engagement & Localization:** Integrate a live **Top EV Drivers Leaderboard**, a **Cyber-Snake** canvas arcade game tied to charging telemetry and Eco-Points, and **VoltAI**, an India/Bhopal-specific EV chatbot.

### 1.5 Target User Personas
- **Daily Urban EV Commuter (Bhopal Resident):** Drives a Tata Tiago.ev, Punch.ev, or Nexon.ev between Arera Colony, MP Nagar, and BHEL; uses **Near Me** and advance evening slot reservations.
- **Two-Wheeler City Rider:** Rides an Ather 450X or Ola S1 Pro around New Market, TT Nagar, or MP Nagar; filters specifically for **Ather Grid** or affordable AC hubs.
- **Highway & Airport Traveler:** Travels between Raja Bhoj Airport, Rani Kamalapati Station, or exits toward Indore/Ujjain; relies on **120 kW** fast chargers, route ETAs, and VoltAI highway range tips.
- **CPO / Grid Operations Administrator:** Monitors city-wide grid health, resolves blocked-bay or outage tickets, updates pricing, and provisions new Bhopal charging hubs.

---

## CHAPTER 2: LITERATURE REVIEW & INDIAN EV MARKET ANALYSIS

### 2.1 Existing Charging Platforms in India
A review of prominent EV charging discovery and booking platforms operating in Madhya Pradesh and across India highlights distinct strengths and gaps:

- **Tata Power EZ Charge:** Extensive network of 30–60 kW CCS2 and CHAdeMO chargers across dealerships and commercial properties (e.g., Govindpura JK Road, Gulmohar). Strong hardware reliability, but strictly locked to Tata Power-managed nodes.
- **Statiq:** Broad multi-city aggregator strong in MP Nagar MLCP, Shahpura, and highway outlets. Provides wallet-based payments and station status, though lacks integrated driver leaderboards, idle-time entertainment, or localized AI policy guidance.
- **Jio-bp pulse:** High-power 60–120 kW ultra-fast hubs (such as Bawadiya Kalan / Salaiya) paired with convenience retail, focused on proprietary stations.
- **PlugShare:** Crowdsourced global station map with user check-ins and photos across Bhopal, yet offers no unified slot reservation, Indian UPI payment gateway, or admin issue-resolution workflow.

### 2.2 Comparative Feature Matrix

| Platform / Feature | Tata Power EZ | Statiq | PlugShare | **VoltBhopal (Proposed)** |
| :--- | :---: | :---: | :---: | :---: |
| **Multi-Operator Bhopal Coverage** | Single CPO | Partial | Crowdsourced | **Yes (20 Unified Bhopal Hubs)** |
| **Interactive Map + Offline Vector Fallback** | No | No | No | **Yes (CartoDB + OSM + SVG Grid)** |
| **Near-Me GPS Distance Sorting** | Yes | Yes | Yes | **Yes (Haversine + Sim GPS)** |
| **Advance Date/Time Slot Reservation** | Limited | Limited | No | **Yes (Conflict-Checked)** |
| **Indian UPI / Card / Wallet Gateway + 5% GST** | Wallet/UPI | Wallet/UPI | No | **Yes (4 Rails + Eco-Points)** |
| **1-Tap Google Maps + In-App Route HUD** | External only | External only | External only | **Yes (Dual Mode)** |
| **Station Issue Reporting to Admin** | Support ticket | Support ticket | Comment only | **Yes (Live Admin Triage)** |
| **Driver Leaderboard & CO₂ Impact** | No | No | No | **Yes (Dynamic Podium & Table)** |
| **In-Charge Entertainment (Snake Arcade)** | No | No | No | **Yes (Cyber-Snake + Telemetry)** |
| **India & MP-Specific EV AI Chatbot** | No | No | No | **Yes (VoltAI Live Grid + Policy)** |
| **Built-in Admin Control Panel** | Separate Portal | Separate Portal | No | **Yes (Integrated Role View)** |

*Table 2.1: Comparative Analysis of Indian EV Charging Platforms vs. VoltBhopal.*

### 2.3 Indian EV Policy Framework & Madhya Pradesh Context
VoltBhopal incorporates domain rules directly aligned with Indian EV taxation and policy realities:
- **5% Concessional GST:** Under India's GST Council framework, electric vehicles and EV charging station services fall under the **5% GST slab** (compared to 18% standard services or 28%+ cess on petrol/diesel vehicles). VoltBhopal computes `Math.round(subtotal * 0.05)` transparently on every booking preview and payment receipt.
- **PM E-DRIVE Scheme:** India's national flagship EV demand and charging infrastructure scheme accelerates deployment of public fast chargers along urban hubs and highways, reinforcing the need for unified city dashboards.
- **Madhya Pradesh EV Policy & DISCOM Tariffs:** Madhya Pradesh provides RTO road-tax and registration incentives for eligible EV classes (registered under codes such as `MP-04` in Bhopal) and dedicated electricity metering tariffs for EV charging infrastructure. Across Bhopal's commercial hubs, AC tariffs typically range from **₹12–₹14/kWh** while high-speed 60–120 kW DC chargers range from **₹15–₹19/kWh**.

### 2.4 EV Connector Standards Prevalent in India & Bhopal

| Connector Type | Current / Voltage | Typical Power in Bhopal | Compatible Indian Vehicles |
| :--- | :--- | :--- | :--- |
| **CCS2 (IEC 62196-3)** | High-Voltage DC | 30 kW, 50 kW, 60 kW, 120 kW | Tata Nexon.ev, Punch.ev, Tiago.ev, MG ZS EV, Windsor EV, Mahindra BE 6, XUV400, BYD Atto 3, Hyundai Creta EV |
| **Type 2 (IEC 62196-2)** | Single / Three-Phase AC | 7.4 kW, 22 kW | All Indian 4W EVs (onboard AC charger) & select scooters |
| **CHAdeMO** | DC Fast | 50 kW | Legacy Nissan Leaf, select Mitsubishi/early fleet models |
| **Bharat DC-001 (GB/T)** | Low-Voltage DC (48–72V) | 15 kW | Early fleet EVs (Tata Tigor EV fleet, Mahindra e-Verito) |
| **Ather Grid / 15A Socket** | AC / Proprietary 2W DC | 3.3 kW | Ather 450X, Ola S1 Pro, TVS iQube, Bajaj Chetak |

*Table 2.2: EV Connector Standards Prevalent in India & Bhopal.*

---

## CHAPTER 3: SYSTEM REQUIREMENTS & FEASIBILITY STUDY

### 3.1 Functional Requirements Specification

| Req ID | Module | Requirement Description | Verification Anchor |
| :--- | :--- | :--- | :--- |
| **FR-01** | Auth Starting Gate | Unauthenticated visitors see only the Starting Gate (`#view-landing-auth`) with platform summary, Login/Signup form, Demo Driver button, and Admin Panel option. | `syncAuthVisibility()`, `navigate()` |
| **FR-02** | Post-Login Unlock | Upon successful authentication, reveal full navigation (`Home`, `Map & Book`, `Leaderboard`, `Charge & Play`, `EV AI Chat`, `Admin Panel`), `My Bookings`, and floating AI launcher. | `completeLogin()` in `app.js` |
| **FR-03** | Bhopal Hub Directory | Store and render 20 Bhopal charging stations with full Indian postal addresses, coordinates, network, tariff, kW power, connectors, and amenities. | `VOLT_DATA.STATIONS` in `data.js` |
| **FR-04** | Real-Time Status | Display live per-station (`available`, `busy`, `maintenance`) and per-connector (`free/total`) status updated via telemetry tick and admin overrides. | `tickTelemetry()`, `updateStation()` |
| **FR-05** | Interactive Map | Render Bhopal map via Leaflet (`CartoDB Dark` → `OSM Dark` → `SVG Cyber-Grid` fallback) with color-coded markers, popups, and manual layer toggle. | `VoltMap.init()`, `attachTileLayer()` |
| **FR-06** | Near Me GPS | Detect browser geolocation (or anchor to Bhopal Central / Simulated Bhopal GPS) and sort stations nearest-first using Haversine distance (`km`). | `findNearMe()`, `calcDistanceKm()` |
| **FR-07** | Station Navigation | Every station provides a **Navigate** action that plots an in-app route line + ETA HUD and provides a deep link to Google Maps turn-by-turn directions. | `navigateToStation()` in `map.js` |
| **FR-08** | Advance & Instant Booking | Allow users to schedule advance date/time slots or lock an immediate bay, preventing double-booking conflicts on identical station/date/slot/connector tuples. | `handleBookingSubmit()` in `booking.js` |
| **FR-09** | Payment Gateway | Simulate Indian checkout via UPI (QR + ID validation), Card, NetBanking, and VoltWallet with optional 50 Eco-Points (`₹25`) redemption and 5% GST receipt. | `processPayment()` in `booking.js` |
| **FR-10** | Issue Reporting | Provide a **Report Issue** modal on every station to submit category, severity, and details into `VoltStore.issues`. | `openIssueModal()`, `handleIssueSubmit()` |
| **FR-11** | Driver Leaderboard | Rank drivers by `kWh` charged, sessions, and `CO₂` saved (`0.82 kg/kWh`) with podium top-3 and filter pills (`All Time`, `Bhopal Legends`, `This Month`). | `renderLeaderboard()` in `app.js` |
| **FR-12** | Cyber-Snake Arcade | Provide a playable 20×20 HTML5 Canvas Snake game with keyboard + D-pad controls, golden turbo orbs, high scores, Eco-Points rewards, and live battery HUD. | `VoltSnake` in `snake.js` |
| **FR-13** | India EV AI Chatbot | Answer natural-language queries on live Bhopal stations, cheapest/fastest hubs, PM E-DRIVE & MP EV policies, Indian EVs, connectors, and highway trips. | `generateIndiaEvReply()` in `chatbot.js` |
| **FR-14** | Admin Control Center | Allow Admin users to view KPIs, change station statuses/tariffs, deploy new Bhopal stations, triage/resolve fault tickets, and inspect all bookings. | `VoltAdmin` in `admin.js` |
| **FR-15** | Tech Stack Showcase | Present the system's technology stack and cloud scaling architecture directly on the Opening Home Page. | `renderTechStack()` in `app.js` |

*Table 3.1: Functional Requirements Specification (`FR-01` to `FR-15`).*

### 3.2 Non-Functional Requirements

| Req ID | Quality Attribute | Target Specification |
| :--- | :--- | :--- |
| **NFR-01** | **Zero-Build Portability** | Runs directly via `file:///` or any static HTTP server (`start-server.ps1`) without Node.js, Webpack, or Python runtime dependencies. |
| **NFR-02** | **Network Resilience** | Automatic 3-tier map degradation (`CartoDB` → `OpenStreetMap` → `Bhopal SVG Vector Grid`) guarantees map usability even in restricted or offline environments. |
| **NFR-03** | **Client Latency** | UI view transitions, filtering across 20+ stations, and chatbot intent responses execute in `< 50 ms` client-side (with simulated `650 ms` payment gateway feedback). |
| **NFR-04** | **State Persistence** | User sessions, added stations, bookings, fault tickets, snake high scores, and leaderboard contributions persist across page reloads in `localStorage`. |
| **NFR-05** | **Responsive Layout** | Adapts cleanly across desktop (`> 1060px`), tablet (`821px–1060px`), and mobile (`≤ 820px`) with collapsible navigation drawer and touch D-pad. |
| **NFR-06** | **Visual Ergonomics** | High-contrast dark-mode palette (`#050811` background with `#00f0ff` / `#00ff9d` accents) optimized for in-car night/evening readability. |
| **NFR-07** | **Code Modularity** | Strict separation of concerns across 8 domain-scoped JavaScript modules communicating through a single reactive store (`window.VoltStore`). |
| **NFR-08** | **Data Integrity** | Slot conflict detection and HTML-escaped chatbot output prevent double bookings and markup injection in user messages. |

*Table 3.2: Non-Functional Requirements Specification (`NFR-01` to `NFR-08`).*

### 3.3 Hardware & Software Requirements
- **Client Hardware:** Any modern PC, laptop, tablet, or smartphone with ≥ 2 GB RAM and a 60 Hz display.
- **Supported Browsers:** Google Chrome 100+, Microsoft Edge 100+, Mozilla Firefox 100+, or Safari 15+ (with HTML5 Canvas, ES6+, `localStorage`, and optional Geolocation API support).
- **Local Server (Optional):** Windows PowerShell 5.1+ (`System.Net.HttpListener`) via `start-server.ps1` on port `8765`, or direct browser launch of `index.html`.
- **External Optional CDN Assets:** `unpkg.com/leaflet@1.9.4` (Leaflet CSS/JS), Google Fonts (`Inter`, `Space Grotesk`, `JetBrains Mono`), CartoDB / OpenStreetMap raster tiles (with built-in SVG fallback if offline).

### 3.4 Feasibility Analysis
- **Technical Feasibility:** 100% feasible using standardized browser APIs (DOM, Canvas, Geolocation, `localStorage`) and classic `defer` script loading, eliminating cross-origin ES module errors when opened over `file://`.
- **Operational Feasibility:** Designed around familiar Indian EV workflows (MP-04 registration numbers, UPI QR/IDs, 5% GST invoicing, Bhopal landmark areas), requiring minimal onboarding for drivers or station operators.
- **Economic Feasibility:** Zero licensing or proprietary map-API billing costs (Leaflet + OpenStreetMap/CartoDB + local PowerShell server), making academic deployment and prototype demonstration cost-free.

---

## CHAPTER 4: TECHNOLOGY STACK & ARCHITECTURAL DESIGN

### 4.1 Zero-Build Modular Frontend Architecture
VoltBhopal intentionally avoids heavy runtime bundlers so that every file can be audited, modified, and executed directly. Instead of polluting the global namespace with loose functions, each JavaScript file encapsulates private state inside an **IIFE (Immediately Invoked Function Expression)** exposing a single clean namespace on `window`:

- `window.VOLT_DATA` (`js/data.js`): Immutable seed dataset (20 Bhopal stations, leaderboard seed, initial fault issues, tech stack catalog).
- `window.VoltStore` (`js/store.js`): Observable state container with `localStorage` persistence (`volt_bhopal_state_v1`) and subscriber notifications.
- `window.VoltMap` (`js/map.js`): Leaflet map lifecycle, multi-tile fallback, SVG vector map, Haversine GPS sorting, and navigation route plotting.
- `window.VoltBooking` (`js/booking.js`): Advance/instant reservation form, conflict checker, VoltPay India modal, and issue reporter.
- `window.VoltSnake` (`js/snake.js`): 20×20 HTML5 Canvas Cyber-Snake game loop and battery telemetry simulator.
- `window.VoltChatbot` (`js/chatbot.js`): VoltAI India/Bhopal EV assistant querying live `VoltStore` state.
- `window.VoltAdmin` (`js/admin.js`): Role-gated Admin KPIs, station management, new hub deployment, issue triage, and booking ledger.
- `window.VoltApp` (`js/app.js`): Top-level view router, Starting Auth Gate controller, modal manager, Leaderboard renderer, and toast notifications.

| Layer | Technology / API | Purpose in VoltBhopal |
| :--- | :--- | :--- |
| **Structure** | Semantic HTML5 (`index.html`) | Multi-view SPA container, accessible modals, Canvas & SVG hosts |
| **Styling** | CSS3 Custom Properties (`styles.css`) | Cyber-EV dark glassmorphism, responsive grids, dark tile filter |
| **Logic & Modules** | Vanilla ES6+ JavaScript (8 IIFE modules) | Reactive store, booking/payment workflows, AI NLP, game engine |
| **Geospatial** | Leaflet 1.9.4 + Geolocation API | Interactive Bhopal pins, popups, polylines, GPS distance sorting |
| **Tile Providers** | CartoDB DarkMatter / OpenStreetMap / SVG | 3-tier resilient mapping pipeline |
| **Persistence** | Web Storage API (`localStorage`) | Persistent sessions, stations, bookings, issues, scores |
| **Arcade Graphics** | HTML5 2D Canvas (`440×440`) | 60fps-capable cyber-grid snake rendering with glow effects |
| **Local Dev Server** | PowerShell `HttpListener` (`start-server.ps1`) | Zero-dependency Windows HTTP server on `http://localhost:8765/` |

*Table 4.1: Complete Technology Stack Breakdown.*

### 4.2 High-Level System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                        PRESENTATION LAYER (index.html + styles.css)               |
|  +--------------------+  +-------------------+  +------------------------------+  |
|  | Starting Auth Gate |  | Map & Book View   |  | Leaderboard / Snake / VoltAI |  |
|  | (#view-landing-auth|  | (#view-stations)  |  | Admin Panel (#view-admin)    |  |
|  +---------+----------+  +---------+---------+  +--------------+---------------+  |
+------------|-----------------------|---------------------------|------------------+
             |                       |                           |
             v                       v                           v
+-----------------------------------------------------------------------------------+
|                      MODULAR CONTROLLER LAYER (window.Volt*)                      |
|  [VoltApp] <---> [VoltMap] <---> [VoltBooking] <---> [VoltAdmin]                  |
|      ^               ^                 ^                  ^                       |
|      |               |                 |                  |                       |
|  [VoltSnake]     [VoltChatbot]         +------------------+                       |
+------|---------------|------------------------------------|-----------------------+
       |               |                                    |
       v               v                                    v
+-----------------------------------------------------------------------------------+
|               REACTIVE STATE & PERSISTENCE LAYER (window.VoltStore)               |
|  - In-Memory State Tree + Pub/Sub Listeners (notify() -> renderAllViews())        |
|  - Real-Time Telemetry Loop (tickTelemetry() every 12,000 ms)                     |
|  - Seed Data (window.VOLT_DATA) + LocalStorage DB ('volt_bhopal_state_v1')        |
+-----------------------------------------------------------------------------------+
       |                                                    |
       v                                                    v
+-------------------------------+          +----------------------------------------+
| EXTERNAL / BROWSER SERVICES   |          | LOCAL HOSTING (start-server.ps1)       |
| - Leaflet 1.9.4 / Carto / OSM |          | - PowerShell System.Net.HttpListener   |
| - Navigator Geolocation API   |          | - Serves static assets on :8765        |
| - Google Maps Directions URL  |          +----------------------------------------+
+-------------------------------+
```
*Figure 4.1: VoltBhopal High-Level Modular System Architecture.*

### 4.3 Client-Side Reactive State Engine (`VoltStore`)
To keep all views synchronized (for instance, when an Admin toggles a station from `Available` to `Maintenance`, or when a user completes a booking and their Leaderboard rank and Eco-Points immediately rise), `js/store.js` implements a lightweight publish-subscribe store:
- Every mutator (`login`, `logout`, `addBooking`, `cancelBooking`, `addIssue`, `updateIssueStatus`, `updateStation`, `addStation`, `updateSnakeHighScore`, `tickTelemetry`) mutates `state` and calls `notify()`.
- `notify()` serializes the entire state tree to `localStorage` under the key `volt_bhopal_state_v1`, then invokes all registered subscribers.
- `VoltApp` subscribes once on startup to trigger `renderAllViews()`, keeping the navbar, hero stats, map markers, leaderboard table, snake telemetry HUD, and admin tables 100% consistent without manual DOM synchronization bugs.

### 4.4 Mapping & Geospatial Stack
Map rendering in web applications often breaks in offline environments or when hidden behind `display: none` tabs. VoltBhopal addresses both failure modes:
1. **Lazy Initialization:** `VoltMap.init()` checks whether `#view-stations` has class `.active` before instantiating `L.map('bhopal-map')`, preventing Leaflet from computing `0×0` viewport dimensions.
2. **Three-Tier Tile Resilience:** `attachTileLayer('carto')` loads CartoDB DarkMatter tiles and tracks `tilesLoadedCount` and `tileErrorCount`. If `3` tile errors occur or `0` tiles finish within `2,800 ms`, it automatically degrades to standard OpenStreetMap (`tile.openstreetmap.org`) styled with a CSS dark-mode inversion filter (`.osm-dark-tiles`). If OSM also fails, `enableFallbackMap()` renders a custom **1000×600 SVG Bhopal Cyber-Grid Map** featuring Upper Lake (Bhojtal), Shahpura Lake, Airport/Lalghati Road, Hoshangabad Road, and Kolar Road.

### 4.5 Local Development & Serving Infrastructure (`start-server.ps1`)
Because target Windows environments may lack Node.js or Python, `start-server.ps1` (37 lines) leverages the native .NET `System.Net.HttpListener` class inside PowerShell to serve static `.html`, `.css`, `.js`, `.json`, `.svg`, and `.png` MIME types on `http://localhost:8765/`. Additionally, using `<script defer>` instead of ES module imports ensures `index.html` runs cleanly even if opened directly via `file:///`.

### 4.6 Production Cloud & OCPP 2.0.1 Scaling Roadmap

```
[React / Next.js Web & Mobile] ---> [API Gateway (HTTPS / JWT)]
                                           |
          +--------------------------------+--------------------------------+
          |                                |                                |
          v                                v                                v
 [Booking & Auth Service]       [OCPP 2.0.1 CSMS Broker]         [VoltPay Microservice]
 (Node.js / FastAPI + Redis)    (WebSocket Charger Telemetry)    (Razorpay / UPI Webhooks)
          |                                |                                |
          +--------------------------------+--------------------------------+
                                           |
                                           v
                     [PostgreSQL + PostGIS Spatial Database]
```
*Figure 4.2: Production Cloud & OCPP 2.0.1 Scaling Architecture.*

---

## CHAPTER 5: DATA MODELING, SCHEMAS & BHOPAL STATION DIRECTORY

### 5.1 Entity-Relationship & Client State Schema

```
+----------------+       1..*       +------------------+       *..1       +-----------------+
|     USER       |----------------->|     BOOKING      |<-----------------|     STATION     |
|----------------|                  |------------------|                  |-----------------|
| id (PK)        |                  | id (PK: BK-xxxx) |                  | id (PK: bpl-xx) |
| name, email    |                  | userId (FK)      |                  | name, network   |
| role           |                  | stationId (FK)   |                  | area, address   |
| vehicle, zone  |                  | date, slot, mode |                  | lat, lng        |
| sessions, kwh  |                  | connector, kwh   |                  | status          |
| ecoPoints      |                  | amount, txnId    |                  | pricePerKwh     |
+-------+--------+                  | paymentMethod    |                  | powerKw         |
        |                           | status           |                  +--------+--------+
        | 1..1                      +------------------+                           | 1..*
        v                                                                          v
+--------------------+              +------------------+                  +-----------------+
| LEADERBOARD_ENTRY  |              |      ISSUE       |                  |    CONNECTOR    |
|--------------------|              |------------------|                  |-----------------|
| id, name, vehicle  |              | id (PK: ISS-xxx) |<-----------------| type, power     |
| zone, sessions     |              | stationId (FK)   |                  | total, free     |
| kwh, monthKwh      |              | type, severity   |                  +-----------------+
| co2Kg, badge       |              | description      |
+--------------------+              | reportedBy       |
                                    | status, createdAt|
                                    +------------------+
```
*Figure 5.1: Entity-Relationship & Client State Schema (`volt_bhopal_state_v1`).*

### 5.2 Complete Data Dictionary

| Entity | Field Name | Data Type | Constraints / Example | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Station** | `id` | `string` | Unique (`'bpl-01'`) | Primary station identifier |
| **Station** | `name` | `string` | `'Statiq MLCP Hyper-Hub'` | Public station name |
| **Station** | `network` | `string` | `'Statiq'`, `'Tata Power EZ Charge'` | Charge Point Operator (CPO) |
| **Station** | `area` | `string` | `'MP Nagar Zone-1'` | Bhopal locality / neighborhood |
| **Station** | `address` | `string` | Full Indian postal address (`462xxx`) | Street, landmark, PIN code, state, India |
| **Station** | `lat`, `lng` | `number` | `23.2348`, `77.4339` | WGS84 coordinates in Bhopal |
| **Station** | `status` | `enum` | `'available'` / `'busy'` / `'maintenance'` | Real-time operational state |
| **Station** | `pricePerKwh` | `number` | `12`–`19` (`₹/kWh`) | Base energy tariff in INR |
| **Station** | `powerKw` | `number` | `22`, `30`, `50`, `60`, `120` | Peak rated charger output (kW) |
| **Connector** | `type` | `string` | `'CCS2'`, `'Type 2'`, `'CHAdeMO'`, `'Bharat DC-001'`, `'Ather Grid'` | Physical charging gun standard |
| **Connector** | `total`, `free` | `number` | `0 <= free <= total` | Total ports vs. currently idle ports |

*Table 5.1: `Station` & `Connector` Entity Data Dictionary.*

| Entity | Field Name | Data Type | Example / Notes | Description |
| :--- | :--- | :--- | :--- | :--- |
| **User** | `id`, `role` | `string` | `'demo-driver'`, `'driver'` / `'admin'` | Identity and RBAC role |
| **User** | `vehicle`, `zone` | `string` | `'Tata Nexon.ev LR'`, `'Arera Colony, Bhopal'` | Driver's EV and Bhopal zone |
| **User** | `ecoPoints` | `number` | `185` (50 pts = ₹25 discount) | Gamified reward balance |
| **Booking** | `id`, `txnId` | `string` | `'BK-90214'`, `'TXN_IN_882104'` | Reservation & gateway IDs |
| **Booking** | `mode`, `slot` | `string` | `'advance'` / `'instant'`, `'18:00 - 19:00'` | Scheduling mode and bay window |
| **Booking** | `amount` | `number` | `470` (INR incl. 5% GST) | Final paid amount |
| **Issue** | `id`, `severity` | `string` | `'ISS-4091'`, `'Low'` / `'Medium'` / `'Critical'` | Fault ticket ID & priority |
| **Issue** | `status` | `enum` | `'Open'` / `'Investigating'` / `'Resolved'` | Admin triage lifecycle state |
| **LeaderboardEntry** | `kwh`, `co2Kg` | `number` | `1842`, `Math.round(kwh * 0.82)` | Energy charged & carbon offset |

*Table 5.2: `User`, `Booking`, `Issue` & `LeaderboardEntry` Data Dictionary.*

### 5.3 Complete Directory of 20 Bhopal EV Charging Stations (`bpl-01` to `bpl-20`)

| ID | Station Name | Network | Area | Lat / Lng | Power & Tariff | Connectors & Free/Total | Full Bhopal Address |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **bpl-01** | Statiq MLCP Hyper-Hub | Statiq | MP Nagar Zone-1 | 23.2348, 77.4339 | 60 kW • ₹16/kWh | CCS2 (2/2), Type 2 (1/2) | MLCP, Near Raja Bhoj Restaurant, Zone-I, MP Nagar, Bhopal 462011 |
| **bpl-02** | Evdoq DB City Mall Basement | Evdoq | Arera Hills / DB Mall | 23.2330, 77.4302 | 60 kW • ₹18/kWh | CCS2 (0/2), Type 2 (1/2) | Basement B3, DB City Mall, Zone-I, Arera Hills, Bhopal 462011 |
| **bpl-03** | ChargeOon MP Nagar Lounge | ChargeOon | MP Nagar Zone-1 | 23.2314, 77.4326 | 60 kW • ₹15/kWh | CCS2 (2/2), Bharat DC-001 (1/1) | Plot 14, Behind DB City Mall, Zone-I, MP Nagar, Bhopal 462011 |
| **bpl-04** | Ecoplug Zone-1 Express | Ecoplug | MP Nagar Zone-1 | 23.2359, 77.4368 | 22 kW • ₹13/kWh | Type 2 (2/2), Ather Grid (2/2) | Shop 22, Commercial Complex, MP Nagar Zone-I, Bhopal 462011 |
| **bpl-05** | ChargeOon Sarvadharm Kolar | ChargeOon | Kolar Road | 23.1865, 77.4192 | 60 kW • ₹16/kWh | CCS2 (1/2), Type 2 (2/2) | Near Sarvadharm Square, Main Kolar Road, Bhopal 462042 |
| **bpl-06** | Rachna Trade Centre EV Point | Adani Total / Indep. | Chuna Bhatti / Kolar | 23.2041, 77.4148 | 30 kW • ₹14/kWh | CCS2 (1/1), Type 2 (1/2) | Rachna Trade Centre, Plot 54, Chuna Bhatti, Kolar Rd, Bhopal 462016 |
| **bpl-07** | Arera E-6 Tata & Ather Hub | Tata Power EZ | Arera Colony | 23.2142, 77.4375 | 22 kW • ₹12/kWh | Type 2 (2/2), Ather Grid (1/2) | Sector E-6, Near Arera Convent School, Arera Colony, Bhopal 462016 |
| **bpl-08** | Statiq Shahpura Lakefront | Statiq | Shahpura | 23.2008, 77.4256 | 60 kW • ₹16/kWh | CCS2 (2/2), Type 2 (1/1) | Opp. Shahpura Lake Promenade, Sector B, Shahpura, Bhopal 462016 |
| **bpl-09** | EV Cosmos Chetak Bridge | EV Cosmos | Habibganj | 23.2339, 77.4426 | 60 kW • ₹17/kWh | CCS2 (0/2), Type 2 (1/1) | Near Chetak Bridge Flyover, Habibganj Road, Bhopal 462023 |
| **bpl-10** | Evdoq Bansal Plaza | Evdoq | Rani Kamalapati Stn | 23.2212, 77.4384 | 60 kW • ₹17/kWh | CCS2 (1/2), Type 2 (2/2) | Ground Floor Parking, Bansal Plaza Mall, Habibganj, Bhopal 462016 |
| **bpl-11** | ISBT Habibganj Transit Hub | Smart City / EESL | ISBT Habibganj | 23.2291, 77.4437 | 50 kW • ₹14/kWh | CCS2 (2/2), Bharat DC-001 (1/2) | Inter-State Bus Terminal Complex, Habibganj, Bhopal 462023 |
| **bpl-12** | Jio-bp pulse Bawadiya Kalan | Jio-bp pulse | Hoshangabad Road | 23.1852, 77.4561 | 120 kW • ₹19/kWh | CCS2 (2/2), Type 2 (1/1) | Near Aakriti Ecocity, Bawadiya Kalan, Narmadapuram Rd, Bhopal 462026 |
| **bpl-13** | Tata Power COCO Gulmohar | Tata Power EZ | Gulmohar Colony | 23.1924, 77.4412 | 60 kW • ₹18/kWh | CCS2 (1/2), CHAdeMO (1/1) | Near Extoll College, Rohit Nagar, Gulmohar Colony, Bhopal 462039 |
| **bpl-14** | Statiq CI Hyundai Misrod | Statiq | Misrod / NH-12 | 23.1649, 77.4658 | 60 kW • ₹17/kWh | CCS2 (0/1), Type 2 (0/1) [Maint.] | Service Rd, CI Hyundai, Akbarpura, Hoshangabad Rd, Bhopal 462047 |
| **bpl-15** | Tata Power JK Road Govindpura | Tata Power EZ | BHEL / Govindpura | 23.2496, 77.4631 | 60 kW • ₹17/kWh | CCS2 (2/2), CHAdeMO (1/1), T2 (1/1) | Plot 56/57, Varenyam Motors, JK Rd, Govindpura Ind. Area, Bhopal 462023 |
| **bpl-16** | ChargeZone Durgesh Vihar BHEL | ChargeZone | BHEL / JK Road | 23.2573, 77.4685 | 60 kW • ₹18/kWh | CCS2 (0/2), Type 2 (1/1) | Durgesh Vihar, JK Road, Near BHEL Gate Sector, Bhopal 462023 |
| **bpl-17** | New Market / TT Nagar Smart Hub | Smart City / HP | New Market / TT Nagar | 23.2341, 77.3992 | 30 kW • ₹14/kWh | CCS2 (1/1), Type 2 (2/2), Ather (2/2) | Bhadbhada Road, Near BSNL Office, South TT Nagar, Bhopal 462003 |
| **bpl-18** | BPCL Halalpura Lalghati Hub | BPCL eDrive / Statiq | Lalghati / VIP Rd | 23.2704, 77.3679 | 60 kW • ₹16/kWh | CCS2 (1/2), Type 2 (1/1) | Smart City BPCL Outlet, Halalpura Junction, Lalghati VIP Rd, Bhopal 462030 |
| **bpl-19** | Terra Charge Raja Bhoj Airport | Terra Charge / BPCL | Airport Rd / Bairagarh | 23.2874, 77.3408 | 60 kW • ₹18/kWh | CCS2 (2/2), Type 2 (2/2) | Siraj Dokadia Rd, Near Raja Bhoj Airport, Laukhedi, Bhopal 462030 |
| **bpl-20** | EV Urjaa Avital Ayodhya Bypass | EV Urjaa / Avital | Ayodhya Bypass | 23.2768, 77.4589 | 60 kW • ₹15/kWh | CCS2 (2/2), Bharat DC-001 (1/1) | Adjacent Venus Hospital, Ayodhya Bypass Road, Bhopal 462041 |

*Table 5.3: Complete Directory of 20 Bhopal EV Charging Stations (`bpl-01` to `bpl-20`).*

---

## CHAPTER 6: DETAILED MODULE DESIGN, ALGORITHMS & CODE WALKTHROUGH

### 6.1 Starting Gate & Role-Based Authentication (`VoltApp`)
VoltBhopal enforces a clean **Authentication-First Gate** (`#view-landing-auth`) so that unauthenticated visitors see only the platform overview, Login/Create Account form, **Quick Demo EV Driver Login**, and the direct **Open Admin Panel** entry point (`#start-admin-panel-btn` and header `#header-admin-btn`).

```
[Visitor Opens App] ---> VoltStore.getState().user === null
                                 |
         +-----------------------+-----------------------+
         |                       |                       |
         v                       v                       v
 [Driver Login/Signup]   [Demo Driver Btn]      [Open Admin Panel Btn]
 (#gate-auth-form)       (loginDemoDriver)      (loginDemoAdmin)
         |                       |                       |
         +-----------+-----------+                       |
                     v                                   v
         completeLogin(user, 'home')         completeLogin(admin, 'admin')
                     |                                   |
                     +-----------------+-----------------+
                                       v
                        syncAuthVisibility():
                        - Unlocks #main-nav, #nav-bookings-btn,
                          #mobile-menu-btn, #floating-ai-btn
                        - Navigates to 'home' or 'admin'
```
*Figure 6.1: Starting Auth Gate & Role-Based Routing Sequence.*

Key implementation invariants in `js/app.js`:
- **Navigation Guard:** `navigate(viewId)` checks `if (!user && viewId !== 'landing-auth') viewId = 'landing-auth';` and conversely prevents logged-in users from landing back on `'landing-auth'` until they explicitly click `Logout`.
- **Role Detection:** When submitting `#gate-auth-form` or `#auth-form`, emails containing `'admin'` automatically provision `role: 'admin'`, unlocking the Admin Control Center immediately; standard emails provision `role: 'driver'`.
- **Leaderboard Auto-Registration:** `VoltStore.login(userObj)` checks `state.leaderboard` for a matching user ID or name and automatically inserts new users with `co2Kg = Math.round(kwh * 0.82)` so every signed-in driver appears immediately on the leaderboard.

### 6.2 Interactive Map, Haversine "Near Me" & Multi-Tier Tile Fallback (`VoltMap`)
The geospatial engine (`js/map.js`, 612 lines) handles three mission-critical workflows:

**6.2.1 Haversine Spherical Distance Formula (`calcDistanceKm`):**
Given user coordinates `(φ₁, λ₁)` and station coordinates `(φ₂, λ₂)` with Earth radius `R = 6371 km`:
- `Δφ = (φ₂ - φ₁) · π / 180`, `Δλ = (λ₂ - λ₁) · π / 180`
- `a = sin²(Δφ / 2) + cos(φ₁) · cos(φ₂) · sin²(Δλ / 2)`
- `d = 2R · atan2(√a, √(1 - a))`

When `findNearMe()` succeeds via `navigator.geolocation.getCurrentPosition`, if the user's browser is located `> 80 km` from `BHOPAL_CENTER` (`23.2332, 77.4343`), VoltMap anchors them to Bhopal Central so remote testers still receive accurate intra-Bhopal distance sorting. Users can also invoke `simulateBhopalGps()` (`23.2325, 77.4170` near Link Road / Arera Hills).

**6.2.2 Multi-Stage Tile Fallback Flowchart:**

```
[navigate('stations')] ---> VoltMap.init()
                                 |
                   Is #view-stations active?
                     |-- NO --> Render Sidebar Only & Return
                     |-- YES -> Is window.L (Leaflet) defined?
                                  |-- NO --> enableFallbackMap() [SVG Grid]
                                  |-- YES -> L.map('bhopal-map') + attachTileLayer('osm')
                                                   |
                                      Tiles load within 3.5s & <3 errors?
                                        |-- YES --> Dark-Filtered OSM Active
                                        |-- NO ---> attachTileLayer('esri') + .osm-dark-tiles
                                                          |
                                             Esri loads within 3.5s & <3 errors?
                                               |-- YES --> Dark-Filtered Esri Active
                                               |-- NO ---> enableFallbackMap() [SVG Grid]
```
*Figure 6.2: Multi-Stage Map Initialization & Tile Fallback Flowchart.*

**6.2.3 In-App Route Plotting & Google Maps Deep-Link (`navigateToStation`):**
Draws a dashed cyan `L.polyline` (or SVG `<line>` in Cyber-Grid mode) between the user's origin and target station, computes drive ETA assuming an average Bhopal urban speed of `28 km/h` (`Math.max(4, Math.round((dist / 28) * 60))`), reveals `#route-hud`, and binds `#route-gmaps-link` to `https://www.google.com/maps/dir/?api=1&origin=LAT,LNG&destination=LAT,LNG&travelmode=driving`.

### 6.3 Advance & Instant Slot Reservation & Conflict Detection (`VoltBooking`)
Every station card and map popup links to `openBookingModal(stationId)`. Two booking modes are supported:
- **Reserve in Advance (`mode = 'advance'`):** Reveals date (`min = today`) and 10 hourly Bhopal time windows (`08:00 - 09:00` through `22:00 - 23:00`). Before proceeding to payment, `handleBookingSubmit()` executes a strict slot-conflict scan across `state.bookings`:
  `b.stationId === st.id && b.date === date && b.slot === slot && b.connector === connector && b.status !== 'Cancelled'`
  If a collision is found, submission aborts with a warning toast.
- **Charge Now / Instant (`mode = 'instant'`):** Hides date/slot pickers, locks `'Immediate Bay Lock (Now)'`, waives the ₹20 advance reservation fee, and blocks submission if the station is currently in `'maintenance'`.
- **Indian EV Pricing Formula:**
  - `energyFee = kwh * st.pricePerKwh`
  - `slotFee = (bookingMode === 'advance') ? 20 : 0`
  - `gst = Math.round((energyFee + slotFee) * 0.05)` (5% EV GST India)
  - `total = energyFee + slotFee + gst`

### 6.4 VoltPay India Payment Gateway Simulation

```
[Booking Form Validated] ---> openPaymentModal()
                                    |
                     Optional: Redeem 50 Eco-Points (-₹25)
                                    |
         +--------------+-----------+-----------+--------------+
         |              |                       |              |
         v              v                       v              v
     [UPI / QR]      [Card]               [NetBanking]   [VoltWallet]
 (checks '@' in ID) (RuPay/Visa)         (SBI/HDFC/ICICI) (₹2,450 bal)
         |              |                       |              |
         +--------------+-----------+-----------+--------------+
                                    |
                                    v
             processPayment() (650 ms simulated gateway)
               -> Generates TXN_IN_xxxxxx & BK-xxxxx
               -> VoltStore.addBooking(confirmed, ecoUsed)
               -> Credits +Eco-Points & Updates Leaderboard
               -> Syncs VoltSnake.setChargingContext(station)
               -> Displays Digital Receipt (#payment-receipt-step)
```
*Figure 6.3: Slot Reservation, Conflict Detection & VoltPay India Checkout Flow.*

### 6.5 Fault Reporting & Admin Control Center (`VoltAdmin`)
- **Driver Fault Reporting:** Clicking **⚠ Issue** on any station opens `#issue-modal`, allowing selection from 6 realistic Indian EV fault categories (`Charger Not Powering On`, `Connector / Gun Damaged`, `Power Outage / Grid Fault`, `Charging Bay Blocked`, `App / QR / Payment Failure`, `Significantly Slow Charging Speed`), severity (`Low`, `Medium`, `Critical`), and details. Submitting creates a ticket (`ISS-xxxx`) with status `'Open'`.
- **Admin Dashboard (`js/admin.js`):** Role-gated (`state.user?.role === 'admin'`). Aggregates four real-time KPIs: Total Revenue (`₹`), Energy Dispensed (`kWh`), Open Fault Tickets, and Grid Operational Health (`%` of stations not in maintenance). Admins can change any station's status (`Available` / `Busy` / `Maintenance`) or tariff (`₹/kWh`) inline, deploy a new Bhopal station via `#add-station-modal`, update ticket statuses (`Open` / `Investigating` / `Resolved`), or switch a faulty station directly to `Maintenance`.

### 6.6 Community Impact Leaderboard (`VoltApp.renderLeaderboard`)
The Leaderboard ranks all seeded and active users using three filter modes (`All Time`, `Bhopal Legends` filtering `zone.includes('bhopal')`, and `This Month` sorting by `monthKwh`). It renders a 3-card Top Podium (`🥇`, `🥈`, `🥉`), a personalized `#my-rank-banner` displaying the signed-in user's live rank and Eco-Points, and a full tabular breakdown highlighting the user's row with `.is-me`. Carbon offset is computed consistently at `0.82 kg CO₂ per kWh` (reflecting grid-to-tailpipe savings compared to average Indian petrol passenger vehicles).

### 6.7 Cyber-Snake In-Charge Arcade (`VoltSnake`)
Implemented in `js/snake.js` (272 lines) using an HTML5 `<canvas id="snake-canvas" width="440" height="440">` divided into a `20 × 20` grid (`CELL = 22 px`):
- **Controls:** Desktop Arrow keys / `WASD`, `Space` to Pause/Resume, and an on-screen 4-way D-pad for touch/mouse users.
- **Scoring & Progressive Speed:** Standard green energy cells award `+10` points; 20% probability golden turbo orbs award `+30` points. Tick speed accelerates dynamically via `Math.max(68, 138 - (level - 1) * 10)` ms where `level = 1 + Math.floor(score / 50)`. Every 50-point milestone awards `+10` Volt Eco-Points.
- **Live Charging Telemetry HUD:** Displays animated EV battery SOC (`%`), estimated minutes remaining, connected station name (auto-updated whenever a booking completes), and a manual `+5%` charge simulation button.

### 6.8 VoltAI India EV Assistant (`VoltChatbot`)
`js/chatbot.js` (135 lines) provides an HTML-safe (`&` and `<` escaped, `**bold**` formatted) conversational interface backed by six live & domain-specific intent pipelines:

| Intent Category | Trigger Keywords | Data Source / Response Behavior |
| :--- | :--- | :--- |
| **Live Bhopal Area Lookup** | `mp nagar`, `db mall`, `kolar`, `arera`, `shahpura`, `habibganj`, `hoshangabad`, `bhel`, `new market`, `lalghati`, `airport`, `ayodhya`, etc. | Queries `VoltStore.getState().stations` live for matching status, `kW`, `₹/kWh`, and full address |
| **Cheapest Stations** | `cheap`, `lowest`, `price`, `tariff`, `cost` | Sorts live stations ascending by `pricePerKwh`, explains 5% GST & Eco-Points |
| **Fastest Available Hubs** | `fast`, `120`, `hyper`, `quick` | Filters `status === 'available'` and sorts descending by `powerKw` |
| **India & MP EV Policy** | `subsid`, `policy`, `rto`, `fame`, `pm e-drive`, `tax`, `mp ` | Explains PM E-DRIVE, 5% GST, MP RTO tax exemptions, DISCOM EV tariffs |
| **Indian Connectors** | `ccs2`, `type 2`, `bharat`, `connector`, `plug`, `chademo` | Details CCS2, Type 2, Bharat DC-001, CHAdeMO, and Ather Grid/LECCS |
| **Bhopal Highway Routes** | `indore`, `ujjain`, `sanchi`, `jabalpur`, `highway`, `trip`, `range` | Provides corridor distances (190 km Indore, 195 km Ujjain, 48 km Sanchi) & exit chargers |
| **Indian EV Models** | `nexon`, `tiago`, `punch`, `mg`, `ather`, `ola`, `mahindra`, `byd`, `tata` | Summarizes range, fast-charge times, and compatible Bhopal stations |

*Table 6.1: VoltAI Intent Recognition Categories & Live Data Bindings.*

---

## CHAPTER 7: USER INTERFACE DESIGN & CYBER-EV DESIGN SYSTEM

### 7.1 Cyber-EV Visual Identity & CSS Design Tokens
VoltBhopal uses a cohesive dark futuristic visual language defined in `:root` of `css/styles.css` (1,352 lines), combining deep midnight backgrounds with translucent glass panels (`backdrop-filter: blur(16px)`), crisp 1px neon borders, and semantic status colors.

| CSS Token | Value | Semantic Role |
| :--- | :--- | :--- |
| `--bg-deep` | `#050811` | Primary viewport canvas with subtle radial cyan/emerald ambient glows |
| `--bg-card` | `rgba(16, 25, 48, 0.85)` | Glassmorphic card surfaces across dashboards, sidebars, and tables |
| `--cyan` | `#00f0ff` | Primary brand accent, interactive borders, active routes, headings |
| `--emerald` | `#00ff9d` | Available charger status, payment confirmations, CO₂ & battery progress |
| `--amber` | `#ffb800` | Busy charger status, fault reporting actions, turbo snake orbs |
| `--red` | `#ff4d6d` | Maintenance / offline status, critical issue pills, collision alerts |
| `--purple` | `#8b5cf6` | Admin Panel navigation and grid operations accents |
| `--font-display` | `'Space Grotesk', sans-serif` | Hero titles, station names, KPI numerals |
| `--font-sans` | `'Inter', sans-serif` | Body copy, addresses, form controls |
| `--font-mono` | `'JetBrains Mono', monospace` | Telemetry tags, IDs (`BK-xxxx`, `ISS-xxxx`), kW/price badges |

*Table 7.1: Cyber-EV CSS Design System Tokens.*

### 7.2 Navigation & View Hierarchy Wireframe

```
+-----------------------------------------------------------------------------+
| [⚡ VOLTBHOPAL MP-04] | Home | Map & Book | Leaderboard | Snake | AI | Admin | [Bookings] [User/Logout] |
+-----------------------------------------------------------------------------+
|                                                                             |
|  PRE-LOGIN: #view-landing-auth (Navbar links hidden; only Brand + Admin)    |
|  +-----------------------------------+  +---------------------------------+ |
|  | App Overview + 4 Feature Chips    |  | Login / Create Account Form     | |
|  | + Tech Stack Badges               |  | + Demo Driver + Open Admin Btn  | |
|  +-----------------------------------+  +---------------------------------+ |
|                                                                             |
|  POST-LOGIN: Full 6-View Workspace + 5 Interactive Modals                     |
|  - #view-home         : Hero + Live Bhopal Metrics + Hologram + Tech Stack  |
|  - #view-stations     : 420px Filterable Station List | 1fr Interactive Map |
|  - #view-leaderboard  : My Rank Banner + Top 3 Podium + Full Driver Table   |
|  - #view-snake        : 440x440 Canvas + D-Pad | Live EV Battery Telemetry  |
|  - #view-chatbot      : VoltAI Chat + Suggestion Chips | India EV Facts     |
|  - #view-admin        : 4 KPIs + Tabs (Stations | Fault Issues | Bookings)  |
+-----------------------------------------------------------------------------+
```
*Figure 7.1: VoltBhopal View Hierarchy & Responsive Layout Wireframe.*

### 7.3 Responsive Breakpoints & Accessibility
- **Desktop (`> 1060px`):** Two-column hero/starting gate, side-by-side `420px | 1fr` station sidebar and map workspace, 3-column leaderboard podium, and dual-pane Snake/Chat layouts.
- **Tablet (`≤ 1060px`):** Collapses multi-column grids (`start-gate-grid`, `hero-section`, `map-workspace`, `snake-layout`, `chat-layout`, `podium-grid`) cleanly to single-column stacks with a `460px` map height.
- **Mobile (`≤ 820px`):** Converts `.nav-links` into a toggleable vertical dropdown (`#mobile-menu-btn`), switches hero metrics to a `2×2` grid, and stacks form rows vertically.

---

## CHAPTER 8: IMPLEMENTATION METRICS, TESTING & VERIFICATION

### 8.1 Codebase Inventory & File Metrics

| File Path | Language / Role | Line Count | File Size (Bytes) | Primary Responsibilities |
| :--- | :--- | :---: | :---: | :--- |
| `index.html` | Semantic HTML5 | 1,051 | 48,801 | Starting Auth Gate, 6 main views, 5 modals, CDN Leaflet mount |
| `css/styles.css` | CSS3 Design System | 1,352 | 32,154 | Glassmorphism theme, responsive layouts, `.osm-dark-tiles` |
| `js/data.js` | JavaScript Dataset | 445 | 16,393 | 20 Bhopal stations, leaderboard/issue seeds, Tech Stack items |
| `js/store.js` | Reactive State Store | 196 | 6,144 | `VoltStore` pub/sub, `localStorage` persistence, `tickTelemetry()` |
| `js/map.js` | Geospatial Module | 612 | 23,660 | Leaflet init, 3-tier tile fallback, SVG map, Haversine, routing |
| `js/booking.js` | Checkout & Faults | 344 | 14,419 | Advance/instant booking, conflict check, VoltPay, issue reporting |
| `js/snake.js` | HTML5 Canvas Game | 272 | 8,376 | 20×20 Cyber-Snake loop, D-pad/keyboard, battery telemetry HUD |
| `js/chatbot.js` | India EV AI NLP | 135 | 8,554 | Live Bhopal area/price/speed queries + India/MP EV policy KB |
| `js/admin.js` | Operations Panel | 239 | 9,876 | Role gate, KPIs, station/tariff editor, add hub, issue triage |
| `js/app.js` | Core App Controller | 491 | 17,453 | Auth gate, view router, leaderboard renderer, toast engine |
| `start-server.ps1` | PowerShell Server | 37 | 1,295 | Local `System.Net.HttpListener` static server on port `8765` |
| **TOTAL** | **11 Files** | **5,174** | **187,126** | **Complete Zero-Build Bhopal EV Platform** |

*Table 8.1: Project Codebase File Inventory, Line Counts & Byte Sizes.*

### 8.2 Comprehensive System Test Case Matrix (`TC-01` to `TC-22`)

| Test ID | Feature / Module | Test Scenario & Action | Expected System Behavior | Verification Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Starting Auth Gate | Load app with empty `localStorage` (`user: null`). | Only `#view-landing-auth` is visible; `#main-nav`, `#nav-bookings-btn`, and `#floating-ai-btn` remain hidden. | Verified by Code Inspection |
| **TC-02** | Starting Admin Access | Click **🛡️ Open Admin Panel** (`#start-admin-panel-btn`) on starting page. | Logs in as `MP-04 Grid Admin` (`role: 'admin'`), unlocks navbar, and routes directly to `#view-admin`. | Verified by Code Inspection |
| **TC-03** | Driver Signup | Switch to `Create Account`, enter name, email, EV model, Bhopal zone, submit. | Creates driver user, appends to `VoltStore.leaderboard`, unlocks all views, routes to `#view-home`. | Verified by Code Inspection |
| **TC-04** | Demo Driver Login | Click **⚡ Quick Demo EV Driver Login** (`#start-demo-driver-btn`). | Logs in `Siddharth Chourasia` (`185` Eco-Points), opens `#view-home`, updates header badge. | Verified by Code Inspection |
| **TC-05** | Logout Lock | Click **Logout** (`#logout-btn`) while on any inner view. | Clears `state.user`, hides main navbar & floating AI button, returns to `#view-landing-auth`. | Verified by Code Inspection |
| **TC-06** | Map Lazy Init | Navigate to **Map & Book** (`#view-stations`). | `VoltMap.init()` initializes Leaflet inside visible `min-height: 580px` container and plots 20 pins. | Verified by Code Inspection |
| **TC-07** | Tile Fallback Chain | Block `cartocdn.com` or simulate slow/offline tiles (`> 2.8s`). | Automatically switches to `tile.openstreetmap.org` with `.osm-dark-tiles`, then SVG Bhopal Cyber-Grid. | Verified by Code Inspection |
| **TC-08** | Map Mode Toggle | Click **🛰 Grid View / 🗺 Street Map** (`#toggle-map-mode-btn`). | Switches cleanly between Leaflet raster map and interactive Bhopal SVG vector map. | Verified by Code Inspection |
| **TC-09** | Station Search & Filter | Type `"Kolar"` and filter `CCS2` + `available`. | Filters both sidebar cards and map markers to matching Kolar Road CCS2 stations. | Verified by Code Inspection |
| **TC-10** | Near Me / Sim GPS | Click **📍 Near Me** or **🎯 Sim Bhopal GPS**. | Drops cyan user pin, calculates Haversine `km` badges, sorts stations nearest-first, pans map. | Verified by Code Inspection |
| **TC-11** | Station Navigation | Click **🧭 Navigate** on any station card or popup. | Plots dashed cyan route polyline, shows `#route-hud` with `km` & ETA, sets Google Maps URL. | Verified by Code Inspection |
| **TC-12** | Advance Slot Booking | Select future date, `18:00 - 19:00`, `CCS2`, `25 kWh` and submit. | Calculates `energyFee + ₹20 + 5% GST` and transitions cleanly to `#payment-modal`. | Verified by Code Inspection |
| **TC-13** | Booking Conflict Guard | Attempt duplicate advance booking for identical station, date, slot, and connector. | Blocks submission and displays warning toast preventing double-booking. | Verified by Code Inspection |
| **TC-14** | VoltPay UPI Validation | Enter invalid UPI ID without `@` and click Pay. | Rejects payment with validation toast (`Please enter a valid UPI ID`). | Verified by Code Inspection |
| **TC-15** | Checkout & Receipt | Enter `bhopal.ev@okicici`, optionally redeem 50 Eco-Points (`-₹25`), pay. | Generates `TXN_IN_...` & `BK-...`, updates user kWh/sessions/Eco-Points, displays receipt. | Verified by Code Inspection |
| **TC-16** | Issue Reporting | Click **⚠ Issue**, select `Connector / Gun Damaged` (`Critical`), submit. | Creates `ISS-xxxx` ticket in `VoltStore.issues` and surfaces in Admin Reported Issues table. | Verified by Code Inspection |
| **TC-17** | Leaderboard Ranking | Complete a `30 kWh` booking and open **Leaderboard**. | Increases user's `kWh`, `sessions`, and `CO₂` (`0.82 kg/kWh`) and updates `#my-rank-banner`. | Verified by Code Inspection |
| **TC-18** | Cyber-Snake Controls | Launch Snake, steer with `WASD`/Arrows/D-pad, press `Space`. | Snake moves on `20×20` grid, pauses/resumes on `Space`, awards `+10` Eco-Points per 50 score. | Verified by Code Inspection |
| **TC-19** | VoltAI Live Query | Ask `"Which chargers are open in MP Nagar?"`. | Queries live `VoltStore.stations` matching MP Nagar and lists real-time status & tariffs. | Verified by Code Inspection |
| **TC-20** | Admin Station Override | Switch a station from `Available` to `Maintenance` in Admin Panel. | Sets all connector `free` counts to `0`, updates hero counts, sidebar pill, and map marker color. | Verified by Code Inspection |
| **TC-21** | Admin Deploy Hub | Fill **+ Add Bhopal Station** modal and deploy. | Prepends new station to `VoltStore.stations`; immediately appears on Map & Chatbot queries. | Verified by Code Inspection |
| **TC-22** | Static DOM ID Integrity | PowerShell regex audit of all `getElementById('...')` calls vs `index.html`. | All static IDs matched (`header-admin-btn`, `logout-btn`, `snake-retry-btn` dynamically injected). | **Executed & Passed** |

*Table 8.2: Comprehensive System Test Case Matrix (`TC-01` to `TC-22`).*

### 8.3 Defect Log & Resolution Engineering Case Study
During iterative development and user testing, four concrete engineering defects were identified and resolved:

1. **Defect 1 — Stray `<button></button>` inside `<select id="auth-vehicle">` (`index.html`):** Removed malformed tag inside vehicle dropdown options to ensure valid HTML5 DOM parsing.
2. **Defect 2 — Leaflet `0×0` Blank Map on Tab Switch (`app.js`, `map.js`, `styles.css`):** Initializing `L.map('bhopal-map')` during `DOMContentLoaded` while `#view-stations` was `display: none` caused Leaflet to compute zero dimensions. Fixed by deferring `VoltMap.init()` until `#view-stations` becomes `.active`, enforcing `min-height: 580px` on `.map-container-wrap` and `.map-canvas`, and calling `invalidateSize(true)` at `60 ms` and `300 ms`.
3. **Defect 3 — Silent Tile Failure & Popup Wipe (`map.js`):** CartoDB tile stalls previously left a blank dark box, and `focusStation()` called `render()`, which cleared `markersLayer` right after `layer.openPopup()`. Fixed by adding a `2,800 ms` 3-tier tile fallback (`CartoDB` → `OpenStreetMap Dark` → `SVG Cyber-Grid`) plus a manual toggle button, and updating `focusStation()` to re-render only the sidebar (`renderSidebar`) without destroying Leaflet markers.
4. **Defect 4 — Open-App Visibility Before Login (`index.html`, `app.js`):** Refactored entry flow into an Authentication-First Starting Gate (`#view-landing-auth`) with `syncAuthVisibility()` and guarded `navigate()`, keeping inner views hidden until driver or admin login succeeds.
5. **Defect 5 — CARTO `"API KEY REQUIRED"` Watermark Tiles (`map.js`, `styles.css`):** Because `basemaps.cartocdn.com` began serving HTTP `200 OK` watermarked placeholder PNGs without firing `tileerror`, switched the primary layer to **OpenStreetMap** (`tile.openstreetmap.org`) with tuned `.osm-dark-tiles` CSS dark filtering, secondary fallback to **Esri World Gray Canvas**, and tertiary offline fallback to the **Bhopal Cyber-Grid SVG Map**.

---

## CHAPTER 9: SECURITY, LIMITATIONS & FUTURE ENHANCEMENTS

### 9.1 Current Security & Persistence Boundaries
- **HTML Injection Mitigation:** User-submitted chatbot messages in `VoltChatbot.appendMessage()` escape `&` and `<` characters prior to rendering `<strong>` and `<br/>` tags.
- **Role-Based UI Gating:** `VoltAdmin` verifies `state.user?.role === 'admin'` before exposing KPI dashboards, station mutators, or fault triage controls.
- **Prototype Security Boundary:** Because VoltBhopal is a client-only zero-build prototype, credentials, session state, and payment transactions are simulated in browser memory and `localStorage` (`volt_bhopal_state_v1`) rather than verified against cryptographic backend JWTs or live payment webhooks.

### 9.2 Known Limitations
- **Simulated Telemetry vs. Live Hardware:** The `tickTelemetry()` loop simulates charger occupancy changes every 12 seconds rather than polling physical chargers over OCPP 1.6J/2.0.1.
- **Local-Only Multi-User State:** Bookings and issue tickets persist per browser profile in `localStorage` rather than across a shared multi-user database.
- **Rule-Based AI Engine:** `VoltChatbot` uses deterministic intent matching and live store lookups rather than an external generative LLM API.
- **Automated Browser Execution:** While static DOM ID verification passed via PowerShell, live automated browser verification against `http://localhost:8765/` was not completed because origin permission was declined during the verification prompt.

### 9.3 Future Roadmap
1. **OCPP 1.6J / 2.0.1 Backend Integration:** Connect `VoltStore` to a Node.js or FastAPI WebSocket gateway communicating directly with physical Bhopal chargers (`StatusNotification`, `RemoteStartTransaction`, `MeterValues`).
2. **PostgreSQL + PostGIS Spatial Persistence:** Migrate station, booking, and fault tables to a relational spatial database supporting radius queries (`ST_DWithin`) and ACID transaction slot locking.
3. **Live Razorpay / Cashfree UPI Integration:** Replace simulated `TXN_IN_...` generation with server-verified UPI Intent and webhook signature verification.
4. **Inter-City Route Elevation & Range Planner:** Extend `VoltMap` to plot multi-stop EV charging itineraries along the Bhopal–Indore, Bhopal–Ujjain, and Bhopal–Jabalpur highway corridors factoring in vehicle battery capacity and elevation.
5. **Progressive Web App (PWA) & Service Worker:** Cache static assets and the Bhopal station directory offline for uninterrupted highway access in low-connectivity zones.

---

## CHAPTER 10: PROGRAM OUTCOMES (PO), PROGRAM SPECIFIC OUTCOMES (PSO) & CO–PO–PSO MAPPING

### 10.1 Project Course Outcomes (COs)
- **CO1:** Analyze urban EV charging fragmentation in Bhopal (`MP-04`), Indian connector standards (`CCS2`, `Type 2`, `CHAdeMO`, `Bharat DC-001`, `Ather Grid`), and EV tariff/taxation rules (`5% GST`, PM E-DRIVE, MP EV policy).
- **CO2:** Design a zero-build modular Single-Page Application architecture using reactive state (`VoltStore`), role-based access (`#view-landing-auth` + `VoltAdmin`), and normalized client-side data schemas (`volt_bhopal_state_v1`).
- **CO3:** Implement geospatial discovery, Haversine `Near Me` GPS sorting, 3-tier resilient mapping (`OpenStreetMap → Esri → Bhopal SVG Cyber-Grid`), conflict-checked slot booking, VoltPay India checkout, Cyber-Snake Canvas arcade, and VoltAI intent matching.
- **CO4:** Validate system reliability through static DOM audits, fault-handling workflows (`Report Issue` → Admin triage), and defect resolution (lazy Leaflet initialization, tile-failure fallback, popup preservation).

### 10.2 Program Outcomes (PO1–PO12) Mapping & Justification

| PO | Program Outcome Title | Level | How VoltBhopal Achieves This Outcome |
| :--- | :--- | :---: | :--- |
| **PO1** | **Engineering Knowledge** | **3** | Applies spherical trigonometry (Haversine formula in `calcDistanceKm`), data structures, state machines, 2D Canvas rendering, and web protocols (`HttpListener`, `localStorage`, DOM APIs). |
| **PO2** | **Problem Analysis** | **3** | Identifies multi-CPO fragmentation, queue uncertainty, tile-provider API-key failures (CARTO watermark diagnosis), and hidden-DOM `0×0` Leaflet rendering bugs, formulating structured technical solutions. |
| **PO3** | **Design / Development of Solutions** | **3** | Designs an end-to-end 11-file (`5,174`-line) modular SPA featuring an auth gate, advance slot conflict checker, 4-rail Indian payment simulation, Admin Control Center, and OCPP 2.0.1 scaling roadmap. |
| **PO4** | **Conduct Investigations of Complex Problems** | **2** | Evaluates real Bhopal EV infrastructure across 20 locations, diagnoses third-party map tile degradation (`200 OK` watermarked tiles), and designs a 3-tier automated fallback pipeline. |
| **PO5** | **Modern Tool Usage** | **3** | Integrates **Leaflet 1.9.4**, **OpenStreetMap / Esri REST tiles**, **HTML5 2D Canvas**, **Browser Geolocation API**, **PowerShell `HttpListener`**, and headless Edge A4 PDF generation. |
| **PO6** | **The Engineer and Society** | **3** | Directly addresses urban commuter range anxiety in Bhopal (`MP-04`), incorporates accessibility (touch D-pad, responsive breakpoints), and informs users on public EV policies and RTO benefits. |
| **PO7** | **Environment and Sustainability** | **3** | Promotes clean electric mobility by simplifying EV charging access and quantifying environmental impact via the **Leaderboard** (`0.82 kg CO₂` saved per `kWh` charged) and Eco-Points incentives. |
| **PO8** | **Ethics** | **2** | Implements transparent pricing (`5%` GST & reservation fee breakdown), role-separated admin controls, HTML escaping in `VoltChatbot`, and honest documentation distinguishing simulated components from live gateways. |
| **PO9** | **Individual and Team Work** | **2** | Built with decoupled IIFE modules (`VoltApp`, `VoltMap`, `VoltBooking`, `VoltSnake`, `VoltChatbot`, `VoltAdmin`, `VoltStore`) enabling clean parallel module ownership and integration. |
| **PO10** | **Communication** | **3** | Documented via an extensive engineering project report (Markdown, HTML, PDF) containing architecture diagrams, ER schemas, 20-station directory, and a 22-case test matrix. |
| **PO11** | **Project Management and Finance** | **2** | Models realistic Indian EV unit economics (`₹12–₹19/kWh`, ₹20 advance fee, ₹25 Eco-Point discounts, Admin revenue KPIs) and achieves zero infrastructure cost via open-source/local tooling. |
| **PO12** | **Life-Long Learning** | **3** | Adapts to evolving web/mapping ecosystems (replacing newly gated CARTO tiles with CSS-dark-filtered OSM + Esri + SVG vector fallback) and establishes a growth path toward PostGIS, Razorpay, and OCPP 2.0.1. |

*Table 10.1: Program Outcomes (`PO1`–`PO12`) Mapping & Justification.*

### 10.3 Program Specific Outcomes (PSO1–PSO3)

| PSO | Program Specific Outcome Statement | Level | Alignment in VoltBhopal |
| :--- | :--- | :---: | :--- |
| **PSO1** | **Full-Stack Web & Geospatial Application Engineering:** Design and build responsive, modular, fault-tolerant web applications using modern frontend technologies and location-based services. | **3** | Implemented zero-build SPA (`HTML5`, `CSS3`, `ES6+`), reactive `VoltStore`, Haversine GPS sorting, and 3-tier resilient Leaflet/SVG mapping across 20 Bhopal stations. |
| **PSO2** | **Data Modeling, FinTech Workflows & Domain Automation:** Structure entity schemas, enforce transactional integrity, and build domain-specific decision and analytics systems. | **3** | Built slot-collision prevention, 5% GST payment gateway simulation (`VoltPay`), closed-loop Admin issue triage, dynamic CO₂ leaderboard, and India/MP EV AI intent engine (`VoltAI`). |
| **PSO3** | **Quality Assurance, Deployment & Emerging Mobility Tech:** Test, debug, document, and prepare software systems for scalable real-world deployment. | **3** | Executed static DOM integrity checks, resolved hidden-container & tile-fallback defects, deployed via `start-server.ps1`, and architected a cloud/OCPP 2.0.1 production upgrade path. |

*Table 10.2: Program Specific Outcomes (`PSO1`–`PSO3`) Alignment.*

### 10.4 CO–PO–PSO Correlation Matrix
*(Correlation Levels: **3** = High, **2** = Moderate, **1** = Low)*

| CO \ PO-PSO | PO1 | PO2 | PO3 | PO4 | PO5 | PO6 | PO7 | PO8 | PO9 | PO10 | PO11 | PO12 | PSO1 | PSO2 | PSO3 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **CO1 (Domain & Policy Analysis)** | 3 | 3 | 1 | 2 | 1 | 3 | 3 | 2 | 1 | 2 | 2 | 2 | 1 | 3 | 1 |
| **CO2 (Architecture & Data Modeling)** | 3 | 2 | 3 | 1 | 2 | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 2 |
| **CO3 (Core Modules Implementation)** | 3 | 3 | 3 | 2 | 3 | 3 | 3 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 2 |
| **CO4 (Testing, Debugging & Docs)** | 2 | 3 | 2 | 3 | 3 | 1 | 1 | 2 | 2 | 3 | 1 | 3 | 2 | 2 | 3 |
| **Average Mapping** | **2.75** | **2.75** | **2.25** | **2.00** | **2.25** | **2.00** | **2.00** | **2.00** | **1.75** | **2.25** | **1.75** | **2.50** | **2.25** | **2.75** | **2.00** |

*Table 10.3: CO–PO–PSO Correlation Matrix.*

---

## CHAPTER 11: CONCLUSION & REFERENCES

### 11.1 Conclusion
**VoltBhopal** demonstrates how thoughtful full-stack web engineering can unify fragmented urban EV charging infrastructure into a cohesive, intuitive, and resilient platform tailored specifically for **Bhopal (MP-04)** and Indian EV standards. By combining an authentication-gated starting portal with direct Admin access, 20 realistic Bhopal charging hubs, a 3-tier resilient mapping engine, Haversine Near-Me sorting, conflict-free advance slot reservations, an Indian 5% GST payment workflow, closed-loop fault reporting, community CO₂ leaderboards, a Cyber-Snake arcade, and a localized EV AI assistant inside **5,174 lines of zero-build code**, the project provides both an immediately usable prototype and a clear architectural blueprint for production smart-city deployment.

### 11.2 Technical References
1. Leaflet — An Open-Source JavaScript Library for Interactive Maps (v1.9.4): https://leafletjs.com/
2. OpenStreetMap & CARTO Basemap Attribution Guidelines: https://www.openstreetmap.org/copyright
3. Ministry of Heavy Industries, Government of India — PM E-DRIVE Scheme & EV Infrastructure Guidelines.
4. Bureau of Indian Standards (BIS) — IS 17017 / CCS2, Type 2, Bharat DC-001 & LECCS EV Charging Standards.
5. W3C Geolocation API, HTML5 Canvas 2D Context, and Web Storage (`localStorage`) Specifications.
6. Microsoft .NET `System.Net.HttpListener` Documentation for Local PowerShell Static Serving.

---

## APPENDIX A: CORE SOURCE CODE & CONFIGURATION REFERENCE

### A.1 Haversine Distance & 3-Tier Map Fallback (`js/map.js`)
```javascript
function calcDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
```

### A.2 Slot Conflict Check & 5% Indian EV GST Calculation (`js/booking.js`)
```javascript
if (bookingMode === 'advance') {
  const conflict = state.bookings.find(
    (b) =>
      b.stationId === st.id &&
      b.date === date &&
      b.slot === slot &&
      b.connector === connector &&
      b.status !== 'Cancelled'
  );
  if (conflict) {
    window.VoltApp.toast('⚠ That time slot & connector is already booked!');
    return;
  }
}
const energyFee = kwh * st.pricePerKwh;
const slotFee = bookingMode === 'advance' ? 20 : 0;
const gst = Math.round((energyFee + slotFee) * 0.05);
const total = energyFee + slotFee + gst;
```

### A.3 Zero-Dependency PowerShell Static Server (`start-server.ps1`)
```powershell
$port = 8765
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
```
