/* =========================================================
   VoltBhopal // Main Application Controller, Auth & Leaderboard
   ========================================================= */
window.VoltApp = (function () {
  let activeView = 'landing-auth';
  let authMode = 'login';
  let gateAuthMode = 'login';
  let lbFilter = 'all';

  function init() {
    bindNavigation();
    bindAuth();
    bindFilters();
    bindModals();
    renderTechStack();

    window.VoltBooking.init();
    window.VoltSnake.init();
    window.VoltChatbot.init();
    window.VoltAdmin.init();

    // Subscribe to reactive state changes
    window.VoltStore.subscribe(() => {
      renderAllViews();
    });

    const state = window.VoltStore.getState();
    activeView = state.user ? (state.user.role === 'admin' ? 'admin' : 'home') : 'landing-auth';
    renderAllViews();
    navigate(activeView);

    // Real-time simulated telemetry updates every 12 seconds
    setInterval(() => {
      window.VoltStore.tickTelemetry();
    }, 12000);
  }

  function bindNavigation() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => {
        navigate(el.dataset.nav);
      });
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('main-nav')?.classList.toggle('open');
    });

    document.getElementById('hero-near-me-btn')?.addEventListener('click', () => {
      navigate('stations');
      setTimeout(() => window.VoltMap.findNearMe(), 150);
    });

    document.getElementById('floating-ai-btn')?.addEventListener('click', () => {
      navigate('chatbot');
    });
  }

  function syncAuthVisibility() {
    const user = window.VoltStore.getState().user;
    const isLoggedIn = Boolean(user);

    document.getElementById('main-nav')?.classList.toggle('hidden', !isLoggedIn);
    document.getElementById('nav-bookings-btn')?.classList.toggle('hidden', !isLoggedIn);
    document.getElementById('mobile-menu-btn')?.classList.toggle('hidden', !isLoggedIn);

    const floatAi = document.getElementById('floating-ai-btn');
    if (floatAi) {
      floatAi.classList.toggle('hidden', !isLoggedIn || activeView === 'chatbot');
    }
  }

  function navigate(viewId) {
    const user = window.VoltStore.getState().user;
    if (!user && viewId !== 'landing-auth') {
      viewId = 'landing-auth';
    }
    if (user && viewId === 'landing-auth') {
      viewId = 'home';
    }

    activeView = viewId;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewId}`)?.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewId);
    });

    document.getElementById('main-nav')?.classList.remove('open');
    syncAuthVisibility();

    if (viewId === 'stations') {
      window.VoltMap.init();
    } else if (viewId === 'admin') {
      window.VoltAdmin.render();
    } else if (viewId === 'leaderboard') {
      renderLeaderboard();
    } else if (viewId === 'snake') {
      window.VoltSnake.updateBatteryHud();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bindFilters() {
    document.getElementById('station-search-input')?.addEventListener('input', () => window.VoltMap.render());
    document.getElementById('filter-status')?.addEventListener('change', () => window.VoltMap.render());
    document.getElementById('filter-connector')?.addEventListener('change', () => window.VoltMap.render());
    document.getElementById('near-me-btn')?.addEventListener('click', () => window.VoltMap.findNearMe());
    document.getElementById('simulate-gps-btn')?.addEventListener('click', () => window.VoltMap.simulateBhopalGps());
    document.getElementById('clear-route-btn')?.addEventListener('click', () => window.VoltMap.clearRoute());

    document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
      document.getElementById('station-search-input').value = '';
      document.getElementById('filter-status').value = 'all';
      document.getElementById('filter-connector').value = 'all';
      window.VoltMap.render();
    });

    document.querySelectorAll('[data-lb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-lb]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        lbFilter = btn.dataset.lb;
        renderLeaderboard();
      });
    });
  }

  function bindModals() {
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.classList.add('hidden');
      });
    });
  }

  function openModal(id) {
    document.getElementById(id)?.classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.add('hidden');
  }

  // ==================== AUTHENTICATION ====================
  function completeLogin(userObj, targetView) {
    window.VoltStore.login(userObj);
    const dest = targetView || (userObj.role === 'admin' ? 'admin' : 'home');
    navigate(dest);
  }

  function loginDemoDriver() {
    completeLogin(
      {
        id: 'demo-driver',
        name: 'Siddharth Chourasia',
        email: 'siddharth@bhopal.ev',
        role: 'driver',
        vehicle: 'Tata Nexon.ev LR',
        zone: 'Arera Colony, Bhopal',
        sessions: 14,
        kwh: 392,
        ecoPoints: 185
      },
      'home'
    );
    toast('⚡ Signed in as Demo EV Driver (Siddharth)');
  }

  function bindAuth() {
    document.getElementById('open-auth-btn')?.addEventListener('click', openAuthModal);

    // Starting Page Auth Tabs (Login vs Create Account)
    document.querySelectorAll('#gate-auth-tabs .auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        gateAuthMode = tab.dataset.gateMode;
        document.querySelectorAll('#gate-auth-tabs .auth-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        const isSignup = gateAuthMode === 'signup';
        document.querySelectorAll('.gate-signup-only').forEach((el) => el.classList.toggle('hidden', !isSignup));
        document.getElementById('gate-auth-title').textContent = isSignup
          ? 'Create Your VoltBhopal Account'
          : 'Sign In to Unlock Platform';
        document.getElementById('gate-submit-btn').textContent = isSignup
          ? 'Create Account & Enter App →'
          : 'Sign In & Enter App →';
      });
    });

    // Starting Page Auth Form
    document.getElementById('gate-auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('gate-email').value.trim();
      const nameInput = document.getElementById('gate-name').value.trim();
      const isAdminEmail = email.toLowerCase().includes('admin');
      const name =
        gateAuthMode === 'signup'
          ? nameInput || email.split('@')[0]
          : isAdminEmail
          ? 'Bhopal Grid Admin'
          : email.split('@')[0];

      completeLogin({
        id: 'user-' + email.toLowerCase().replace(/[^a-z0-9]/g, ''),
        name,
        email,
        role: isAdminEmail ? 'admin' : 'driver',
        vehicle: document.getElementById('gate-vehicle')?.value || 'Tata Nexon.ev LR',
        zone: document.getElementById('gate-zone')?.value.trim() || 'MP Nagar, Bhopal',
        sessions: 1,
        kwh: 28,
        ecoPoints: 120
      });
      toast(`⚡ Welcome to VoltBhopal, ${name}!`);
    });

    document.getElementById('start-demo-driver-btn')?.addEventListener('click', loginDemoDriver);
    document.getElementById('start-admin-panel-btn')?.addEventListener('click', () => {
      loginDemoAdmin();
    });

    // Modal Auth Tabs
    document.querySelectorAll('#auth-modal .auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        authMode = tab.dataset.authMode;
        document.querySelectorAll('#auth-modal .auth-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        const isSignup = authMode === 'signup';
        document.querySelectorAll('.signup-only').forEach((el) => el.classList.toggle('hidden', !isSignup));
        document.getElementById('auth-modal-title').textContent = isSignup
          ? 'Create VoltBhopal Account'
          : 'Sign In to VoltBhopal';
        document.getElementById('auth-submit-btn').textContent = isSignup ? 'Create Account' : 'Sign In';
      });
    });

    document.getElementById('auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const nameInput = document.getElementById('auth-name').value.trim();
      const isAdminEmail = email.toLowerCase().includes('admin');
      const name =
        authMode === 'signup'
          ? nameInput || email.split('@')[0]
          : isAdminEmail
          ? 'Bhopal Grid Admin'
          : email.split('@')[0];

      completeLogin({
        id: 'user-' + email.toLowerCase().replace(/[^a-z0-9]/g, ''),
        name,
        email,
        role: isAdminEmail ? 'admin' : 'driver',
        vehicle: document.getElementById('auth-vehicle')?.value || 'Tata Nexon.ev LR',
        zone: document.getElementById('auth-zone')?.value.trim() || 'MP Nagar, Bhopal',
        sessions: 1,
        kwh: 28,
        ecoPoints: 120
      });

      closeModal('auth-modal');
      toast(`⚡ Welcome to VoltBhopal, ${name}!`);
    });

    document.getElementById('demo-driver-btn')?.addEventListener('click', () => {
      loginDemoDriver();
      closeModal('auth-modal');
    });

    document.getElementById('demo-admin-btn')?.addEventListener('click', () => {
      loginDemoAdmin();
      closeModal('auth-modal');
    });
  }

  function loginDemoAdmin() {
    completeLogin(
      {
        id: 'demo-admin',
        name: 'MP-04 Grid Admin',
        email: 'admin@voltbhopal.in',
        role: 'admin',
        vehicle: 'Mahindra BE 6',
        zone: 'MP Nagar Control Room, Bhopal',
        sessions: 22,
        kwh: 640,
        ecoPoints: 350
      },
      'admin'
    );
    toast('🛡️ Signed in as Bhopal Grid Admin');
  }

  function openAuthModal() {
    openModal('auth-modal');
  }

  function renderAuthNav() {
    const slot = document.getElementById('auth-nav-slot');
    const state = window.VoltStore.getState();
    const myBookingsCount = document.getElementById('my-bookings-count');

    if (myBookingsCount) {
      const count = state.user
        ? state.bookings.filter((b) => (b.userId === state.user.id || b.userName === state.user.name) && b.status !== 'Cancelled').length
        : state.bookings.length;
      myBookingsCount.textContent = count;
    }

    syncAuthVisibility();

    if (!slot) return;
    if (!state.user) {
      slot.innerHTML = `<button class="btn btn-outline btn-sm" id="header-admin-btn" style="border-color:rgba(139,92,246,0.55);color:#ddd6fe;">🛡️ Admin Panel</button>`;
      document.getElementById('header-admin-btn')?.addEventListener('click', () => loginDemoAdmin());
    } else {
      const roleTag = state.user.role === 'admin' ? 'ADMIN' : `${state.user.ecoPoints || 120} pts`;
      slot.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;">
          <span class="pill-badge" style="margin:0;padding:5px 10px;">
            <span>${state.user.name}</span>
            <strong class="text-emerald">${roleTag}</strong>
          </span>
          <button class="btn btn-outline btn-xs" id="logout-btn">Logout</button>
        </div>`;
      document.getElementById('logout-btn')?.addEventListener('click', () => {
        window.VoltStore.logout();
        navigate('landing-auth');
        toast('Signed out safely.');
      });
    }
  }

  // ==================== LANDING & LEADERBOARD ====================
  function renderHomeStats() {
    const state = window.VoltStore.getState();
    const totalSt = state.stations.length;
    const availSt = state.stations.filter((s) => s.status === 'available').length;
    const totalGuns = state.stations.reduce(
      (sum, s) => sum + s.connectors.reduce((a, c) => a + c.total, 0),
      0
    );

    const elTotal = document.getElementById('stat-total-stations');
    const elAvail = document.getElementById('stat-available-now');
    const elGuns = document.getElementById('stat-total-connectors');
    if (elTotal) elTotal.textContent = totalSt;
    if (elAvail) elAvail.textContent = availSt;
    if (elGuns) elGuns.textContent = totalGuns;

    const feed = document.getElementById('hero-live-feed');
    if (feed) {
      feed.innerHTML = state.stations
        .slice(0, 4)
        .map(
          (s) => `
        <div class="holo-feed-item">
          <div>
            <strong>${s.name}</strong>
            <div class="text-xs text-muted">${s.area} • ${s.powerKw} kW</div>
          </div>
          <span class="status-pill status-${s.status}">${s.status.toUpperCase()}</span>
        </div>`
        )
        .join('');
    }
  }

  function renderTechStack() {
    const grid = document.getElementById('tech-stack-grid');
    if (!grid) return;
    grid.innerHTML = window.VOLT_DATA.TECH_STACK.map(
      (t) => `
      <div class="tech-card">
        <span class="tech-layer">${t.layer}</span>
        <h3>${t.title}</h3>
        <p class="text-muted" style="font-size:0.86rem;">${t.desc}</p>
        <div class="tech-tags">
          ${t.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join('')}
        </div>
      </div>`
    ).join('');
  }

  function renderLeaderboard() {
    const state = window.VoltStore.getState();
    let list = [...state.leaderboard];

    if (lbFilter === 'bhopal') {
      list = list.filter((u) => u.zone.toLowerCase().includes('bhopal'));
    }

    list.sort((a, b) => (lbFilter === 'month' ? b.monthKwh - a.monthKwh : b.kwh - a.kwh));

    // Podium Top 3
    const podium = document.getElementById('leaderboard-podium');
    if (podium) {
      const medals = ['🥇', '🥈', '🥉'];
      podium.innerHTML = list
        .slice(0, 3)
        .map(
          (u, idx) => `
        <div class="podium-card rank-${idx + 1}">
          <div class="podium-medal">${medals[idx]}</div>
          <div class="podium-name">${u.name}</div>
          <div class="text-xs text-muted">${u.vehicle} • ${u.zone}</div>
          <div class="podium-kwh">${lbFilter === 'month' ? u.monthKwh : u.kwh} kWh</div>
          <div class="text-xs text-cyan">${u.sessions} Sessions • ${u.co2Kg} kg CO₂ saved</div>
        </div>`
        )
        .join('');
    }

    // Current user banner
    const banner = document.getElementById('my-rank-banner');
    if (banner) {
      if (state.user) {
        const myIdx = list.findIndex((u) => u.id === state.user.id || u.name === state.user.name);
        const me = list[myIdx];
        banner.innerHTML = me
          ? `<div><strong>Your Live Rank: #${myIdx + 1}</strong> — ${me.name} (${me.vehicle})</div>
             <div class="mono text-emerald">${me.kwh} kWh • ${me.sessions} Sessions • ${state.user.ecoPoints || 120} Eco-Points</div>`
          : `<div>Signed in as <strong>${state.user.name}</strong> — Book a slot to climb the leaderboard!</div>`;
      } else {
        banner.innerHTML = `<div>Sign in and charge in Bhopal to appear on the Live Leaderboard!</div>
          <button class="btn btn-primary btn-xs" onclick="window.VoltApp.openAuthModal()">Sign In Now</button>`;
      }
    }

    // Table
    const tbody = document.getElementById('leaderboard-tbody');
    if (tbody) {
      tbody.innerHTML = list
        .map((u, idx) => {
          const isMe = state.user && (u.id === state.user.id || u.name === state.user.name);
          const energy = lbFilter === 'month' ? u.monthKwh : u.kwh;
          return `
          <tr class="${isMe ? 'is-me' : ''}">
            <td class="mono text-cyan"><strong>#${idx + 1}</strong></td>
            <td><strong>${u.name}</strong> ${isMe ? '<span class="conn-chip text-cyan">YOU</span>' : ''}</td>
            <td>${u.vehicle}</td>
            <td class="text-muted">${u.zone}</td>
            <td class="mono">${u.sessions}</td>
            <td class="mono text-emerald"><strong>${energy} kWh</strong></td>
            <td class="mono">${u.co2Kg} kg</td>
            <td><span class="status-pill status-available">${u.badge}</span></td>
          </tr>`;
        })
        .join('');
    }
  }

  function renderAllViews() {
    renderAuthNav();
    renderHomeStats();
    window.VoltMap.render();
    renderLeaderboard();
    window.VoltAdmin.render();
    window.VoltSnake.updateBatteryHud();
  }

  function toast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    container.appendChild(t);
    setTimeout(() => {
      t.remove();
    }, 3600);
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    navigate,
    openModal,
    closeModal,
    openAuthModal,
    loginDemoAdmin,
    toast
  };
})();
