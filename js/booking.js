/* =========================================================
   VoltBhopal // Booking, Indian Payment Gateway & Issue Report
   ========================================================= */
window.VoltBooking = (function () {
  let pendingBooking = null;
  let bookingMode = 'advance';
  let activePayMethod = 'upi';

  function init() {
    const today = new Date().toISOString().slice(0, 10);
    const dateInput = document.getElementById('book-date');
    if (dateInput) {
      dateInput.min = today;
      dateInput.value = today;
    }

    // Mode toggle (Advance vs Instant)
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        bookingMode = btn.dataset.bmode;
        const dateGroup = document.getElementById('book-date-group');
        const slotGroup = document.getElementById('book-slot-group');
        if (bookingMode === 'instant') {
          dateGroup.classList.add('hidden');
          slotGroup.classList.add('hidden');
        } else {
          dateGroup.classList.remove('hidden');
          slotGroup.classList.remove('hidden');
        }
        updatePricePreview();
      });
    });

    document.getElementById('book-kwh')?.addEventListener('input', updatePricePreview);
    document.getElementById('book-connector')?.addEventListener('change', updatePricePreview);
    document.getElementById('booking-form')?.addEventListener('submit', handleBookingSubmit);

    // Payment method tabs
    document.querySelectorAll('.pay-method-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pay-method-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.pay-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        activePayMethod = btn.dataset.pm;
        document.getElementById(`pay-panel-${activePayMethod}`)?.classList.add('active');
      });
    });

    document.getElementById('redeem-eco-checkbox')?.addEventListener('change', updatePayableDisplay);
    document.getElementById('confirm-pay-btn')?.addEventListener('click', processPayment);
    document.getElementById('receipt-play-snake-btn')?.addEventListener('click', () => {
      window.VoltApp.closeModal('payment-modal');
      window.VoltApp.navigate('snake');
    });

    // Issue report form
    document.getElementById('issue-form')?.addEventListener('submit', handleIssueSubmit);

    // My bookings button
    document.getElementById('nav-bookings-btn')?.addEventListener('click', openMyBookingsModal);
  }

  function openBookingModal(stationId) {
    const state = window.VoltStore.getState();
    const st = state.stations.find((s) => s.id === stationId);
    if (!st) return;

    if (!state.user) {
      window.VoltApp.toast('🔐 Please sign in (or click Demo EV Driver) to reserve a charging slot.');
      window.VoltApp.openAuthModal();
      return;
    }

    document.getElementById('book-station-id').value = st.id;
    document.getElementById('book-station-title').textContent = st.name;
    document.getElementById('book-station-addr').textContent = st.address;

    const connSelect = document.getElementById('book-connector');
    connSelect.innerHTML = st.connectors
      .map((c) => `<option value="${c.type}">${c.type} — ${c.power} (${c.free}/${c.total} free)</option>`)
      .join('');

    const vehicleSel = document.getElementById('book-vehicle');
    if (vehicleSel && state.user.vehicle) {
      vehicleSel.value = state.user.vehicle;
    }

    // Reset mode to advance
    bookingMode = 'advance';
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.bmode === 'advance'));
    document.getElementById('book-date-group').classList.remove('hidden');
    document.getElementById('book-slot-group').classList.remove('hidden');

    updatePricePreview();
    window.VoltApp.openModal('booking-modal');
  }

  function updatePricePreview() {
    const stId = document.getElementById('book-station-id')?.value;
    const state = window.VoltStore.getState();
    const st = state.stations.find((s) => s.id === stId);
    if (!st) return;

    const kwh = Math.max(5, Number(document.getElementById('book-kwh')?.value || 25));
    const energyFee = kwh * st.pricePerKwh;
    const slotFee = bookingMode === 'advance' ? 20 : 0;
    const subtotal = energyFee + slotFee;
    const gst = Math.round(subtotal * 0.05); // 5% EV GST India
    const total = subtotal + gst;

    const box = document.getElementById('booking-price-preview');
    if (box) {
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;"><span>Energy (${kwh} kWh × ₹${st.pricePerKwh}):</span><strong>₹${energyFee}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Advance Reservation Fee:</span><strong>₹${slotFee}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>GST (5% India EV Tariff):</span><strong>₹${gst}</strong></div>
        <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;margin-top:4px;color:#00ff9d;">
          <span>Estimated Total:</span><strong>₹${total}</strong>
        </div>`;
    }
  }

  function handleBookingSubmit(e) {
    e.preventDefault();
    const state = window.VoltStore.getState();
    const stId = document.getElementById('book-station-id').value;
    const st = state.stations.find((s) => s.id === stId);
    if (!st) return;

    const date = bookingMode === 'instant' ? new Date().toISOString().slice(0, 10) : document.getElementById('book-date').value;
    const slot = bookingMode === 'instant' ? 'Immediate Bay Lock (Now)' : document.getElementById('book-slot').value;
    const connector = document.getElementById('book-connector').value;
    const kwh = Math.max(5, Number(document.getElementById('book-kwh').value || 25));
    const vehicle = document.getElementById('book-vehicle').value;
    const regNo = document.getElementById('book-reg').value.trim() || 'MP 04 EV 0001';

    if (bookingMode === 'instant' && st.status === 'maintenance') {
      window.VoltApp.toast('⚠ Station is currently in maintenance. Please reserve an advance slot or choose another Bhopal hub.');
      return;
    }

    // Conflict check for advance reservations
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
        window.VoltApp.toast('⚠ That time slot & connector is already booked! Please select another time window.');
        return;
      }
    }

    const energyFee = kwh * st.pricePerKwh;
    const slotFee = bookingMode === 'advance' ? 20 : 0;
    const gst = Math.round((energyFee + slotFee) * 0.05);
    const total = energyFee + slotFee + gst;

    pendingBooking = {
      id: 'BK-' + Math.floor(10000 + Math.random() * 90000),
      userId: state.user.id,
      userName: state.user.name,
      stationId: st.id,
      stationName: st.name,
      date,
      slot,
      mode: bookingMode,
      connector,
      kwh,
      vehicle,
      regNo,
      baseAmount: total
    };

    window.VoltApp.closeModal('booking-modal');
    openPaymentModal();
  }

  function openPaymentModal() {
    if (!pendingBooking) return;
    document.getElementById('payment-checkout-step').classList.remove('hidden');
    document.getElementById('payment-receipt-step').classList.add('hidden');
    document.getElementById('pay-station-label').textContent = pendingBooking.stationName;
    document.getElementById('pay-slot-label').textContent = `${pendingBooking.date} • ${pendingBooking.slot}`;

    const redeemCb = document.getElementById('redeem-eco-checkbox');
    const ecoPts = window.VoltStore.getState().user?.ecoPoints || 0;
    if (redeemCb) {
      redeemCb.checked = false;
      redeemCb.disabled = ecoPts < 50;
    }

    updatePayableDisplay();
    window.VoltApp.openModal('payment-modal');
  }

  function updatePayableDisplay() {
    if (!pendingBooking) return;
    const redeem = document.getElementById('redeem-eco-checkbox')?.checked;
    const finalAmt = Math.max(10, pendingBooking.baseAmount - (redeem ? 25 : 0));
    document.getElementById('pay-total-amount').textContent = `₹${finalAmt}.00`;
  }

  function processPayment() {
    if (!pendingBooking) return;
    const btn = document.getElementById('confirm-pay-btn');
    const redeem = document.getElementById('redeem-eco-checkbox')?.checked;
    const finalAmt = Math.max(10, pendingBooking.baseAmount - (redeem ? 25 : 0));

    let methodLabel = 'VoltWallet';
    if (activePayMethod === 'upi') {
      const upiId = document.getElementById('pay-upi-id').value.trim();
      if (!upiId.includes('@')) {
        window.VoltApp.toast('Please enter a valid UPI ID (e.g. name@okaxis)');
        return;
      }
      methodLabel = `UPI (${upiId})`;
    } else if (activePayMethod === 'card') {
      methodLabel = 'Card (•••• 8891)';
    } else if (activePayMethod === 'netbanking') {
      methodLabel = `NetBanking (${document.getElementById('pay-bank').value})`;
    }

    btn.disabled = true;
    btn.textContent = 'Processing via VoltPay India...';

    setTimeout(() => {
      const confirmed = {
        ...pendingBooking,
        amount: finalAmt,
        paymentMethod: methodLabel,
        txnId: 'TXN_IN_' + Math.floor(100000 + Math.random() * 900000),
        status: 'Confirmed'
      };

      window.VoltStore.addBooking(confirmed, redeem ? 50 : 0);

      btn.disabled = false;
      btn.textContent = 'Authorize & Pay Securely 🔒';

      document.getElementById('payment-checkout-step').classList.add('hidden');
      document.getElementById('payment-receipt-step').classList.remove('hidden');

      document.getElementById('receipt-details').innerHTML = `
        <div style="display:flex;justify-content:space-between;"><span>Booking ID:</span><strong class="mono text-cyan">${confirmed.id}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Transaction ID:</span><strong class="mono">${confirmed.txnId}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Station:</span><strong>${confirmed.stationName}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Slot:</span><strong>${confirmed.date} • ${confirmed.slot}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Connector / EV:</span><strong>${confirmed.connector} • ${confirmed.vehicle}</strong></div>
        <div style="display:flex;justify-content:space-between;"><span>Paid via:</span><strong>${confirmed.paymentMethod}</strong></div>
        <div style="display:flex;justify-content:space-between;color:#00ff9d;"><span>Total Paid (incl. GST):</span><strong>₹${confirmed.amount}.00</strong></div>
      `;

      // Sync charging simulator with latest booking
      window.VoltSnake?.setChargingContext(confirmed.stationName);
      window.VoltApp.toast(`✅ Slot ${confirmed.id} confirmed! +Eco-Points credited.`);
      pendingBooking = null;
    }, 650);
  }

  function openIssueModal(stationId) {
    const state = window.VoltStore.getState();
    const st = state.stations.find((s) => s.id === stationId);
    if (!st) return;

    document.getElementById('issue-station-id').value = st.id;
    document.getElementById('issue-station-name').textContent = `${st.name} — ${st.area}`;
    document.getElementById('issue-desc').value = '';
    window.VoltApp.openModal('issue-modal');
  }

  function handleIssueSubmit(e) {
    e.preventDefault();
    const state = window.VoltStore.getState();
    const stId = document.getElementById('issue-station-id').value;
    const st = state.stations.find((s) => s.id === stId);
    if (!st) return;

    const issue = {
      id: 'ISS-' + Math.floor(1000 + Math.random() * 9000),
      stationId: st.id,
      stationName: st.name,
      type: document.getElementById('issue-type').value,
      severity: document.getElementById('issue-severity').value,
      description: document.getElementById('issue-desc').value.trim(),
      reportedBy: state.user ? state.user.name : 'Anonymous Bhopal Driver',
      status: 'Open',
      createdAt: new Date().toLocaleString('en-IN', { hour12: false })
    };

    window.VoltStore.addIssue(issue);
    window.VoltApp.closeModal('issue-modal');
    window.VoltApp.toast(`🚨 Issue ${issue.id} reported & dispatched to Admin Panel.`);
  }

  function openMyBookingsModal() {
    const state = window.VoltStore.getState();
    const listEl = document.getElementById('my-bookings-list');
    if (!listEl) return;

    const userBookings = state.user
      ? state.bookings.filter((b) => b.userId === state.user.id || b.userName === state.user.name)
      : state.bookings;

    if (!userBookings.length) {
      listEl.innerHTML = `<p class="text-muted" style="text-align:center;padding:20px;">No bookings yet. Reserve a slot on the Bhopal Map!</p>`;
    } else {
      listEl.innerHTML = userBookings
        .map(
          (b) => `
        <div class="booking-item">
          <div>
            <div class="mono text-xs text-cyan">${b.id} • ${b.status}</div>
            <strong>${b.stationName}</strong>
            <div class="text-xs text-muted">${b.date} • ${b.slot} • ${b.connector} (${b.kwh} kWh)</div>
            <div class="text-xs text-emerald">Paid ₹${b.amount} via ${b.paymentMethod}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
            ${
              b.status === 'Confirmed'
                ? `<button class="btn btn-outline btn-xs" onclick="window.VoltStore.cancelBooking('${b.id}');window.VoltBooking.openMyBookingsModal();">Cancel</button>`
                : ''
            }
          </div>
        </div>`
        )
        .join('');
    }
    window.VoltApp.openModal('my-bookings-modal');
  }

  return {
    init,
    openBookingModal,
    openIssueModal,
    openMyBookingsModal
  };
})();
