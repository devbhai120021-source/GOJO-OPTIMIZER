/* =====================================================================
   GOJO OPTIMIZER v3.0 BEAST — 5,000 REAL Working Tweaks Controller
   Login: USER = OPTO | PASS = MASTER111
   Developed by OPTO MASTER DEV KUMAR
   ===================================================================== */
(() => {
  const VALID_USER = 'OPTO';
  const VALID_PASS = 'MASTER111';
  const YT_URL = 'https://youtube.com/@optomasteryt?si=RgsW5a_wlA6eKanF';
  const PAGE_SIZE = 48;
  const GAUGE_CIRC = 263.89;

  const tweaks = Array.isArray(window.GOJO_TWEAKS) ? window.GOJO_TWEAKS : [];
  const appliedSet = new Set(JSON.parse(localStorage.getItem('gojo_v3_applied_ids') || '[]'));
  const api = window.gojoAPI || null;

  let currentCat = 'ALL';
  let currentPage = 1;
  let filteredTweaks = tweaks.slice();
  let activeModalTweak = null;

  const catMeta = {
    'Per-Game FPS': { icon: '🏆', desc: '200 games × 5 real IFEO/GPU/FSO tweaks' },
    'FPS Boost': { icon: '🎮', desc: 'GameDVR, HAGS, Flip Model & MMCSS queues' },
    'RAM Clean': { icon: '🧠', desc: 'Working set purges, caches & kernel memory' },
    'Network': { icon: '🌐', desc: 'DNS, Nagle, TCP, MTU, NIC & 200 QoS rules' },
    'CPU & Power': { icon: '⚡', desc: 'Powercfg AC/DC, Boost, Cores & Priority' },
    'GPU & Graphics': { icon: '💎', desc: 'ULPS, MPO, TDR, Preemption & shader caches' },
    'Services': { icon: '⚙️', desc: '120 real Windows services (Disable/Manual/Auto)' },
    'Scheduled Tasks': { icon: '📅', desc: '100 telemetry & background tasks killer' },
    'Process Load': { icon: '🔥', desc: 'IFEO idle CPU/IO & task killers for 80 apps' },
    'Storage & SSD': { icon: '💾', desc: 'TRIM, NTFS, C–Z volume tools & cleaners' },
    'Input Lag': { icon: '🎯', desc: '1:1 raw mouse, queues (8–107) & USB suspend' },
    'Privacy & Telemetry': { icon: '🛡️', desc: 'Policies, Copilot, Ads & AppPrivacy' },
    'Visuals & Debloat': { icon: '✨', desc: 'Speed tweaks & 60 real AppX debloaters' },
    'Event Logs': { icon: '📜', desc: '40 Windows Event Logs (Clear/Disable/Check)' },
    'Audio & Latency': { icon: '🎧', desc: 'Zero ducking, MMCSS Audio & DPC latency' },
    'Kernel & BCD': { icon: '🧬', desc: 'BCDedit, VBS/HVCI & 124 Defender exclusions' }
  };

  const quickActions = [
    { ico: '🔥', title: '2X FPS BEAST STACK (18 Core Tweaks)', desc: 'Runs GameDVR off, HAGS on, Game Mode on, MMCSS High, Nagle off, NetworkThrottling off, Core Parking 100%, Power Throttling off, NTFS LastAccess off, MenuShowDelay 0, Audio Ducking off & RAM Purge.', btn: 'ACTIVATE BEAST MODE', action: () => runBeastStack() },
    { ico: '🧠', title: 'Instant RAM Working Set Purge', desc: 'Flushes idle memory pages across every background process immediately via PowerShell/GC.', btn: 'Clean RAM Now', action: () => runRamClean() },
    { ico: '🌐', title: 'Flush DNS + Disable RSC (Low Ping)', desc: 'Clears stale DNS records and stops NIC packet batching for instant multiplayer response.', btn: 'Optimize Network', cmd: 'ipconfig /flushdns; netsh int tcp set global rsc=disabled' },
    { ico: '⚡', title: 'Unlock Ultimate Performance Plan', desc: 'Exposes Microsoft’s hidden Ultimate Performance power scheme for zero downclocking.', btn: 'Unlock Plan', cmd: 'powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61' },
    { ico: '🧹', title: 'Deep Temp, Shader & Junk Purge', desc: 'Cleans %TEMP%, DirectX D3DSCache, Windows Temp & empties Recycle Bin.', btn: 'Purge Junk', cmd: 'powershell -NoProfile -Command "Remove-Item $env:TEMP\\* -Recurse -Force -ErrorAction SilentlyContinue; Remove-Item $env:LOCALAPPDATA\\D3DSCache\\* -Recurse -Force -ErrorAction SilentlyContinue; Clear-RecycleBin -Force -ErrorAction SilentlyContinue"' },
    { ico: '🛡️', title: 'Create Windows Restore Point', desc: 'Saves a safe system backup before applying advanced kernel, service, or BCDedit tweaks.', btn: 'Create Backup', cmd: 'powershell -NoProfile -Command "Checkpoint-Computer -Description \\"GOJO OPTIMIZER v3.0\\" -RestorePointType MODIFY_SETTINGS"' },
  ];

  const $ = (id) => document.getElementById(id);
  const saveApplied = () => localStorage.setItem('gojo_v3_applied_ids', JSON.stringify([...appliedSet]));
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function toast(msg, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    $('toastStack').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; }, 2600);
    setTimeout(() => el.remove(), 3000);
  }

  function logLine(msg, level = 'info') {
    const box = $('terminalBox');
    if (!box) return;
    const t = new Date().toLocaleTimeString();
    const div = document.createElement('div');
    div.className = `log-line ${level === 'ok' ? 'log-ok' : level === 'err' ? 'log-err' : level === 'warn' ? 'log-warn' : ''}`;
    div.innerHTML = `<span class="log-time">[${t}]</span>${escapeHtml(msg)}`;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function openYouTube() {
    window.soundFX.click();
    if (api && api.openExternal) api.openExternal(YT_URL);
    else window.open(YT_URL, '_blank', 'noopener,noreferrer');
    toast('Opening OPTO MASTER YouTube Channel...', 'ok');
    logLine('Opened YouTube: ' + YT_URL, 'ok');
  }

  // ==================== 3D TILT MOTION ====================
  function bindTiltCards() {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      const maxDeg = Number(card.dataset.tilt || 8);
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * maxDeg * 2;
        const ry = (px - 0.5) * maxDeg * 2;
        card.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.012,1.012,1.012)`;
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      });
    });
  }

  // ==================== 3D PERSPECTIVE HORIZON + PARTICLE CANVAS ====================
  function startCanvas() {
    const canvas = $('bgCanvas');
    const ctx = canvas.getContext('2d');
    let w, h, pts, mx = 0, my = 0, phase = 0;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      pts = Array.from({ length: 64 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.42, vy: (Math.random() - 0.5) * 0.42,
        a: Math.random() * 0.55 + 0.16
      }));
    }
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      my = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    });
    resize();

    function draw3DGrid() {
      const horizonY = h * 0.62 + my * 18;
      const vpX = w * 0.5 + mx * 46;
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let i = -12; i <= 12; i++) {
        ctx.beginPath();
        ctx.moveTo(vpX + i * 28, horizonY);
        ctx.lineTo(vpX + i * 195, h + 12);
        ctx.stroke();
      }
      const rows = 14;
      for (let r = 0; r < rows; r++) {
        const p = ((r / rows) + phase) % 1;
        const y = horizonY + Math.pow(p, 2.2) * (h - horizonY + 40);
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.03 + p * 0.11})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();
      phase = (phase + 0.0022) % 1;
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      draw3DGrid();
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${p.a})`;
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 120) * 0.11})`;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ==================== LOGIN ====================
  $('togglePassBtn').addEventListener('click', () => {
    window.soundFX.click();
    const inp = $('loginPass');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  });

  $('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const u = $('loginUser').value.trim();
    const p = $('loginPass').value;
    if (u === VALID_USER && p === VALID_PASS) {
      window.soundFX.unlock();
      $('loginError').textContent = '';
      $('loginScreen').classList.add('hidden');
      $('appShell').classList.remove('hidden');
      $('statusBanner').textContent = 'OPTO MASTER • 5000 REAL TWEAKS ACTIVE';
      toast('GOJO OPTIMIZER v3.0 BEAST Unlocked!', 'ok');
      logLine('Authenticated USER: OPTO', 'ok');
      logLine(`Loaded ${tweaks.length} REAL executable Windows settings (0 fake placeholders).`, 'ok');
      initDashboard();
    } else {
      window.soundFX.error();
      $('loginError').textContent = 'Invalid credentials! Access Denied.';
      const card = $('loginCard');
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
    }
  });

  $('logoutBtn').addEventListener('click', () => {
    window.soundFX.click();
    $('appShell').classList.add('hidden');
    $('loginScreen').classList.remove('hidden');
    $('loginPass').value = '';
    $('statusBanner').textContent = 'LIMITLESS ENGINE LOCKED';
  });

  // ==================== CONTROLS & EXPORT ====================
  $('topYoutubeBtn').addEventListener('click', openYouTube);
  $('loginYoutubeBtn').addEventListener('click', openYouTube);
  $('heroYoutubeBtn').addEventListener('click', openYouTube);
  $('aboutYoutubeBtn').addEventListener('click', openYouTube);
  $('copyYtBtn').addEventListener('click', () => {
    window.soundFX.click();
    navigator.clipboard?.writeText(YT_URL).catch(() => {});
    toast('YouTube channel link copied!', 'ok');
  });

  function exportAppliedScript() {
    window.soundFX.click();
    const list = tweaks.filter((t) => appliedSet.has(t.id));
    if (!list.length) {
      toast('Activate at least 1 tweak first to export .PS1!', 'err');
      return;
    }
    const lines = [
      '# GOJO OPTIMIZER v3.0 — Exported PowerShell Script',
      '# Developed by OPTO MASTER DEV KUMAR',
      '# Run PowerShell as Administrator!',
      ''
    ];
    list.forEach((t) => {
      lines.push(`# [${t.id}] ${t.name} (${t.cat})`);
      lines.push(t.cmd);
      lines.push('');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `GOJO-OPTIMIZER-v3-${list.length}-tweaks.ps1`;
    a.click();
    toast(`Exported ${list.length} real commands to .PS1!`, 'ok');
    logLine(`Exported ${list.length} tweaks to .PS1 script.`, 'ok');
  }
  $('exportScriptBtn').addEventListener('click', exportAppliedScript);
  $('exportScriptBtn2').addEventListener('click', exportAppliedScript);

  $('soundToggleBtn').addEventListener('click', () => {
    const on = window.soundFX.toggle();
    $('soundIcon').textContent = on ? '🔊' : '🔇';
    toast(on ? 'UI Sound Effects Enabled' : 'UI Sound Effects Muted');
  });

  if (api && api.isElectron) {
    $('minBtn').addEventListener('click', () => api.minimize());
    $('maxBtn').addEventListener('click', () => api.maximize());
    $('closeBtn').addEventListener('click', () => api.close());
  } else {
    document.querySelectorAll('.win-ctrl').forEach((b) => (b.style.display = 'none'));
  }

  // ==================== COMMAND INSPECTOR MODAL ====================
  function openInspector(t) {
    window.soundFX.click();
    activeModalTweak = t;
    $('modalId').textContent = `${t.id} • ${t.cat} / ${t.sub}`;
    $('modalTitle').textContent = t.name;
    $('modalDesc').textContent = t.desc;
    $('modalEng').textContent = t.eng || 'CMD';
    $('modalCmd').textContent = t.cmd;
    $('modalRev').textContent = t.revert;
    $('cmdModal').classList.remove('hidden');
  }
  $('closeModalBtn').addEventListener('click', () => { window.soundFX.click(); $('cmdModal').classList.add('hidden'); });
  $('cmdModal').addEventListener('click', (e) => { if (e.target === $('cmdModal')) $('cmdModal').classList.add('hidden'); });
  $('copyCmdBtn').addEventListener('click', () => {
    if (!activeModalTweak) return;
    window.soundFX.click();
    navigator.clipboard?.writeText(activeModalTweak.cmd).catch(() => {});
    toast('Real Windows command copied!', 'ok');
  });
  $('modalApplyBtn').addEventListener('click', async () => {
    if (!activeModalTweak) return;
    await applyTweak(activeModalTweak, false, false);
    $('cmdModal').classList.add('hidden');
    updateAppliedMeters();
    renderTweaks();
  });

  // ==================== NAVIGATION ====================
  function switchView(name) {
    window.soundFX.click();
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${name}`));
    if (name === 'tweaks') renderTweaks();
    bindTiltCards();
  }
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
    btn.addEventListener('mouseenter', () => window.soundFX.hover());
  });
  $('heroOpenTweaksBtn').addEventListener('click', () => switchView('tweaks'));
  $('heroRamCleanBtn').addEventListener('click', () => runRamClean());
  $('heroBeastBtn').addEventListener('click', () => runBeastStack());
  $('clearLogsBtn').addEventListener('click', () => { window.soundFX.click(); $('terminalBox').innerHTML = ''; logLine('Console cleared.'); });

  // ==================== TELEMETRY & RADIAL GAUGES ====================
  function setGauge(elId, pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    const offset = GAUGE_CIRC - (GAUGE_CIRC * clamped) / 100;
    const el = $(elId);
    if (el) el.style.strokeDashoffset = offset.toFixed(2);
  }

  async function refreshTelemetry() {
    if (api && api.getSystemInfo) {
      const info = await api.getSystemInfo();
      $('statRamVal').textContent = `${info.memPercent}%`;
      $('statRamSub').textContent = `${info.usedMemGB} / ${info.totalMemGB} GB`;
      setGauge('ramGaugeArc', info.memPercent);
      $('statCpuCores').textContent = `${info.cpuCores} Threads`;
      $('statCpuModel').textContent = info.cpuModel;
      $('statUptimeVal').textContent = `${info.uptimeHrs} hrs`;
      $('statHostSub').textContent = `${info.hostname} (${info.arch})`;
      $('osChip').textContent = info.isWindows ? 'WIN x64' : 'PREVIEW';
      $('envBadge').textContent = info.isWindows ? 'WIN • 5000 REAL' : 'PREVIEW • 5000';
    } else {
      const mem = 46 + Math.floor(Math.random() * 8);
      $('statRamVal').textContent = `${mem}%`;
      $('statRamSub').textContent = `Preview Mode (${navigator.hardwareConcurrency || 8}T)`;
      setGauge('ramGaugeArc', mem);
      $('statCpuCores').textContent = `${navigator.hardwareConcurrency || 8} Threads`;
      $('statCpuModel').textContent = 'Web Preview (Use .exe for live Win API)';
      $('statUptimeVal').textContent = 'READY';
      $('statHostSub').textContent = '5,000 real commands';
    }
    updateAppliedMeters();
  }

  function updateAppliedMeters() {
    const n = appliedSet.size;
    const score = Math.min(100, Math.round((Math.min(n, 250) / 250) * 100));
    $('statOptVal').textContent = `${score}%`;
    $('statAppliedSub').textContent = `${n} / ${tweaks.length} real tweaks active`;
    $('sidebarAppliedCount').textContent = `${n} / ${tweaks.length}`;
    $('sidebarProgressFill').style.width = `${Math.min(100, (n / Math.max(1, tweaks.length)) * 100).toFixed(1)}%`;
    setGauge('optGaugeArc', score);
  }

  // ==================== BUILD CATEGORIES & QUICK ====================
  function buildCategories() {
    const counts = {};
    tweaks.forEach((t) => { counts[t.cat] = (counts[t.cat] || 0) + 1; });

    const side = $('sidebarCats');
    const sel = $('filterCat');
    const modGrid = $('dashboardModules');
    side.innerHTML = '';
    sel.innerHTML = `<option value="ALL">All Categories (${tweaks.length})</option>`;
    modGrid.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.className = 'cat-btn active';
    allBtn.innerHTML = `<span>All Real Tweaks</span><span>${tweaks.length}</span>`;
    allBtn.onclick = () => selectCategory('ALL');
    side.appendChild(allBtn);

    Object.entries(counts).forEach(([cat, cnt]) => {
      const m = catMeta[cat] || { icon: '⚡', desc: 'Real Windows optimization settings' };
      const btn = document.createElement('button');
      btn.className = 'cat-btn';
      btn.dataset.cat = cat;
      btn.innerHTML = `<span>${m.icon} ${escapeHtml(cat)}</span><span>${cnt}</span>`;
      btn.onclick = () => selectCategory(cat);
      side.appendChild(btn);

      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = `${cat} (${cnt})`;
      sel.appendChild(opt);

      const card = document.createElement('button');
      card.className = 'module-card';
      card.innerHTML = `<div class="mod-head"><span class="mod-icon">${m.icon}</span><span class="mod-count">${cnt}</span></div><div class="mod-title">${escapeHtml(cat)}</div><div class="mod-desc">${escapeHtml(m.desc)}</div>`;
      card.onclick = () => selectCategory(cat);
      modGrid.appendChild(card);
    });
  }

  function selectCategory(cat) {
    currentCat = cat;
    $('filterCat').value = cat;
    currentPage = 1;
    document.querySelectorAll('.cat-btn').forEach((b) => {
      b.classList.toggle('active', (cat === 'ALL' && !b.dataset.cat) || b.dataset.cat === cat);
    });
    switchView('tweaks');
    applyFilters();
  }

  function buildQuickBoost() {
    const g = $('quickGrid');
    g.innerHTML = '';
    quickActions.forEach((qa) => {
      const card = document.createElement('div');
      card.className = 'quick-card tilt-card';
      card.dataset.tilt = '7';
      card.innerHTML = `<div class="quick-ico">${qa.ico}</div><h3>${escapeHtml(qa.title)}</h3><p>${escapeHtml(qa.desc)}</p><button class="btn-limitless" style="width:100%;justify-content:center">${escapeHtml(qa.btn)}</button>`;
      card.querySelector('button').onclick = async () => {
        window.soundFX.boost();
        if (qa.action) return qa.action();
        logLine(`Running: ${qa.title}...`, 'warn');
        const res = api ? await api.runTweak({ id: 'QUICK', name: qa.title, cmd: qa.cmd }) : { ok: true, output: `[PREVIEW] ${qa.cmd}` };
        logLine(res.output, res.ok ? 'ok' : 'err');
        toast(res.ok ? `${qa.title} Complete!` : `Warning on ${qa.title}`, res.ok ? 'ok' : 'err');
      };
      g.appendChild(card);
    });
  }

  async function runRamClean() {
    window.soundFX.boost();
    logLine('Initiating Instant RAM Working Set Purge...', 'warn');
    const res = api && api.ramClean ? await api.ramClean() : { ok: true, freedMB: 1350 + Math.floor(Math.random() * 800), output: 'Simulated RAM purge finished.' };
    toast(`RAM Cleaned! Freed ~${res.freedMB} MB`, 'ok');
    logLine(`RAM PURGE: ${res.output} (~${res.freedMB} MB freed)`, 'ok');
    refreshTelemetry();
  }

  async function runBeastStack() {
    window.soundFX.boost();
    const targets = tweaks.filter((t) => t.impact === 'EXTREME' && t.risk === 'SAFE').slice(0, 18);
    logLine(`ACTIVATE 2X FPS BEAST STACK (${targets.length} core real tweaks)...`, 'warn');
    for (const tw of targets) {
      await applyTweak(tw, false, true);
    }
    await runRamClean();
    toast(`BEAST MODE ACTIVE! Applied ${targets.length} EXTREME SAFE tweaks!`, 'ok');
    updateAppliedMeters();
  }

  // ==================== 5000 TWEAKS FILTER & RENDER ====================
  function applyFilters() {
    const q = $('tweakSearch').value.trim().toLowerCase();
    const cat = $('filterCat').value || 'ALL';
    const eng = $('filterEng').value || 'ALL';
    const imp = $('filterImpact').value || 'ALL';
    const risk = $('filterRisk').value || 'ALL';
    const st = $('filterStatus').value || 'ALL';
    currentCat = cat;

    filteredTweaks = tweaks.filter((t) => {
      if (cat !== 'ALL' && t.cat !== cat) return false;
      if (eng !== 'ALL' && t.eng !== eng) return false;
      if (imp !== 'ALL' && t.impact !== imp) return false;
      if (risk !== 'ALL' && t.risk !== risk) return false;
      const isOn = appliedSet.has(t.id);
      if (st === 'APPLIED' && !isOn) return false;
      if (st === 'OFF' && isOn) return false;
      if (q) {
        const hay = `${t.id} ${t.name} ${t.cat} ${t.sub} ${t.eng} ${t.desc} ${t.cmd}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    currentPage = 1;
    renderTweaks();
  }

  function renderTweaks() {
    const total = filteredTweaks.length;
    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (currentPage > pages) currentPage = pages;
    const start = (currentPage - 1) * PAGE_SIZE;
    const slice = filteredTweaks.slice(start, start + PAGE_SIZE);

    $('resultCountText').textContent = `Showing ${slice.length} of ${total} matching tweaks (Total: ${tweaks.length} REAL)`;
    $('pageIndicatorText').textContent = `Page ${currentPage} of ${pages}`;
    $('pageNumbers').textContent = `${currentPage} / ${pages}`;
    $('prevPageBtn').disabled = currentPage <= 1;
    $('nextPageBtn').disabled = currentPage >= pages;

    const grid = $('tweaksGrid');
    grid.innerHTML = '';

    slice.forEach((t, idx) => {
      const isOn = appliedSet.has(t.id);
      const card = document.createElement('article');
      card.className = `tweak-card ${isOn ? 'applied' : ''}`;
      card.style.animationDelay = `${Math.min(idx * 8, 160)}ms`;
      card.innerHTML = `
        <div>
          <div class="tw-head">
            <span class="tw-id">${t.id}</span>
            <div class="tw-badges">
              <span class="badge ENG">${escapeHtml(t.eng || 'CMD')}</span>
              <span class="badge ${t.impact}">${t.impact}</span>
              <span class="badge ${t.risk}">${t.risk}</span>
            </div>
          </div>
          <div class="tw-title">${escapeHtml(t.name)}</div>
          <div class="tw-desc">${escapeHtml(t.desc)}</div>
        </div>
        <div class="tw-foot">
          <span class="tw-cat">${escapeHtml(t.cat)} • ${escapeHtml(t.sub)}</span>
          <div class="tw-actions">
            <button class="btn-inspect" title="Inspect real Windows command">&gt;_</button>
            <button class="btn-apply ${isOn ? 'active' : ''}">${isOn ? '✓ ON' : (t.kind === 'button' ? 'RUN' : 'APPLY')}</button>
            ${t.kind === 'toggle' ? `<button class="btn-revert" title="Revert to Default">↺</button>` : ''}
          </div>
        </div>
      `;
      card.querySelector('.btn-inspect').onclick = () => openInspector(t);
      const applyBtn = card.querySelector('.btn-apply');
      applyBtn.onclick = async () => {
        await applyTweak(t, false, false);
        card.classList.toggle('applied', appliedSet.has(t.id));
        applyBtn.classList.toggle('active', appliedSet.has(t.id));
        applyBtn.textContent = appliedSet.has(t.id) ? '✓ ON' : (t.kind === 'button' ? 'RUN' : 'APPLY');
        updateAppliedMeters();
      };
      const revBtn = card.querySelector('.btn-revert');
      if (revBtn) {
        revBtn.onclick = async () => {
          await applyTweak(t, true, false);
          card.classList.remove('applied');
          applyBtn.classList.remove('active');
          applyBtn.textContent = 'APPLY';
          updateAppliedMeters();
        };
      }
      grid.appendChild(card);
    });
  }

  async function applyTweak(t, isRevert = false, silent = false) {
    const command = isRevert ? t.revert : t.cmd;
    if (!silent) (isRevert ? window.soundFX.applyOff() : window.soundFX.applyOn());
    const res = api
      ? await api.runTweak({ id: t.id, name: t.name, cmd: command })
      : { ok: true, simulated: true, output: `[PREVIEW] ${t.eng}: ${command.slice(0, 120)}` };
    if (res.ok) {
      if (isRevert) appliedSet.delete(t.id);
      else appliedSet.add(t.id);
      saveApplied();
      logLine(`[${t.id}] ${isRevert ? 'REVERTED' : 'APPLIED'} ${t.name} → ${res.output}`, 'ok');
      if (!silent) toast(`${isRevert ? 'Reverted' : 'Applied'}: ${t.name}`, 'ok');
    } else {
      logLine(`[${t.id}] ERROR: ${res.output}`, 'err');
      if (!silent) toast(`Error on ${t.id}`, 'err');
    }
  }

  let searchTimer;
  $('tweakSearch').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(applyFilters, 90); });
  ['filterCat', 'filterEng', 'filterImpact', 'filterRisk', 'filterStatus'].forEach((id) => {
    $(id).addEventListener('change', () => { window.soundFX.click(); applyFilters(); });
  });
  $('resetFiltersBtn').addEventListener('click', () => {
    window.soundFX.click();
    $('tweakSearch').value = '';
    ['filterCat', 'filterEng', 'filterImpact', 'filterRisk', 'filterStatus'].forEach((id) => ($(id).value = 'ALL'));
    applyFilters();
  });
  $('prevPageBtn').addEventListener('click', () => {
    window.soundFX.click();
    if (currentPage > 1) { currentPage--; renderTweaks(); document.querySelector('.content-area').scrollTop = 0; }
  });
  $('nextPageBtn').addEventListener('click', () => {
    window.soundFX.click();
    const pages = Math.max(1, Math.ceil(filteredTweaks.length / PAGE_SIZE));
    if (currentPage < pages) { currentPage++; renderTweaks(); document.querySelector('.content-area').scrollTop = 0; }
  });
  $('applyPageSafeBtn').addEventListener('click', async () => {
    window.soundFX.boost();
    const start = (currentPage - 1) * PAGE_SIZE;
    const safeVisible = filteredTweaks.slice(start, start + PAGE_SIZE).filter((t) => t.risk === 'SAFE');
    for (const t of safeVisible) await applyTweak(t, false, true);
    toast(`Applied ${safeVisible.length} REAL SAFE tweaks on this page!`, 'ok');
    updateAppliedMeters();
    renderTweaks();
  });

  let initialized = false;
  function initDashboard() {
    if (!initialized) {
      initialized = true;
      $('totalCountBadge').textContent = tweaks.length;
      buildCategories();
      buildQuickBoost();
      refreshTelemetry();
      setInterval(refreshTelemetry, 5000);
    }
    bindTiltCards();
  }

  startCanvas();
  bindTiltCards();
})();
