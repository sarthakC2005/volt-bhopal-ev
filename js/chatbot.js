/* =========================================================
   VoltBhopal // VoltAI — India & Bhopal EV Assistant
   ========================================================= */
window.VoltChatbot = (function () {
  function init() {
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const clearBtn = document.getElementById('clear-chat-btn');

    renderWelcome();

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      askQuestion(q);
    });

    document.querySelectorAll('#chat-suggestions .chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => askQuestion(btn.dataset.q));
    });

    clearBtn?.addEventListener('click', () => {
      document.getElementById('chat-messages').innerHTML = '';
      renderWelcome();
    });
  }

  function renderWelcome() {
    appendMessage(
      'bot',
      `Namaste! ⚡ I am **VoltAI**, your India & Bhopal EV Intelligence Assistant.\n\nAsk me about:\n• Live Bhopal chargers (MP Nagar, DB Mall, Kolar Rd, Arera, Shahpura, Airport, BHEL, Hoshangabad Rd)\n• PM E-DRIVE & Madhya Pradesh EV subsidies / RTO benefits\n• Tata Nexon.ev, MG ZS EV, Mahindra BE 6, Ather 450X charging times\n• Highway trips like Bhopal → Indore, Ujjain, or Sanchi!`
    );
  }

  function appendMessage(sender, text) {
    const box = document.getElementById('chat-messages');
    if (!box) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    // Lightweight markdown formatting (**bold** and line breaks)
    const formatted = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br/>');
    div.innerHTML = formatted;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function askQuestion(query) {
    appendMessage('user', query);
    setTimeout(() => {
      const reply = generateIndiaEvReply(query);
      appendMessage('bot', reply);
    }, 260);
  }

  function generateIndiaEvReply(rawQuery) {
    const q = rawQuery.toLowerCase();
    const state = window.VoltStore.getState();
    const stations = state.stations;

    // 1. Live Bhopal area lookup
    const areaKeywords = [
      'mp nagar', 'db mall', 'db city', 'arera', 'kolar', 'shahpura',
      'habibganj', 'rani kamalapati', 'isbt', 'hoshangabad', 'bawadiya',
      'gulmohar', 'misrod', 'bhel', 'govindpura', 'jk road', 'new market',
      'tt nagar', 'lalghati', 'airport', 'bairagarh', 'ayodhya', 'chuna bhatti'
    ];

    const matchedArea = areaKeywords.find((k) => q.includes(k));
    if (matchedArea) {
      const hits = stations.filter(
        (s) =>
          s.area.toLowerCase().includes(matchedArea) ||
          s.address.toLowerCase().includes(matchedArea) ||
          s.name.toLowerCase().includes(matchedArea)
      );
      if (hits.length) {
        const lines = hits
          .map(
            (s) =>
              `• **${s.name}** (${s.status.toUpperCase()}) — ${s.powerKw} kW, ₹${s.pricePerKwh}/kWh\n  📍 ${s.address}`
          )
          .join('\n');
        return `Here is the live Bhopal grid status matching **"${matchedArea}"**:\n\n${lines}\n\n💡 Tip: Switch to **Map & Book** to reserve a slot or launch 1-tap navigation!`;
      }
    }

    // 2. Cheapest or fastest in Bhopal
    if (q.includes('cheap') || q.includes('lowest') || q.includes('price') || q.includes('tariff') || q.includes('cost')) {
      const sorted = [...stations].sort((a, b) => a.pricePerKwh - b.pricePerKwh).slice(0, 4);
      const lines = sorted.map((s) => `• **${s.name}** (${s.area}) — **₹${s.pricePerKwh}/kWh** [${s.status.toUpperCase()}]`).join('\n');
      return `💰 **Most Affordable Bhopal Chargers Right Now:**\n${lines}\n\nPublic EV charging across India also qualifies for a **5% GST** rate, and redeeming **50 Volt Eco-Points** gives ₹25 off your booking!`;
    }

    if (q.includes('fast') || q.includes('120') || q.includes('hyper') || q.includes('quick')) {
      const fastest = [...stations].filter((s) => s.status === 'available').sort((a, b) => b.powerKw - a.powerKw).slice(0, 3);
      const lines = fastest.map((s) => `• **${s.name}** (${s.area}) — **${s.powerKw} kW DC** • ₹${s.pricePerKwh}/kWh`).join('\n');
      return `⚡ **Fastest Available Chargers in Bhopal:**\n${lines}\n\nNote: **Jio-bp pulse Bawadiya Kalan (120 kW)** can charge a Tata Nexon.ev LR (10–80%) in ~38 minutes!`;
    }

    // 3. Subsidies, PM E-DRIVE & MP EV Policy
    if (q.includes('subsid') || q.includes('policy') || q.includes('rto') || q.includes('fame') || q.includes('pm e-drive') || q.includes('tax') || q.includes('mp ')) {
      return `🇮🇳 **India & Madhya Pradesh EV Policies:**\n• **PM E-DRIVE Scheme:** Central government demand incentives supporting electric 2-wheelers, 3-wheelers, e-buses, and nationwide public fast-charging infrastructure.\n• **GST Advantage:** Electric vehicles and EV charging services carry a reduced **5% GST** across India (vs 28%+ on ICE vehicles).\n• **Madhya Pradesh EV Policy:** Offers significant **RTO road tax & registration fee exemptions** for EVs registered in MP (including MP-04 Bhopal), plus preferential commercial parking & DISCOM EV tariffs (~₹6–₹7/unit for dedicated home/workplace EV meters).`;
    }

    // 4. Connectors in India
    if (q.includes('ccs2') || q.includes('type 2') || q.includes('bharat') || q.includes('connector') || q.includes('plug') || q.includes('chademo')) {
      return `🔌 **EV Connector Standards in India:**\n• **CCS2 (Combined Charging System 2):** The national DC Fast Charging standard (30–120+ kW) used by **Tata Nexon.ev, Punch.ev, Tiago.ev, MG ZS EV, Mahindra BE 6 / XUV400, Hyundai Creta EV, BYD Atto 3**.\n• **Type 2 (AC):** Standard 7.2 kW – 22 kW AC charging for malls, offices & residential hubs.\n• **Bharat DC-001 (15 kW):** Older 48V–72V fleet EVs (early Tigor EV / e-Verito).\n• **Ather Grid / LECCS:** Dedicated fast AC/DC standard for Indian electric 2-wheelers like **Ather 450X, Rizta, and Vida**.`;
    }

    // 5. Highway Trips from Bhopal
    if (q.includes('indore') || q.includes('ujjain') || q.includes('sanchi') || q.includes('jabalpur') || q.includes('highway') || q.includes('trip') || q.includes('range')) {
      return `🛣️ **Popular EV Highway Corridors from Bhopal:**\n• **Bhopal → Indore (~190 km):** Easily doable in one charge on Tata Nexon.ev LR / MG ZS EV / Mahindra BE 6. Top up at **BPCL Halalpura Lalghati Hub** before exiting Bhopal, with mid-way DC fast chargers at **Sehore & Dewas Bypass**.\n• **Bhopal → Ujjain (~195 km):** Recommended top-up at **Lalghati / Airport Road** before heading onto NH-46/SH-18.\n• **Bhopal → Sanchi (~48 km):** Easy round trip without intermediate charging (use **EV Urjaa Avital Ayodhya Bypass** on return).\n• **Pro Tip:** Keep cruise speed around **80–90 km/h** on Indian expressways for 15–20% extra real-world range.`;
    }

    // 6. Specific Indian EV Models
    if (q.includes('nexon') || q.includes('tiago') || q.includes('punch') || q.includes('mg') || q.includes('ather') || q.includes('ola') || q.includes('mahindra') || q.includes('byd') || q.includes('tata')) {
      return `🚗 **Popular Indian EVs & Bhopal Charging Guide:**\n• **Tata Nexon.ev (45 kWh):** ~350–390 km real-world range; CCS2 DC fast charge 10–80% in ~40 mins.\n• **Tata Tiago.ev / Punch.ev:** CCS2 DC fast charge 10–80% in ~55 mins; ideal for Bhopal city commutes.\n• **MG ZS EV / Windsor EV:** ~320–420 km range; supports up to 50–75 kW CCS2 DC.\n• **Mahindra BE 6:** Up to 175 kW ultra-fast CCS2; best paired with **120 kW Jio-bp Bawadiya Kalan**.\n• **Ather 450X / Ola S1 Pro:** Use **Ather Grid** or 15A sockets at **Arera E-6, Ecoplug MP Nagar, New Market BSNL Hub, or ChargeOon Kolar**.`;
    }

    // Default intelligent summary using live grid counts
    const avail = stations.filter((s) => s.status === 'available').length;
    return `⚡ Right now in **Bhopal**, **${avail} out of ${stations.length}** charging hubs are **Available**.\n\nTry asking me:\n• *"Which chargers are open in MP Nagar or Kolar Road?"*\n• *"What is the cheapest station in Bhopal?"*\n• *"Tell me about MP EV subsidy & PM E-DRIVE"*\n• *"Can I drive from Bhopal to Indore in an EV?"*`;
  }

  return {
    init,
    askQuestion
  };
})();
