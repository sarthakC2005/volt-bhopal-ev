/* =========================================================
   VoltBhopal // Authentic Bhopal & India EV Dataset
   ========================================================= */
window.VOLT_DATA = {
  BHOPAL_CENTER: { lat: 23.2332, lng: 77.4343 }, // MP Nagar / DB Mall hub

  STATIONS: [
    {
      id: 'bpl-01',
      name: 'Statiq MLCP Hyper-Hub',
      network: 'Statiq',
      area: 'MP Nagar Zone-1',
      address: 'Multi-Level Car Parking (MLCP), Near Raja Bhoj Restaurant, Zone-I, MP Nagar, Bhopal, Madhya Pradesh 462011, India',
      lat: 23.2348,
      lng: 77.4339,
      status: 'available',
      pricePerKwh: 16,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 2 },
        { type: 'Type 2', power: '22 kW AC', total: 2, free: 1 }
      ],
      amenities: ['24x7 Open', 'Covered Parking', 'Cafe Nearby', 'Security'],
      rating: 4.8
    },
    {
      id: 'bpl-02',
      name: 'Evdoq DB City Mall Basement',
      network: 'Evdoq',
      area: 'Arera Hills / DB Mall',
      address: 'Basement Level B3, DB City Mall, Zone-I, Arera Hills, Bhopal, Madhya Pradesh 462011, India',
      lat: 23.2330,
      lng: 77.4302,
      status: 'busy',
      pricePerKwh: 18,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 0 },
        { type: 'Type 2', power: '7.4 kW AC', total: 2, free: 1 }
      ],
      amenities: ['Mall Food Court', 'Restrooms', 'Wi-Fi', 'Valet'],
      rating: 4.7
    },
    {
      id: 'bpl-03',
      name: 'ChargeOon MP Nagar Lounge',
      network: 'ChargeOon',
      area: 'MP Nagar Zone-1',
      address: 'Plot 14, Behind DB City Mall, Zone-I, MP Nagar, Bhopal, Madhya Pradesh 462011, India',
      lat: 23.2314,
      lng: 77.4326,
      status: 'available',
      pricePerKwh: 15,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 2 },
        { type: 'Bharat DC-001', power: '15 kW DC', total: 1, free: 1 }
      ],
      amenities: ['Driver Lounge', '24x7 Open', 'Cold Beverages'],
      rating: 4.6
    },
    {
      id: 'bpl-04',
      name: 'Ecoplug Zone-1 Express',
      network: 'Ecoplug',
      area: 'MP Nagar Zone-1',
      address: 'Shop 22, Commercial Complex, MP Nagar Zone-I, Bhopal, Madhya Pradesh 462011, India',
      lat: 23.2359,
      lng: 77.4368,
      status: 'available',
      pricePerKwh: 13,
      powerKw: 22,
      connectors: [
        { type: 'Type 2', power: '22 kW AC', total: 2, free: 2 },
        { type: 'Ather Grid', power: '3.3 kW', total: 2, free: 2 }
      ],
      amenities: ['2W & 4W Friendly', 'CCTV'],
      rating: 4.4
    },
    {
      id: 'bpl-05',
      name: 'ChargeOon Sarvadharm Kolar',
      network: 'ChargeOon',
      area: 'Kolar Road',
      address: 'Near Sarvadharm Square, Main Kolar Road, Bhopal, Madhya Pradesh 462042, India',
      lat: 23.1865,
      lng: 77.4192,
      status: 'available',
      pricePerKwh: 16,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 1 },
        { type: 'Type 2', power: '22 kW AC', total: 2, free: 2 }
      ],
      amenities: ['24x7 Open', '15A Multi-Socket', 'Tea Stall'],
      rating: 4.7
    },
    {
      id: 'bpl-06',
      name: 'Rachna Trade Centre EV Point',
      network: 'Adani Total / Independent',
      area: 'Chuna Bhatti / Kolar',
      address: 'Rachna Trade Centre, Plot No. 54, Near PNB Bank, Chuna Bhatti, Kolar Road, Bhopal, Madhya Pradesh 462016, India',
      lat: 23.2041,
      lng: 77.4148,
      status: 'available',
      pricePerKwh: 14,
      powerKw: 30,
      connectors: [
        { type: 'CCS2', power: '30 kW DC', total: 1, free: 1 },
        { type: 'Type 2', power: '7.4 kW AC', total: 2, free: 1 }
      ],
      amenities: ['ATM Nearby', 'Easy Exit'],
      rating: 4.5
    },
    {
      id: 'bpl-07',
      name: 'Arera E-6 Tata & Ather Hub',
      network: 'Tata Power EZ Charge',
      area: 'Arera Colony',
      address: 'Sector E-6, Near Arera Convent School, Arera Colony, Bhopal, Madhya Pradesh 462016, India',
      lat: 23.2142,
      lng: 77.4375,
      status: 'available',
      pricePerKwh: 12,
      powerKw: 22,
      connectors: [
        { type: 'Type 2', power: '7.4 kW AC', total: 2, free: 2 },
        { type: 'Ather Grid', power: '3.3 kW', total: 2, free: 1 }
      ],
      amenities: ['Residential Hub', 'Shaded Bay'],
      rating: 4.5
    },
    {
      id: 'bpl-08',
      name: 'Statiq Shahpura Lakefront',
      network: 'Statiq',
      area: 'Shahpura',
      address: 'Opp. Shahpura Lake Promenade, Sector B, Shahpura, Bhopal, Madhya Pradesh 462016, India',
      lat: 23.2008,
      lng: 77.4256,
      status: 'available',
      pricePerKwh: 16,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 2 },
        { type: 'Type 2', power: '22 kW AC', total: 1, free: 1 }
      ],
      amenities: ['Lake View Walk', '24x7 Open', 'Cafes'],
      rating: 4.9
    },
    {
      id: 'bpl-09',
      name: 'EV Cosmos Chetak Bridge',
      network: 'EV Cosmos',
      area: 'Habibganj / Chetak Bridge',
      address: 'Near Chetak Bridge Flyover, Habibganj Road, Bhopal, Madhya Pradesh 462023, India',
      lat: 23.2339,
      lng: 77.4426,
      status: 'busy',
      pricePerKwh: 17,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW Dual Gun', total: 2, free: 0 },
        { type: 'Type 2', power: '22 kW AC', total: 1, free: 1 }
      ],
      amenities: ['Dual Gun Fast DC', 'Highway Link'],
      rating: 4.6
    },
    {
      id: 'bpl-10',
      name: 'Evdoq Bansal Plaza (Rani Kamalapati)',
      network: 'Evdoq',
      area: 'Rani Kamalapati Station',
      address: 'Ground Floor Parking Zone, Bansal Plaza Mall, Near Rani Kamalapati Railway Station, Bhopal, Madhya Pradesh 462016, India',
      lat: 23.2212,
      lng: 77.4384,
      status: 'available',
      pricePerKwh: 17,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 1 },
        { type: 'Type 2', power: '22 kW AC', total: 2, free: 2 }
      ],
      amenities: ['Railway Station Access', 'Mall Lounge', '24x7'],
      rating: 4.8
    },
    {
      id: 'bpl-11',
      name: 'ISBT Habibganj Transit Hub',
      network: 'Bhopal Smart City / EESL',
      area: 'ISBT Habibganj',
      address: 'Inter-State Bus Terminal (ISBT) Complex, Habibganj, Bhopal, Madhya Pradesh 462023, India',
      lat: 23.2291,
      lng: 77.4437,
      status: 'available',
      pricePerKwh: 14,
      powerKw: 50,
      connectors: [
        { type: 'CCS2', power: '50 kW DC', total: 2, free: 2 },
        { type: 'Bharat DC-001', power: '15 kW DC', total: 2, free: 1 }
      ],
      amenities: ['Fleet Friendly', 'Restrooms', '24x7 Security'],
      rating: 4.4
    },
    {
      id: 'bpl-12',
      name: 'Jio-bp pulse Bawadiya Kalan',
      network: 'Jio-bp pulse',
      area: 'Hoshangabad Road',
      address: 'Near Aakriti Ecocity, Bawadiya Kalan / Salaiya Corridor, Narmadapuram Rd, Bhopal, Madhya Pradesh 462026, India',
      lat: 23.1852,
      lng: 77.4561,
      status: 'available',
      pricePerKwh: 19,
      powerKw: 120,
      connectors: [
        { type: 'CCS2', power: '120 kW Ultra-Fast', total: 2, free: 2 },
        { type: 'Type 2', power: '22 kW AC', total: 1, free: 1 }
      ],
      amenities: ['Wild Bean Cafe', 'Ultra-Fast 120kW', '24x7 Open'],
      rating: 4.9
    },
    {
      id: 'bpl-13',
      name: 'Tata Power COCO Gulmohar',
      network: 'Tata Power EZ Charge',
      area: 'Gulmohar / Rohit Nagar',
      address: 'Near Extoll College, Rohit Nagar, Gulmohar Colony, Bhopal, Madhya Pradesh 462039, India',
      lat: 23.1924,
      lng: 77.4412,
      status: 'available',
      pricePerKwh: 18,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 1 },
        { type: 'CHAdeMO', power: '50 kW DC', total: 1, free: 1 }
      ],
      amenities: ['24x7 Open', 'Highway Access', 'CCTV'],
      rating: 4.7
    },
    {
      id: 'bpl-14',
      name: 'Statiq CI Hyundai Misrod',
      network: 'Statiq',
      area: 'Misrod / NH-12',
      address: 'Service Road, Inside CI Hyundai Showroom, Akbarpura, Hoshangabad Road, Bhopal, Madhya Pradesh 462047, India',
      lat: 23.1649,
      lng: 77.4658,
      status: 'maintenance',
      pricePerKwh: 17,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 1, free: 0 },
        { type: 'Type 2', power: '7.4 kW AC', total: 1, free: 0 }
      ],
      amenities: ['Showroom Lounge', 'NH-46 Corridor'],
      rating: 4.2
    },
    {
      id: 'bpl-15',
      name: 'Tata Power JK Road Govindpura',
      network: 'Tata Power EZ Charge',
      area: 'BHEL / Govindpura',
      address: 'Plot 56/57, Varenyam Motors, JK Road, Govindpura Industrial Area, Bhopal, Madhya Pradesh 462023, India',
      lat: 23.2496,
      lng: 77.4631,
      status: 'available',
      pricePerKwh: 17,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 2 },
        { type: 'CHAdeMO', power: '50 kW DC', total: 1, free: 1 },
        { type: 'Type 2', power: '7.4 kW AC', total: 1, free: 1 }
      ],
      amenities: ['Service Center', 'Industrial Hub', 'Waiting Area'],
      rating: 4.6
    },
    {
      id: 'bpl-16',
      name: 'ChargeZone Durgesh Vihar BHEL',
      network: 'ChargeZone',
      area: 'BHEL / JK Road',
      address: 'Durgesh Vihar, JK Road, Near BHEL Gate Sector, Govindpura, Bhopal, Madhya Pradesh 462023, India',
      lat: 23.2573,
      lng: 77.4685,
      status: 'busy',
      pricePerKwh: 18,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 0 },
        { type: 'Type 2', power: '22 kW AC', total: 1, free: 1 }
      ],
      amenities: ['24x7 Open', 'Highway Link'],
      rating: 4.5
    },
    {
      id: 'bpl-17',
      name: 'New Market / TT Nagar Smart Hub',
      network: 'Bhopal Smart City / HP e-Charge',
      area: 'New Market / TT Nagar',
      address: 'Bhadbhada Road, Near BSNL Office, South TT Nagar, Bhopal, Madhya Pradesh 462003, India',
      lat: 23.2341,
      lng: 77.3992,
      status: 'available',
      pricePerKwh: 14,
      powerKw: 30,
      connectors: [
        { type: 'CCS2', power: '30 kW DC', total: 1, free: 1 },
        { type: 'Type 2', power: '22 kW AC', total: 2, free: 2 },
        { type: 'Ather Grid', power: '3.3 kW', total: 2, free: 2 }
      ],
      amenities: ['New Market Walk', 'Smart City Zone', '24x7'],
      rating: 4.7
    },
    {
      id: 'bpl-18',
      name: 'BPCL Halalpura Lalghati Hub',
      network: 'BPCL eDrive / Statiq',
      area: 'Lalghati / VIP Road',
      address: 'Smart City BPCL Outlet, Halalpura Junction, Lalghati VIP Road, Bhopal, Madhya Pradesh 462030, India',
      lat: 23.2704,
      lng: 77.3679,
      status: 'available',
      pricePerKwh: 16,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 1 },
        { type: 'Type 2', power: '22 kW AC', total: 1, free: 1 }
      ],
      amenities: ['Fuel Mart', 'Air & Wash', 'Indore Highway Gate'],
      rating: 4.6
    },
    {
      id: 'bpl-19',
      name: 'Terra Charge Raja Bhoj Airport',
      network: 'Terra Charge / BPCL',
      area: 'Airport Road / Bairagarh',
      address: 'Siraj Dokadia Road, Near Raja Bhoj International Airport, Laukhedi, Bhopal, Madhya Pradesh 462030, India',
      lat: 23.2874,
      lng: 77.3408,
      status: 'available',
      pricePerKwh: 18,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 2 },
        { type: 'Type 2', power: '22 kW AC', total: 2, free: 2 }
      ],
      amenities: ['Airport Access', '24x7 Open', 'Lounge'],
      rating: 4.8
    },
    {
      id: 'bpl-20',
      name: 'EV Urjaa Avital Ayodhya Bypass',
      network: 'EV Urjaa / Avital',
      area: 'Ayodhya Bypass',
      address: 'Adjacent Venus Hospital, Ayodhya Bypass Road, Bhopal, Madhya Pradesh 462041, India',
      lat: 23.2768,
      lng: 77.4589,
      status: 'available',
      pricePerKwh: 15,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 2 },
        { type: 'Bharat DC-001', power: '15 kW DC', total: 1, free: 1 }
      ],
      amenities: ['Bypass Corridor', '24x7 Open', 'Restroom'],
      rating: 4.5
    }
  ],

  LEADERBOARD_SEED: [
    { id: 'lb-1', name: 'Aarav Deshmukh', vehicle: 'Tata Nexon.ev LR', zone: 'Arera Colony, Bhopal', sessions: 64, kwh: 1842, co2Kg: 1510, badge: 'Bhopal Grid Legend', monthKwh: 410 },
    { id: 'lb-2', name: 'Priya Nair', vehicle: 'MG ZS EV', zone: 'MP Nagar, Bhopal', sessions: 58, kwh: 1620, co2Kg: 1328, badge: 'Zero Emission Hero', monthKwh: 385 },
    { id: 'lb-3', name: 'Rohan Tiwari', vehicle: 'Mahindra BE 6', zone: 'Kolar Road, Bhopal', sessions: 49, kwh: 1495, co2Kg: 1226, badge: 'Hyper-DC Pioneer', monthKwh: 342 },
    { id: 'lb-4', name: 'Ananya Verma', vehicle: 'Tata Punch.ev', zone: 'Shahpura, Bhopal', sessions: 44, kwh: 1180, co2Kg: 968, badge: '1000+ kWh Club', monthKwh: 290 },
    { id: 'lb-5', name: 'Vikram Singhania', vehicle: 'BYD Atto 3', zone: 'Indore–Bhopal Corridor', sessions: 37, kwh: 1094, co2Kg: 897, badge: 'Highway Voyager', monthKwh: 260 },
    { id: 'lb-6', name: 'Kabir Malhotra', vehicle: 'Ather 450X', zone: 'New Market, Bhopal', sessions: 82, kwh: 740, co2Kg: 607, badge: '2W Urban Sprinter', monthKwh: 215 },
    { id: 'lb-7', name: 'Sneha Kulkarni', vehicle: 'Tata Tiago.ev', zone: 'BHEL Govindpura, Bhopal', sessions: 31, kwh: 685, co2Kg: 562, badge: 'Green Commuter', monthKwh: 178 }
  ],

  ISSUES_SEED: [
    {
      id: 'ISS-4091',
      stationId: 'bpl-14',
      stationName: 'Statiq CI Hyundai Misrod',
      type: 'Power Outage / Grid Fault',
      severity: 'Critical',
      description: 'Transformer maintenance near Akbarpura service road; CCS2 gun showing offline.',
      reportedBy: 'Rohan Tiwari',
      status: 'Investigating',
      createdAt: '2026-12-07 14:20'
    },
    {
      id: 'ISS-4088',
      stationId: 'bpl-02',
      stationName: 'Evdoq DB City Mall Basement',
      type: 'Charging Bay Blocked',
      severity: 'Medium',
      description: 'Non-EV car parked in Bay #2 near B3 pillar.',
      reportedBy: 'Priya Nair',
      status: 'Open',
      createdAt: '2026-12-07 17:45'
    }
  ],

  TECH_STACK: [
    {
      layer: 'FRONTEND & UI ENGINE',
      title: 'Zero-Build Futuristic SPA',
      desc: 'Semantic HTML5, custom CSS3 glassmorphism & neon cyber-grid tokens, and modular ES6+ JavaScript architecture.',
      tags: ['HTML5', 'CSS3 Variables', 'ES6+ Modules', 'Space Grotesk']
    },
    {
      layer: 'MAPPING & GEOLOCATION',
      title: 'Leaflet.js + Haversine Engine',
      desc: 'DarkMatter OpenStreetMap tile layer with automatic vector-grid fallback, live GPS Near-Me sorting, and neon route plotting.',
      tags: ['Leaflet 1.9', 'CartoDB Dark', 'Geolocation API', 'Google Maps Deep-Link']
    },
    {
      layer: 'REAL-TIME & PERSISTENCE',
      title: 'Reactive Store & Telemetry Loop',
      desc: 'Client-side reactive store backed by LocalStorage with simulated OCPP live connector load updates and conflict-free slot locking.',
      tags: ['Reactive Store', 'LocalStorage DB', 'OCPP-Ready Schema', 'Live Ticker']
    },
    {
      layer: 'PAYMENTS & INDIA COMPLIANCE',
      title: 'VoltPay India Gateway Simulation',
      desc: 'Multi-rail checkout supporting UPI QR/ID, RuPay/Visa Cards, NetBanking, VoltWallet, Eco-Points, and 5% EV GST billing.',
      tags: ['UPI / QR', '5% EV GST', 'Eco-Points Ledger', 'Digital Receipts']
    },
    {
      layer: 'ARCADE & AI ASSISTANT',
      title: 'HTML5 Canvas + India EV NLP',
      desc: '60fps Cyber-Snake arcade synced to EV battery progress plus an India & MP policy-aware AI assistant querying live grid state.',
      tags: ['HTML5 Canvas', 'Intent NLP', 'PM E-DRIVE Data', 'MP EV Policy']
    },
    {
      layer: 'PRODUCTION SCALE PATH',
      title: 'Cloud & Hardware Ready',
      desc: 'Designed for seamless drop-in upgrade to Node.js/FastAPI + PostgreSQL/PostGIS + OCPP 2.0.1 WebSockets + Razorpay API.',
      tags: ['Node / FastAPI', 'PostGIS', 'OCPP 2.0.1', 'Razorpay']
    }
  ]
};
