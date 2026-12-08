/* =========================================================
   VoltBhopal // Reactive State & LocalStorage Persistence
   ========================================================= */
(function () {
  const STORAGE_KEY = 'volt_bhopal_state_v1';

  const defaultState = {
    user: null, // { id, name, email, role: 'driver'|'admin', vehicle, zone, sessions, kwh, ecoPoints }
    stations: JSON.parse(JSON.stringify(window.VOLT_DATA.STATIONS)),
    bookings: [
      {
        id: 'BK-90214',
        userId: 'demo-driver',
        userName: 'Siddharth Chourasia',
        stationId: 'bpl-01',
        stationName: 'Statiq MLCP Hyper-Hub',
        date: new Date().toISOString().slice(0, 10),
        slot: '18:00 - 19:00',
        mode: 'advance',
        connector: 'CCS2',
        kwh: 28,
        vehicle: 'Tata Nexon.ev LR',
        regNo: 'MP 04 EV 2026',
        amount: 470,
        paymentMethod: 'UPI (bhopal.ev@okicici)',
        txnId: 'TXN_IN_882104',
        status: 'Confirmed'
      }
    ],
    issues: JSON.parse(JSON.stringify(window.VOLT_DATA.ISSUES_SEED)),
    leaderboard: JSON.parse(JSON.stringify(window.VOLT_DATA.LEADERBOARD_SEED)),
    snakeHighScore: 140,
    userLocation: null // { lat, lng, label }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(defaultState)),
        ...parsed
      };
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  let state = loadState();
  const listeners = new Set();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function notify() {
    saveState();
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  window.VoltStore = {
    getState: () => state,

    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    login: (userObj) => {
      state.user = userObj;
      // Ensure user exists in leaderboard
      const existing = state.leaderboard.find((u) => u.id === userObj.id || u.name === userObj.name);
      if (!existing) {
        state.leaderboard.push({
          id: userObj.id,
          name: userObj.name,
          vehicle: userObj.vehicle || 'Tata Nexon.ev LR',
          zone: userObj.zone || 'MP Nagar, Bhopal',
          sessions: userObj.sessions || 1,
          kwh: userObj.kwh || 28,
          co2Kg: Math.round((userObj.kwh || 28) * 0.82),
          badge: userObj.role === 'admin' ? 'Grid Admin' : 'Bhopal EV Driver',
          monthKwh: userObj.kwh || 28
        });
      }
      notify();
    },

    logout: () => {
      state.user = null;
      notify();
    },

    setUserLocation: (lat, lng, label) => {
      state.userLocation = { lat, lng, label };
      notify();
    },

    addBooking: (booking, ecoPointsUsed = 0) => {
      state.bookings.unshift(booking);
      if (state.user) {
        state.user.sessions = (state.user.sessions || 0) + 1;
        state.user.kwh = (state.user.kwh || 0) + Number(booking.kwh);
        const earned = Math.max(10, Math.round(Number(booking.kwh) * 0.8));
        state.user.ecoPoints = Math.max(0, (state.user.ecoPoints || 120) - ecoPointsUsed + earned);

        const lbEntry = state.leaderboard.find((u) => u.id === state.user.id || u.name === state.user.name);
        if (lbEntry) {
          lbEntry.sessions += 1;
          lbEntry.kwh += Number(booking.kwh);
          lbEntry.monthKwh += Number(booking.kwh);
          lbEntry.co2Kg = Math.round(lbEntry.kwh * 0.82);
        }
      }
      notify();
    },

    cancelBooking: (bookingId) => {
      const bk = state.bookings.find((b) => b.id === bookingId);
      if (bk) bk.status = 'Cancelled';
      notify();
    },

    addIssue: (issue) => {
      state.issues.unshift(issue);
      notify();
    },

    updateIssueStatus: (issueId, newStatus) => {
      const iss = state.issues.find((i) => i.id === issueId);
      if (iss) iss.status = newStatus;
      notify();
    },

    updateStation: (stationId, patch) => {
      const st = state.stations.find((s) => s.id === stationId);
      if (!st) return;
      Object.assign(st, patch);
      // Sync connector free counts with status overrides
      if (patch.status === 'maintenance') {
        st.connectors.forEach((c) => { c.free = 0; });
      } else if (patch.status === 'available') {
        st.connectors.forEach((c) => { if (c.free === 0) c.free = Math.max(1, c.total - 1); });
      }
      notify();
    },

    addStation: (station) => {
      state.stations.unshift(station);
      notify();
    },

    updateSnakeHighScore: (score) => {
      if (score > state.snakeHighScore) {
        state.snakeHighScore = score;
      }
      if (state.user && score >= 50) {
        state.user.ecoPoints = (state.user.ecoPoints || 120) + 10;
      }
      notify();
    },

    addEcoPoints: (pts) => {
      if (state.user) {
        state.user.ecoPoints = (state.user.ecoPoints || 120) + pts;
        notify();
      }
    },

    // Real-time simulated telemetry tick (updates connector availability gently)
    tickTelemetry: () => {
      const candidates = state.stations.filter((s) => s.status !== 'maintenance');
      if (!candidates.length) return;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      const conn = pick.connectors[0];
      if (!conn) return;
      if (pick.status === 'available' && Math.random() < 0.35) {
        conn.free = Math.max(0, conn.free - 1);
        const totalFree = pick.connectors.reduce((acc, c) => acc + c.free, 0);
        if (totalFree === 0) pick.status = 'busy';
      } else if (pick.status === 'busy' && Math.random() < 0.45) {
        conn.free = Math.min(conn.total, conn.free + 1);
        const totalFree = pick.connectors.reduce((acc, c) => acc + c.free, 0);
        if (totalFree > 0) pick.status = 'available';
      }
      notify();
    }
  };
})();
