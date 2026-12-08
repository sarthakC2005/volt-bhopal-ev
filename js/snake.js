/* =========================================================
   VoltBhopal // Neon Cyber-Snake Arcade (Charge & Play)
   ========================================================= */
window.VoltSnake = (function () {
  const GRID_COUNT = 20;
  const CELL = 22; // 20 * 22 = 440px
  let canvas, ctx;
  let snake = [];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 12, y: 10, turbo: false };
  let score = 0;
  let running = false;
  let paused = false;
  let loopTimer = null;
  let batteryPct = 48;
  let chargeInterval = null;

  function init() {
    canvas = document.getElementById('snake-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    document.getElementById('snake-start-btn')?.addEventListener('click', startGame);
    document.getElementById('snake-overlay-play')?.addEventListener('click', startGame);
    document.getElementById('snake-pause-btn')?.addEventListener('click', togglePause);

    document.querySelectorAll('.dpad-btn').forEach((btn) => {
      btn.addEventListener('click', () => setDirection(btn.dataset.dir));
    });

    document.getElementById('boost-charge-sim-btn')?.addEventListener('click', () => {
      batteryPct = batteryPct >= 100 ? 25 : Math.min(100, batteryPct + 5);
      updateBatteryHud();
    });

    window.addEventListener('keydown', handleKey);

    resetBoard();
    draw();
    updateBatteryHud();
    startChargeSimulation();
  }

  function startChargeSimulation() {
    if (chargeInterval) clearInterval(chargeInterval);
    chargeInterval = setInterval(() => {
      if (batteryPct < 100) {
        batteryPct = Math.min(100, batteryPct + 1);
        updateBatteryHud();
      }
    }, 6500);
  }

  function updateBatteryHud() {
    const fill = document.getElementById('sim-battery-fill');
    const pct = document.getElementById('sim-battery-pct');
    const eta = document.getElementById('sim-eta');
    const pill = document.getElementById('sim-charge-pill');
    const eco = document.getElementById('user-eco-points');

    if (fill) fill.style.width = `${batteryPct}%`;
    if (pct) pct.textContent = `${batteryPct}%`;
    if (eta) eta.textContent = batteryPct >= 100 ? 'Full (100%)' : `${Math.max(1, Math.round((100 - batteryPct) * 0.42))} min`;
    if (pill) pill.textContent = batteryPct >= 100 ? '✓ CHARGED' : '⚡ CHARGING';
    if (eco) {
      const pts = window.VoltStore.getState().user?.ecoPoints ?? 120;
      eco.textContent = `${pts} pts`;
    }
    const hsEl = document.getElementById('snake-high-score');
    if (hsEl) hsEl.textContent = window.VoltStore.getState().snakeHighScore;
  }

  function setChargingContext(stationName) {
    const el = document.getElementById('sim-station-name');
    if (el) el.textContent = `Connected: ${stationName}`;
    batteryPct = 35;
    updateBatteryHud();
  }

  function resetBoard() {
    snake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 }
    ];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    spawnFood();
    updateHud();
  }

  function spawnFood() {
    let valid = false;
    while (!valid) {
      const fx = Math.floor(Math.random() * GRID_COUNT);
      const fy = Math.floor(Math.random() * GRID_COUNT);
      valid = !snake.some((s) => s.x === fx && s.y === fy);
      if (valid) {
        food = { x: fx, y: fy, turbo: Math.random() < 0.2 };
      }
    }
  }

  function startGame() {
    resetBoard();
    running = true;
    paused = false;
    document.getElementById('snake-overlay')?.classList.add('hidden');
    document.getElementById('snake-pause-btn').textContent = '⏸ Pause';
    scheduleLoop();
  }

  function togglePause() {
    if (!running) return;
    paused = !paused;
    document.getElementById('snake-pause-btn').textContent = paused ? '▶ Resume' : '⏸ Pause';
    if (!paused) scheduleLoop();
  }

  function getSpeedMs() {
    const level = 1 + Math.floor(score / 50);
    return Math.max(68, 138 - (level - 1) * 10);
  }

  function scheduleLoop() {
    if (loopTimer) clearTimeout(loopTimer);
    if (!running || paused) return;
    loopTimer = setTimeout(() => {
      step();
      draw();
      if (running && !paused) scheduleLoop();
    }, getSpeedMs());
  }

  function setDirection(direction) {
    if (!running || paused) return;
    if (direction === 'UP' && dir.y !== 1) nextDir = { x: 0, y: -1 };
    if (direction === 'DOWN' && dir.y !== -1) nextDir = { x: 0, y: 1 };
    if (direction === 'LEFT' && dir.x !== 1) nextDir = { x: -1, y: 0 };
    if (direction === 'RIGHT' && dir.x !== -1) nextDir = { x: 1, y: 0 };
  }

  function handleKey(e) {
    const snakeViewActive = document.getElementById('view-snake')?.classList.contains('active');
    if (!snakeViewActive) return;

    const map = {
      ArrowUp: 'UP', w: 'UP', W: 'UP',
      ArrowDown: 'DOWN', s: 'DOWN', S: 'DOWN',
      ArrowLeft: 'LEFT', a: 'LEFT', A: 'LEFT',
      ArrowRight: 'RIGHT', d: 'RIGHT', D: 'RIGHT'
    };
    if (map[e.key]) {
      e.preventDefault();
      setDirection(map[e.key]);
    } else if (e.key === ' ') {
      e.preventDefault();
      togglePause();
    }
  }

  function step() {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    // Wall or self collision
    if (
      head.x < 0 ||
      head.x >= GRID_COUNT ||
      head.y < 0 ||
      head.y >= GRID_COUNT ||
      snake.some((seg) => seg.x === head.x && seg.y === head.y)
    ) {
      gameOver();
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score += food.turbo ? 30 : 10;
      if (score % 50 === 0) {
        window.VoltStore.addEcoPoints(10);
        window.VoltApp.toast('⚡ Arcade Milestone! +10 Volt Eco-Points unlocked.');
      }
      spawnFood();
      updateHud();
    } else {
      snake.pop();
    }
  }

  function gameOver() {
    running = false;
    window.VoltStore.updateSnakeHighScore(score);
    updateHud();
    updateBatteryHud();

    const overlay = document.getElementById('snake-overlay');
    if (overlay) {
      overlay.classList.remove('hidden');
      overlay.innerHTML = `
        <h3 style="color:#ff4d6d;">GRID COLLISION • GAME OVER</h3>
        <p>Final Score: <strong style="color:#00f0ff;">${score}</strong> &nbsp;|&nbsp; High Score: <strong style="color:#00ff9d;">${window.VoltStore.getState().snakeHighScore}</strong></p>
        <button class="btn btn-primary" id="snake-retry-btn">Play Again ⚡</button>
      `;
      document.getElementById('snake-retry-btn')?.addEventListener('click', startGame);
    }
  }

  function updateHud() {
    const sEl = document.getElementById('snake-score');
    const hsEl = document.getElementById('snake-high-score');
    const lvlEl = document.getElementById('snake-level');
    if (sEl) sEl.textContent = score;
    if (hsEl) hsEl.textContent = Math.max(score, window.VoltStore.getState().snakeHighScore);
    if (lvlEl) lvlEl.textContent = `${1 + Math.floor(score / 50)}x`;
  }

  function draw() {
    if (!ctx) return;
    ctx.fillStyle = '#040711';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle cyber grid
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.07)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_COUNT; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL, 0);
      ctx.lineTo(i * CELL, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL);
      ctx.lineTo(canvas.width, i * CELL);
      ctx.stroke();
    }

    // Energy Orb (Food)
    const fx = food.x * CELL + CELL / 2;
    const fy = food.y * CELL + CELL / 2;
    ctx.save();
    ctx.fillStyle = food.turbo ? '#ffb800' : '#00ff9d';
    ctx.shadowColor = food.turbo ? '#ffb800' : '#00ff9d';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(fx, fy, food.turbo ? 8 : 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Snake segments
    snake.forEach((seg, idx) => {
      const isHead = idx === 0;
      ctx.save();
      ctx.fillStyle = isHead ? '#00f0ff' : `rgba(0, 210, 255, ${Math.max(0.35, 1 - idx * 0.04)})`;
      if (isHead) {
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 12;
      }
      ctx.fillRect(seg.x * CELL + 2, seg.y * CELL + 2, CELL - 4, CELL - 4);
      ctx.restore();
    });
  }

  return {
    init,
    setChargingContext,
    updateBatteryHud
  };
})();
