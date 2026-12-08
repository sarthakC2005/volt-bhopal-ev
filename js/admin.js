/* =========================================================
   VoltBhopal // Admin Operations Control Center
   ========================================================= */
window.VoltAdmin = (function () {
  function init() {
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.admin-panel-tab').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`admin-tab-${btn.dataset.adminTab}`)?.classList.add('active');
      });
    });

    document.getElementById('quick-admin-login-btn')?.addEventListener('click', () => {
      window.VoltApp.loginDemoAdmin();
    });

    document.getElementById('gate-open-auth-btn')?.addEventListener('click', () => {
      window.VoltApp.openAuthModal();
    });

    document.getElementById('admin-add-station-btn')?.addEventListener('click', () => {
      const state = window.VoltStore.getState();
      if (state.user?.role !== 'admin') {
        window.VoltApp.toast('🔐 Sign in as Admin first to deploy a new station.');
        return;
      }
      window.VoltApp.openModal('add-station-modal');
    });

    document.getElementById('add-station-form')?.addEventListener('submit', handleAddStation);

    render();
  }

  function handleAddStation(e) {
    e.preventDefault();
    const newStation = {
      id: 'bpl-' + Date.now().toString().slice(-4),
      name: document.getElementById('new-st-name').value.trim(),
      network: document.getElementById('new-st-network').value.trim(),
      area: document.getElementById('new-st-area').value.trim(),
      address: document.getElementById('new-st-addr').value.trim(),
      lat: parseFloat(document.getElementById('new-st-lat').value) || 23.2485,
      lng: parseFloat(document.getElementById('new-st-lng').value) || 77.386,
      status: 'available',
      pricePerKwh: parseInt(document.getElementById('new-st-price').value, 10) || 16,
      powerKw: 60,
      connectors: [
        { type: 'CCS2', power: '60 kW DC', total: 2, free: 2 },
        { type: 'Type 2', power: '22 kW AC', total: 1, free: 1 }
      ],
      amenities: ['24x7 Open', 'New Bhopal Node'],
      rating: 5.0
    };

    window.VoltStore.addStation(newStation);
    window.VoltApp.closeModal('add-station-modal');
    document.getElementById('add-station-form').reset();
    window.VoltApp.toast(`🚀 Deployed "${newStation.name}" to Bhopal Live Grid!`);
  }

  function render() {
    const state = window.VoltStore.getState();
    const gate = document.getElementById('admin-auth-gate');
    const dash = document.getElementById('admin-dashboard-content');

    const isAdmin = state.user?.role === 'admin';
    if (gate) gate.classList.toggle('hidden', isAdmin);
    if (dash) dash.classList.toggle('hidden', !isAdmin);

    if (!isAdmin) return;

    renderKpis(state);
    renderStationsTable(state);
    renderIssuesTable(state);
    renderBookingsTable(state);
  }

  function renderKpis(state) {
    const kpiGrid = document.getElementById('admin-kpi-grid');
    if (!kpiGrid) return;

    const confirmedBookings = state.bookings.filter((b) => b.status !== 'Cancelled');
    const totalRevenue = confirmedBookings.reduce((sum, b) => sum + Number(b.amount || 0), 0);
    const totalKwh = confirmedBookings.reduce((sum, b) => sum + Number(b.kwh || 0), 0);
    const openIssues = state.issues.filter((i) => i.status !== 'Resolved').length;
    const activeStations = state.stations.filter((s) => s.status !== 'maintenance').length;
    const healthPct = Math.round((activeStations / Math.max(1, state.stations.length)) * 100);

    document.getElementById('admin-tab-st-count').textContent = state.stations.length;
    document.getElementById('admin-tab-issue-count').textContent = state.issues.length;
    document.getElementById('admin-tab-book-count').textContent = state.bookings.length;

    kpiGrid.innerHTML = `
      <div class="glass-card">
        <span class="hud-label">TOTAL REVENUE (INR)</span>
        <div class="metric-val text-emerald">₹${totalRevenue.toLocaleString('en-IN')}</div>
        <span class="text-xs text-muted">${confirmedBookings.length} active/completed bookings</span>
      </div>
      <div class="glass-card">
        <span class="hud-label">ENERGY DISPENSED</span>
        <div class="metric-val text-cyan">${totalKwh} kWh</div>
        <span class="text-xs text-muted">Across MP-04 Bhopal network</span>
      </div>
      <div class="glass-card">
        <span class="hud-label">OPEN FAULT TICKETS</span>
        <div class="metric-val text-amber">${openIssues}</div>
        <span class="text-xs text-muted">${state.issues.length} total reported issues</span>
      </div>
      <div class="glass-card">
        <span class="hud-label">GRID OPERATIONAL HEALTH</span>
        <div class="metric-val text-emerald">${healthPct}%</div>
        <span class="text-xs text-muted">${activeStations}/${state.stations.length} hubs online</span>
      </div>`;
  }

  function renderStationsTable(state) {
    const tbody = document.getElementById('admin-stations-tbody');
    if (!tbody) return;

    tbody.innerHTML = state.stations
      .map((st) => {
        const free = st.connectors.reduce((a, c) => a + c.free, 0);
        const total = st.connectors.reduce((a, c) => a + c.total, 0);
        return `
        <tr>
          <td>
            <strong>${st.name}</strong>
            <div class="text-xs text-muted">${st.area}</div>
          </td>
          <td>${st.network}</td>
          <td>
            <select class="admin-status-sel" data-st-status="${st.id}">
              <option value="available" ${st.status === 'available' ? 'selected' : ''}>Available</option>
              <option value="busy" ${st.status === 'busy' ? 'selected' : ''}>Busy</option>
              <option value="maintenance" ${st.status === 'maintenance' ? 'selected' : ''}>Maintenance</option>
            </select>
          </td>
          <td class="mono">${free}/${total} free (${st.powerKw} kW)</td>
          <td>
            <input type="number" class="admin-price-input" data-st-price="${st.id}" value="${st.pricePerKwh}" min="5" max="40" style="width:76px;padding:5px 8px;" />
          </td>
          <td>
            <button class="btn btn-outline btn-xs" onclick="window.VoltApp.navigate('stations');window.VoltMap.focusStation('${st.id}')">Locate</button>
          </td>
        </tr>`;
      })
      .join('');

    tbody.querySelectorAll('[data-st-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        window.VoltStore.updateStation(sel.dataset.stStatus, { status: sel.value });
        window.VoltApp.toast(`Updated station status to ${sel.value.toUpperCase()}`);
      });
    });

    tbody.querySelectorAll('[data-st-price]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const val = Math.max(5, parseInt(inp.value, 10) || 16);
        window.VoltStore.updateStation(inp.dataset.stPrice, { pricePerKwh: val });
        window.VoltApp.toast(`Updated tariff to ₹${val}/kWh`);
      });
    });
  }

  function renderIssuesTable(state) {
    const tbody = document.getElementById('admin-issues-tbody');
    if (!tbody) return;

    if (!state.issues.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-muted" style="text-align:center;">No reported issues! Grid is clean.</td></tr>`;
      return;
    }

    tbody.innerHTML = state.issues
      .map(
        (iss) => `
      <tr>
        <td class="mono text-cyan">${iss.id}</td>
        <td>
          <strong>${iss.stationName}</strong>
          <div class="text-xs text-muted">${iss.description}</div>
        </td>
        <td>${iss.type}</td>
        <td><span class="status-pill ${iss.severity === 'Critical' ? 'status-maintenance' : 'status-busy'}">${iss.severity}</span></td>
        <td>${iss.reportedBy}</td>
        <td>
          <select data-issue-status="${iss.id}">
            <option value="Open" ${iss.status === 'Open' ? 'selected' : ''}>Open</option>
            <option value="Investigating" ${iss.status === 'Investigating' ? 'selected' : ''}>Investigating</option>
            <option value="Resolved" ${iss.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
          </select>
        </td>
        <td>
          <button class="btn btn-amber btn-xs" onclick="window.VoltStore.updateStation('${iss.stationId}', {status:'maintenance'});window.VoltApp.toast('Station switched to Maintenance');">Set Maint.</button>
        </td>
      </tr>`
      )
      .join('');

    tbody.querySelectorAll('[data-issue-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        window.VoltStore.updateIssueStatus(sel.dataset.issueStatus, sel.value);
        window.VoltApp.toast(`Ticket ${sel.dataset.issueStatus} marked ${sel.value}`);
      });
    });
  }

  function renderBookingsTable(state) {
    const tbody = document.getElementById('admin-bookings-tbody');
    if (!tbody) return;

    tbody.innerHTML = state.bookings
      .map(
        (b) => `
      <tr>
        <td class="mono text-cyan">${b.id}</td>
        <td>
          <strong>${b.userName}</strong>
          <div class="text-xs text-muted">${b.vehicle} • ${b.regNo}</div>
        </td>
        <td>${b.stationName}</td>
        <td>${b.date} • ${b.slot}</td>
        <td>${b.connector} (${b.kwh} kWh)</td>
        <td class="text-emerald"><strong>₹${b.amount}</strong></td>
        <td class="text-xs">${b.paymentMethod}</td>
        <td><span class="status-pill ${b.status === 'Cancelled' ? 'status-maintenance' : 'status-available'}">${b.status}</span></td>
      </tr>`
      )
      .join('');
  }

  return {
    init,
    render
  };
})();
