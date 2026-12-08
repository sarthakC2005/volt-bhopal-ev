/* =========================================================
   VoltBhopal // Interactive Map, Near Me & Navigation Engine
   ========================================================= */
window.VoltMap = (function () {
  let leafletMap = null;
  let tileLayer = null;
  let markersLayer = null;
  let routeLayer = null;
  let userMarker = null;
  let useFallbackSvg = false;
  let selectedStationId = null;
  let activeRouteStationId = null;
  let tileErrorCount = 0;
  let tilesLoadedCount = 0;
  let tileProvider = 'osm'; // 'osm' -> 'esri' -> 'svg'
  let tileTimeoutId = null;
  let toggleBound = false;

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

  function statusColor(status) {
    if (status === 'available') return '#00ff9d';
    if (status === 'busy') return '#ffb800';
    return '#ff4d6d';
  }

  function statusLabel(status) {
    if (status === 'available') return '● AVAILABLE';
    if (status === 'busy') return '◐ BUSY';
    return '✕ MAINTENANCE';
  }

  function bindModeToggle() {
    if (toggleBound) return;
    toggleBound = true;

    document.getElementById('toggle-map-mode-btn')?.addEventListener('click', () => {
      if (useFallbackSvg) {
        if (typeof window.L !== 'undefined') {
          useFallbackSvg = false;
          tileProvider = 'osm';
          document.getElementById('fallback-map-notice')?.classList.add('hidden');
          document.getElementById('bhopal-map').innerHTML = '';
          init();
        } else {
          window.VoltApp.toast('Leaflet library unavailable — using Cyber-Grid Map.');
        }
      } else {
        enableFallbackMap();
      }
    });

    window.addEventListener('resize', () => {
      if (leafletMap && !useFallbackSvg) {
        leafletMap.invalidateSize(true);
      }
    });
  }

  function updateToggleLabel() {
    const btn = document.getElementById('toggle-map-mode-btn');
    if (!btn) return;
    btn.textContent = useFallbackSvg ? '🗺 Street Map' : '🛰 Grid View';
  }

  function attachTileLayer(provider) {
    if (!leafletMap) return;
    if (tileLayer) {
      leafletMap.removeLayer(tileLayer);
      tileLayer = null;
    }
    if (tileTimeoutId) {
      clearTimeout(tileTimeoutId);
      tileTimeoutId = null;
    }

    tileProvider = provider;
    tileErrorCount = 0;
    tilesLoadedCount = 0;

    const mapEl = document.getElementById('bhopal-map');
    const url =
      provider === 'osm'
        ? 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
        : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';

    if (mapEl) {
      mapEl.classList.add('osm-dark-tiles');
    }

    tileLayer = L.tileLayer(url, {
      attribution:
        provider === 'osm'
          ? '&copy; OpenStreetMap contributors'
          : 'Tiles &copy; Esri',
      maxZoom: provider === 'osm' ? 19 : 16
    });

    tileLayer.on('tileload', () => {
      tilesLoadedCount += 1;
      if (tileTimeoutId) {
        clearTimeout(tileTimeoutId);
        tileTimeoutId = null;
      }
    });

    tileLayer.on('tileerror', () => {
      tileErrorCount += 1;
      if (tileErrorCount >= 3) {
        handleTileFailure();
      }
    });

    tileLayer.addTo(leafletMap);

    // If no tiles load within 3.5 seconds, switch provider or fallback cleanly
    tileTimeoutId = setTimeout(() => {
      if (tilesLoadedCount === 0 && !useFallbackSvg) {
        handleTileFailure();
      }
    }, 3500);
  }

  function handleTileFailure() {
    if (tileProvider === 'osm') {
      attachTileLayer('esri');
    } else {
      enableFallbackMap();
    }
  }

  function init() {
    bindModeToggle();
    const stationsView = document.getElementById('view-stations');
    const container = document.getElementById('bhopal-map');
    if (!container) return;

    // Defer Leaflet creation until #view-stations is actually visible (non-zero width/height)
    if (stationsView && !stationsView.classList.contains('active')) {
      renderSidebar(getFilteredStations());
      return;
    }

    if (useFallbackSvg) {
      updateToggleLabel();
      render();
      return;
    }

    if (typeof window.L === 'undefined') {
      enableFallbackMap();
      return;
    }

    if (!leafletMap) {
      container.innerHTML = '';
      leafletMap = L.map('bhopal-map', {
        center: [window.VOLT_DATA.BHOPAL_CENTER.lat, window.VOLT_DATA.BHOPAL_CENTER.lng],
        zoom: 12,
        zoomControl: true
      });

      markersLayer = L.layerGroup().addTo(leafletMap);
      routeLayer = L.layerGroup().addTo(leafletMap);
      attachTileLayer(tileProvider);
    }

    updateToggleLabel();
    render();

    // Ensure Leaflet measures container accurately after view transition
    setTimeout(() => {
      if (leafletMap) leafletMap.invalidateSize(true);
    }, 60);
    setTimeout(() => {
      if (leafletMap) leafletMap.invalidateSize(true);
    }, 300);
  }

  function enableFallbackMap() {
    useFallbackSvg = true;
    if (tileTimeoutId) {
      clearTimeout(tileTimeoutId);
      tileTimeoutId = null;
    }
    const notice = document.getElementById('fallback-map-notice');
    if (notice) notice.classList.remove('hidden');
    if (leafletMap) {
      try { leafletMap.remove(); } catch {}
      leafletMap = null;
      tileLayer = null;
      markersLayer = null;
      routeLayer = null;
    }
    const mapEl = document.getElementById('bhopal-map');
    if (mapEl) mapEl.classList.remove('osm-dark-tiles');
    updateToggleLabel();
    renderFallbackSvg();
  }

  function getFilteredStations() {
    const state = window.VoltStore.getState();
    const search = (document.getElementById('station-search-input')?.value || '').trim().toLowerCase();
    const statusFilter = document.getElementById('filter-status')?.value || 'all';
    const connFilter = document.getElementById('filter-connector')?.value || 'all';
    const userLoc = state.userLocation;

    let list = state.stations.map((st) => {
      const distKm = userLoc ? calcDistanceKm(userLoc.lat, userLoc.lng, st.lat, st.lng) : null;
      return { ...st, distKm };
    });

    if (search) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(search) ||
          s.area.toLowerCase().includes(search) ||
          s.address.toLowerCase().includes(search) ||
          s.network.toLowerCase().includes(search)
      );
    }
    if (statusFilter !== 'all') {
      list = list.filter((s) => s.status === statusFilter);
    }
    if (connFilter !== 'all') {
      list = list.filter((s) => s.connectors.some((c) => c.type === connFilter));
    }

    if (userLoc) {
      list.sort((a, b) => (a.distKm ?? 999) - (b.distKm ?? 999));
    }
    return list;
  }

  function render() {
    const stations = getFilteredStations();
    renderSidebar(stations);

    if (useFallbackSvg) {
      renderFallbackSvg(stations);
    } else if (leafletMap && markersLayer) {
      renderLeafletMarkers(stations);
    }
  }

  function renderSidebar(stations) {
    const container = document.getElementById('station-list');
    const countLabel = document.getElementById('station-count-label');
    if (!container) return;

    if (countLabel) {
      countLabel.textContent = `${stations.length} BHOPAL STATION${stations.length === 1 ? '' : 'S'} FOUND`;
    }

    if (!stations.length) {
      container.innerHTML = `
        <div class="glass-card" style="text-align:center;padding:24px;">
          <p class="text-muted">No Bhopal charging stations match your current filters.</p>
          <button class="btn btn-outline btn-sm mt-md" onclick="document.getElementById('reset-filters-btn').click()">Reset Filters</button>
        </div>`;
      return;
    }

    container.innerHTML = stations
      .map((st) => {
        const totalFree = st.connectors.reduce((a, c) => a + c.free, 0);
        const totalPorts = st.connectors.reduce((a, c) => a + c.total, 0);
        const connHtml = st.connectors
          .map((c) => `<span class="conn-chip">${c.type} (${c.free}/${c.total})</span>`)
          .join('');
        const distHtml =
          st.distKm !== null ? `<span class="dist-badge">📍 ${st.distKm.toFixed(1)} km</span>` : '';

        return `
        <div class="station-card ${selectedStationId === st.id ? 'selected' : ''}" data-station-card="${st.id}">
          <div class="st-top">
            <div>
              <div class="st-network">${st.network} • ₹${st.pricePerKwh}/kWh</div>
              <div class="st-name">${st.name}</div>
            </div>
            <span class="status-pill status-${st.status}">${statusLabel(st.status)}</span>
          </div>
          <div class="st-addr">${st.address}</div>
          <div class="st-meta">
            ${distHtml}
            <span class="conn-chip">⚡ ${totalFree}/${totalPorts} Guns Free</span>
            ${connHtml}
          </div>
          <div class="st-actions">
            <button class="btn btn-primary btn-xs" data-book-btn="${st.id}" ${
              st.status === 'maintenance' ? 'title="Station under maintenance — advance schedule only"' : ''
            }>📅 Book Slot</button>
            <button class="btn btn-neon btn-xs" data-nav-btn="${st.id}">🧭 Navigate</button>
            <button class="btn btn-amber btn-xs" data-issue-btn="${st.id}">⚠ Issue</button>
          </div>
        </div>`;
      })
      .join('');

    container.querySelectorAll('[data-station-card]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        focusStation(card.dataset.stationCard);
      });
    });

    container.querySelectorAll('[data-book-btn]').forEach((btn) => {
      btn.addEventListener('click', () => window.VoltBooking.openBookingModal(btn.dataset.bookBtn));
    });
    container.querySelectorAll('[data-nav-btn]').forEach((btn) => {
      btn.addEventListener('click', () => navigateToStation(btn.dataset.navBtn));
    });
    container.querySelectorAll('[data-issue-btn]').forEach((btn) => {
      btn.addEventListener('click', () => window.VoltBooking.openIssueModal(btn.dataset.issueBtn));
    });
  }

  function renderLeafletMarkers(stations) {
    markersLayer.clearLayers();
    const state = window.VoltStore.getState();

    if (userMarker) {
      leafletMap.removeLayer(userMarker);
      userMarker = null;
    }

    if (state.userLocation) {
      const userIcon = L.divIcon({
        className: 'custom-user-pin',
        html: `<div style="width:18px;height:18px;border-radius:50%;background:#00f0ff;border:3px solid #fff;box-shadow:0 0 18px #00f0ff;"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      userMarker = L.marker([state.userLocation.lat, state.userLocation.lng], { icon: userIcon })
        .addTo(leafletMap)
        .bindPopup(`<strong>Your Location</strong><br/><span style="font-size:12px;color:#94a3b8">${state.userLocation.label}</span>`);
    }

    stations.forEach((st) => {
      const color = statusColor(st.status);
      const markerIcon = L.divIcon({
        className: 'custom-ev-pin',
        html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2.5px solid #050811;box-shadow:0 0 14px ${color};"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${st.lat},${st.lng}`;
      const popupHtml = `
        <div style="min-width:225px;font-family:Inter,sans-serif;">
          <div style="font-size:11px;color:#00f0ff;font-weight:600;">${st.network} • ₹${st.pricePerKwh}/kWh</div>
          <div style="font-size:14px;font-weight:700;margin:2px 0 4px;">${st.name}</div>
          <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">${st.address}</div>
          <div style="font-size:11px;margin-bottom:8px;color:${color};font-weight:700;">${statusLabel(st.status)} (${st.powerKw} kW)</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button onclick="window.VoltBooking.openBookingModal('${st.id}')" style="background:#00f0ff;color:#031018;border:none;padding:5px 9px;border-radius:6px;font-weight:700;cursor:pointer;font-size:11px;">Book Slot</button>
            <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" style="background:#00ff9d;color:#031018;text-decoration:none;padding:5px 9px;border-radius:6px;font-weight:700;font-size:11px;">Navigate ↗</a>
            <button onclick="window.VoltBooking.openIssueModal('${st.id}')" style="background:#ffb800;color:#031018;border:none;padding:5px 9px;border-radius:6px;font-weight:700;cursor:pointer;font-size:11px;">Report</button>
          </div>
        </div>
      `;

      const marker = L.marker([st.lat, st.lng], { icon: markerIcon }).bindPopup(popupHtml);
      marker.stationId = st.id;
      marker.on('click', () => {
        selectedStationId = st.id;
        renderSidebar(getFilteredStations());
      });
      marker.addTo(markersLayer);
    });
  }

  function renderFallbackSvg(stationsParam) {
    const container = document.getElementById('bhopal-map');
    if (!container) return;
    const stations = stationsParam || getFilteredStations();
    const state = window.VoltStore.getState();

    // Bhopal bounding box for vector projection
    const minLat = 23.155, maxLat = 23.300;
    const minLng = 77.330, maxLng = 77.480;
    const project = (lat, lng) => {
      const x = ((lng - minLng) / (maxLng - minLng)) * 920 + 40;
      const y = ((maxLat - lat) / (maxLat - minLat)) * 520 + 40;
      return { x, y };
    };

    const userPt = state.userLocation ? project(state.userLocation.lat, state.userLocation.lng) : null;
    const routeSt = activeRouteStationId ? state.stations.find((s) => s.id === activeRouteStationId) : null;
    const routeDestPt = routeSt ? project(routeSt.lat, routeSt.lng) : null;
    const originPt = userPt || project(window.VOLT_DATA.BHOPAL_CENTER.lat, window.VOLT_DATA.BHOPAL_CENTER.lng);
    const selSt = selectedStationId ? stations.find((s) => s.id === selectedStationId) : null;

    const pinsSvg = stations
      .map((st) => {
        const pt = project(st.lat, st.lng);
        const col = statusColor(st.status);
        const isSel = selectedStationId === st.id;
        return `
        <g class="svg-pin" style="cursor:pointer" onclick="window.VoltMap.focusStation('${st.id}')">
          <circle cx="${pt.x}" cy="${pt.y}" r="${isSel ? 15 : 9}" fill="${col}" fill-opacity="0.28" />
          <circle cx="${pt.x}" cy="${pt.y}" r="6.5" fill="${col}" stroke="#050811" stroke-width="2" />
          <text x="${pt.x + 10}" y="${pt.y + 4}" fill="${isSel ? '#00f0ff' : '#e2e8f0'}" font-size="11.5" font-weight="${isSel ? '700' : '500'}" font-family="Space Grotesk, sans-serif">${st.area}</text>
        </g>`;
      })
      .join('');

    const popupOverlay = selSt
      ? `<div style="position:absolute;top:58px;left:16px;z-index:460;max-width:290px;background:rgba(8,14,28,0.95);border:1px solid #00f0ff;border-radius:12px;padding:12px;box-shadow:0 8px 28px rgba(0,0,0,0.6);">
           <div style="font-size:11px;color:#00f0ff;font-family:'JetBrains Mono',monospace;">${selSt.network} • ₹${selSt.pricePerKwh}/kWh</div>
           <strong style="display:block;margin:2px 0 4px;">${selSt.name}</strong>
           <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">${selSt.address}</div>
           <div style="display:flex;gap:6px;flex-wrap:wrap;">
             <button class="btn btn-primary btn-xs" onclick="window.VoltBooking.openBookingModal('${selSt.id}')">Book Slot</button>
             <button class="btn btn-neon btn-xs" onclick="window.VoltMap.navigateToStation('${selSt.id}')">Navigate</button>
             <button class="btn btn-amber btn-xs" onclick="window.VoltBooking.openIssueModal('${selSt.id}')">Issue</button>
           </div>
         </div>`
      : '';

    container.innerHTML = `
      <div style="position:relative;width:100%;height:100%;min-height:580px;background:#070d1d;">
        ${popupOverlay}
        <svg viewBox="0 0 1000 600" width="100%" height="100%" style="display:block;min-height:580px;background:#070d1d;">
          <defs>
            <pattern id="smallGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,240,255,0.07)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="1000" height="600" fill="url(#smallGrid)" />
          <!-- Upper Lake (Bhojtal) & Lower Lake -->
          <path d="M 130 235 Q 250 175 375 245 Q 320 330 210 310 Q 125 290 130 235 Z" fill="rgba(0,180,255,0.14)" stroke="rgba(0,240,255,0.35)" stroke-width="1.5"/>
          <text x="195" y="262" fill="rgba(0,240,255,0.65)" font-size="12" font-family="JetBrains Mono, monospace">BHOJTAL (UPPER LAKE)</text>
          <ellipse cx="625" cy="408" rx="34" ry="22" fill="rgba(0,180,255,0.14)" stroke="rgba(0,240,255,0.35)" stroke-width="1.2"/>
          <text x="580" y="445" fill="rgba(0,240,255,0.5)" font-size="10" font-family="JetBrains Mono, monospace">SHAHPURA LAKE</text>
          <!-- Bhopal Corridors -->
          <line x1="70" y1="80" x2="890" y2="545" stroke="rgba(148,163,184,0.18)" stroke-width="3" stroke-dasharray="6,6"/>
          <line x1="650" y1="60" x2="585" y2="565" stroke="rgba(148,163,184,0.18)" stroke-width="3"/>
          <text x="105" y="88" fill="rgba(148,163,184,0.5)" font-size="10" font-family="JetBrains Mono, monospace">AIRPORT / LALGHATI RD</text>
          <text x="720" y="540" fill="rgba(148,163,184,0.5)" font-size="10" font-family="JetBrains Mono, monospace">HOSHANGABAD RD (NH-46)</text>
          <text x="595" y="560" fill="rgba(148,163,184,0.5)" font-size="10" font-family="JetBrains Mono, monospace">KOLAR RD</text>
          ${
            routeDestPt
              ? `<line x1="${originPt.x}" y1="${originPt.y}" x2="${routeDestPt.x}" y2="${routeDestPt.y}" stroke="#00f0ff" stroke-width="3.5" stroke-dasharray="8,5"/>`
              : ''
          }
          ${
            userPt
              ? `<circle cx="${userPt.x}" cy="${userPt.y}" r="12" fill="rgba(0,240,255,0.28)"/><circle cx="${userPt.x}" cy="${userPt.y}" r="6" fill="#00f0ff" stroke="#fff" stroke-width="2"/>`
              : ''
          }
          ${pinsSvg}
        </svg>
      </div>`;
  }

  function focusStation(stationId) {
    selectedStationId = stationId;
    const state = window.VoltStore.getState();
    const st = state.stations.find((s) => s.id === stationId);
    if (!st) return;

    renderSidebar(getFilteredStations());

    if (leafletMap && !useFallbackSvg && markersLayer) {
      leafletMap.setView([st.lat, st.lng], 15, { animate: true });
      markersLayer.eachLayer((layer) => {
        if (layer.stationId === st.id) {
          layer.openPopup();
        }
      });
    } else if (useFallbackSvg) {
      renderFallbackSvg();
    }
  }

  function navigateToStation(stationId) {
    const state = window.VoltStore.getState();
    const st = state.stations.find((s) => s.id === stationId);
    if (!st) return;

    activeRouteStationId = stationId;
    selectedStationId = stationId;
    const origin = state.userLocation || {
      lat: window.VOLT_DATA.BHOPAL_CENTER.lat,
      lng: window.VOLT_DATA.BHOPAL_CENTER.lng,
      label: 'MP Nagar Center'
    };

    const dist = calcDistanceKm(origin.lat, origin.lng, st.lat, st.lng);
    const etaMins = Math.max(4, Math.round((dist / 28) * 60));

    if (leafletMap && routeLayer && !useFallbackSvg) {
      routeLayer.clearLayers();
      const line = L.polyline(
        [
          [origin.lat, origin.lng],
          [st.lat, st.lng]
        ],
        { color: '#00f0ff', weight: 4, dashArray: '8, 8', opacity: 0.9 }
      ).addTo(routeLayer);
      leafletMap.fitBounds(line.getBounds(), { padding: [60, 60] });
    } else if (useFallbackSvg) {
      renderFallbackSvg();
    }

    const hud = document.getElementById('route-hud');
    const destName = document.getElementById('route-dest-name');
    const meta = document.getElementById('route-meta');
    const gmaps = document.getElementById('route-gmaps-link');

    if (hud && destName && meta && gmaps) {
      destName.textContent = `${st.name} (${st.area})`;
      meta.textContent = `${dist.toFixed(1)} km from ${origin.label} • Est. ${etaMins} mins drive`;
      gmaps.href = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${st.lat},${st.lng}&travelmode=driving`;
      hud.classList.remove('hidden');
    }

    window.VoltApp.toast(`🧭 Route plotted to ${st.name} (${dist.toFixed(1)} km)`);
  }

  function clearRoute() {
    activeRouteStationId = null;
    if (routeLayer) routeLayer.clearLayers();
    document.getElementById('route-hud')?.classList.add('hidden');
    if (useFallbackSvg) renderFallbackSvg();
  }

  function findNearMe() {
    const statusText = document.getElementById('location-status-text');
    if (!navigator.geolocation) {
      simulateBhopalGps();
      return;
    }

    window.VoltApp.toast('📡 Detecting your GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const distFromBhopal = calcDistanceKm(
          latitude,
          longitude,
          window.VOLT_DATA.BHOPAL_CENTER.lat,
          window.VOLT_DATA.BHOPAL_CENTER.lng
        );
        if (distFromBhopal > 80) {
          window.VoltStore.setUserLocation(
            window.VOLT_DATA.BHOPAL_CENTER.lat,
            window.VOLT_DATA.BHOPAL_CENTER.lng,
            'Bhopal Central (GPS Adjusted)'
          );
          if (statusText) {
            statusText.textContent =
              'Remote browser GPS detected — anchored to Bhopal Central (MP Nagar) for nearest Bhopal hubs.';
          }
          window.VoltApp.toast('📍 Anchored to Bhopal Central — nearest stations sorted!');
        } else {
          window.VoltStore.setUserLocation(latitude, longitude, 'Your Live GPS');
          if (statusText) {
            statusText.textContent = `Sorted by live GPS distance (${latitude.toFixed(3)}, ${longitude.toFixed(3)})`;
          }
          window.VoltApp.toast('📍 Nearest Bhopal chargers sorted by live GPS!');
        }
        zoomToNearest();
      },
      () => {
        simulateBhopalGps();
      },
      { timeout: 5000 }
    );
  }

  function simulateBhopalGps() {
    const lat = 23.2325;
    const lng = 77.4170;
    window.VoltStore.setUserLocation(lat, lng, 'Simulated Bhopal GPS (Link Road / Arera Hills)');
    const statusText = document.getElementById('location-status-text');
    if (statusText) {
      statusText.textContent = 'Sorted nearest-first from Bhopal Central (Link Road / MP Nagar GPS)';
    }
    window.VoltApp.toast('📍 Nearest Bhopal charging stations sorted!');
    zoomToNearest();
  }

  function zoomToNearest() {
    const stations = getFilteredStations();
    const nearest = stations.find((s) => s.status === 'available') || stations[0];
    if (nearest && leafletMap && !useFallbackSvg) {
      leafletMap.setView([nearest.lat, nearest.lng], 14, { animate: true });
    }
    render();
  }

  return {
    init,
    render,
    focusStation,
    navigateToStation,
    clearRoute,
    findNearMe,
    simulateBhopalGps,
    calcDistanceKm
  };
})();
