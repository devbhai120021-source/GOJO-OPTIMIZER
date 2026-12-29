/* =====================================================================
   GOJO OPTIMIZER v2.0 — Main Renderer Controller
   Login Gate: USER = OPTO | PASS = MASTER111
   Developer: OPTO MASTER DEV KUMAR
   ===================================================================== */
(() => {
  const VALID_USER = 'OPTO';
  const VALID_PASS = 'MASTER111';
  const YT_URL = 'https://youtube.com/@optomasteryt?si=RgsW5a_wlA6eKanF';
  const PAGE_SIZE = 48;

  const tweaks = Array.isArray(window.GOJO_TWEAKS) ? window.GOJO_TWEAKS : [];
  const appliedSet = new Set(JSON.parse(localStorage.getItem('gojo_applied_ids') || '[]'));
  const api = window.gojoAPI || null;

  let currentView = 'dashboard';
  let currentCat = 'ALL';
  let currentPage = 1;
  let filteredTweaks = tweaks.slice();

  const catMeta = {
    'FPS Boost': { icon: '🎮', desc: 'GameDVR, HAGS, MMCSS, FSO & 76 per-game profiles' },
    'RAM Clean': { icon: '🧠', desc: 'Standby purge, Working Set trim & kernel memory' },
    'Network': { icon: '🌐', desc: 'Low ping TCP, Nagle, DNS, QoS DSCP & NIC tuning' },
    'CPU & Power': { icon: '⚡', desc: 'Ultimate Plan, Core unparking, Boost & affinity' },
    'GPU & Graphics': { icon: '💎', desc: 'NVIDIA, AMD, Intel, DX12, Vulkan & shader caches' },
    'Services': { icon: '⚙️', desc: 'Safe disable/manual control for Windows services' },
    'Storage & SSD': { icon: '💾', desc: 'TRIM, NTFS, temp cleaners & NVMe queue tuning' },
    'Input Lag': { icon: '🎯', desc: '1:1 raw mouse, keyboard queues & USB latency' },
    'Privacy & Telemetry': { icon: '🛡️', desc: 'Kill telemetry, ads, Copilot & tracking hooks' },
    'Visuals & Debloat': { icon: '✨', desc: 'Instant UI speed & one-click AppX debloater' },
    'Audio & Latency': { icon: '🎧', desc: 'Zero ducking, MMCSS Pro Audio & DPC tuning' },
    'Kernel & BCD': { icon: '🧬', desc: 'BCDedit timers, VBS toggle, DISM, SFC & restore' }
  };

  const quickActions = [
    { ico: '🧠', title: 'Instant RAM Purge', desc: 'Trims idle working sets across background apps and frees standby memory immediately.', btn: 'Clean RAM Now', action: () => runRamClean() },
    { ico: '🌐', title: 'Flush DNS & Boost Ping', desc: 'Clears DNS cache, disables network throttling, and tunes TCP latency flags.', btn: 'Optimize Network', cmd: 'ipconfig /flushdns; netsh int tcp set global rsc=disabled' },
    { ico: '⚡', title: 'Unlock Ultimate Performance', desc: 'Duplicates & exposes Microsoft’s hidden Ultimate Performance power scheme.', btn: 'Unlock Plan', cmd: 'powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61' },
    { ico: '🧹', title: 'Deep Temp & Junk Clean', desc: 'Removes Windows Temp, user %TEMP%, DirectX shader blobs & Recycle Bin junk.', btn: 'Clean Junk', cmd: 'powershell -NoProfile -Command "Remove-Item $env:TEMP\\* -Recurse -Force -ErrorAction SilentlyContinue; Clear-RecycleBin -Force -ErrorAction SilentlyContinue"' },
    { ico: '🎮', title: 'Enable Max FPS Gaming Pack', desc: 'Applies Game Mode, disables GameDVR capture, enables HAGS & sets MMCSS Games High.', btn: 'Activate Pack', action: () => applyGamingPack() },
    { ico: '🛡️', title: 'Create Restore Point', desc: 'Saves a Windows System Restore snapshot before applying deep kernel/registry changes.', btn: 'Backup Now', cmd: 'powershell -NoProfile -Command "Checkpoint-Computer -Description \\"GOJO OPTIMIZER\\" -RestorePointType MODIFY_SETTINGS"' }
  ];

  // Helpers
  const $ = (id) => document.getElementById(id);
  const saveApplied = () => localStorage.setItem('gojo_applied_ids', JSON.stringify([...appliedSet]));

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

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function openYouTube() {
    window.soundFX.click();
    if (api && api.openExternal) {
      api.openExternal(YT_URL);
    } else {
      window.open(YT_URL, '_blank', 'noopener,noreferrer');
    }
    toast('Opening OPTO MASTER YouTube Channel...', 'ok');
    logLine('Opened YouTube channel: ' + YT_URL, 'ok');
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
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`;
        card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      });
    });
  }

  // ==================== AMBIENT PARTICLE CANVAS ====================
  function startCanvas() {
    const canvas = $('bgCanvas');
    const ctx = canvas.getContext('2d');
    let w, h, pts;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      pts = Array.from({ length: 58 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.6,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        a: Math.random() * 0.55 + 0.15
      }));
    }
    window.addEventListener('resize', resize);
    resize();

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${p.a})`;
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 125) * 0.12})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ==================== LOGIN SYSTEM ====================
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
      $('statusBanner').textContent = 'AUTHENTICATED • OPTO MASTER';
      toast('Welcome OPTO MASTER! GOJO OPTIMIZER Unlocked.', 'ok');
      logLine('Authentication succeeded for USER: OPTO', 'ok');
      logLine(`Loaded ${tweaks.length} deep optimization settings.`, 'ok');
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

  // ==================== WINDOW & TOP BAR CONTROLS ====================
  $('topYoutubeBtn').addEventListener('click', openYouTube);
  $('loginYoutubeBtn').addEventListener('click', openYouTube);
  $('heroYoutubeBtn').addEventListener('click', openYouTube);
  $('aboutYoutubeBtn').addEventListener('click', openYouTube);
  $('copyYtBtn').addEventListener('click', () => {
    window.soundFX.click();
    navigator.clipboard?.writeText(YT_URL).catch(() => {});
    toast('YouTube channel link copied!', 'ok');
  });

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

  // ==================== NAVIGATION ====================
  function switchView(name) {
    window.soundFX.click();
    currentView = name;
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === name);
    });
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${name}`);
    });
    if (name === 'tweaks') renderTweaks();
    bindTiltCards();
  }

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
    btn.addEventListener('mouseenter', () => window.soundFX.hover());
  });

  $('heroOpenTweaksBtn').addEventListener('click', () => switchView('tweaks'));
  $('heroRamCleanBtn').addEventListener('click', () => runRamClean());
  $('clearLogsBtn').addEventListener('click', () => {
    window.soundFX.click();
    $('terminalBox').innerHTML = '';
    logLine('Console cleared.', 'info');
  });

  // ==================== TELEMETRY ====================
  async function refreshTelemetry() {
    if (api && api.getSystemInfo) {
      const info = await api.getSystemInfo();
      $('statRamVal').textContent = `${info.memPercent}%`;
      $('statRamSub').textContent = `${info.usedMemGB} / ${info.totalMemGB} GB RAM used`;
      $('statRamBar').style.width = `${info.memPercent}%`;
      $('statCpuCores').textContent = `${info.cpuCores} Threads`;
      $('statCpuModel').textContent = info.cpuModel;
      $('statUptimeVal').textContent = `${info.uptimeHrs} hrs`;
      $('statHostSub').textContent = `${info.hostname} (${info.arch})`;
      $('osChip').textContent = info.isWindows ? 'WINDOWS' : 'PREVIEW';
      $('envBadge').textContent = info.isWindows ? 'WIN x64 • 2000' : 'PREVIEW • 2000';
    } else {
      const mem = 48 + Math.floor(Math.random() * 8);
      $('statRamVal').textContent = `${mem}%`;
      $('statRamSub').textContent = `Simulated Preview (${navigator.hardwareConcurrency || 8} Threads)`;
      $('statRamBar').style.width = `${mem}%`;
      $('statCpuCores').textContent = `${navigator.hardwareConcurrency || 8} Threads`;
      $('statCpuModel').textContent = 'Web Preview Environment (Build .exe for live Win API)';
      $('statUptimeVal').textContent = 'Ready';
      $('statHostSub').textContent = 'OPTO MASTER Preview';
      $('osChip').textContent = 'PREVIEW';
    }
    updateAppliedMeters();
  }

  function updateAppliedMeters() {
    const n = appliedSet.size;
    $('statAppliedVal').textContent = n;
    $('statAppliedSub').textContent = `${n} of ${tweaks.length} tweaks active`;
    $('sidebarAppliedCount').textContent = `${n} / ${tweaks.length}`;
    const pct = Math.min(100, Math.round((n / Math.max(1, tweaks.length)) * 100));
    $('sidebarProgressFill').style.width = `${pct}%`;
  }

  // ==================== BUILD CATEGORIES & DASHBOARD ====================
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
    allBtn.innerHTML = `<span>All 2000 Tweaks</span><span>${tweaks.length}</span>`;
    allBtn.onclick = () => selectCategory('ALL');
    side.appendChild(allBtn);

    Object.entries(counts).forEach(([cat, cnt]) => {
      const m = catMeta[cat] || { icon: '⚡', desc: 'Deep Windows optimization settings' };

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
      card.innerHTML = `
        <div class="mod-head"><span class="mod-icon">${m.icon}</span><span class="mod-count">${cnt}</span></div>
        <div class="mod-title">${escapeHtml(cat)}</div>
        <div class="mod-desc">${escapeHtml(m.desc)}</div>
      `;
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
  }

  function buildQuickBoost() {
    const g = $('quickGrid');
    g.innerHTML = '';
    quickActions.forEach((qa) => {
      const card = document.createElement('div');
      card.className = 'quick-card tilt-card';
      card.dataset.tilt = '6';
      card.innerHTML = `
        <div class="quick-ico">${qa.ico}</div>
        <h3>${escapeHtml(qa.title)}</h3>
        <p>${escapeHtml(qa.desc)}</p>
        <button class="btn-limitless" style="width:100%;justify-content:center">${escapeHtml(qa.btn)}</button>
      `;
      card.querySelector('button').onclick = async () => {
        window.soundFX.boost();
        if (qa.action) {
          await qa.action();
        } else if (qa.cmd) {
          logLine(`Running Quick Action: ${qa.title}...`, 'warn');
          const res = api ? await api.runTweak({ id: 'QUICK', name: qa.title, cmd: qa.cmd }) : { ok: true, simulated: true, output: `[PREVIEW] Executed: ${qa.cmd}` };
          logLine(res.output, res.ok ? 'ok' : 'err');
          toast(res.ok ? `${qa.title} Completed!` : `${qa.title} Warning`, res.ok ? 'ok' : 'err');
        }
      };
      g.appendChild(card);
    });
  }

  async function runRamClean() {
    window.soundFX.boost();
    logLine('Initiating Instant RAM Working Set Purge...', 'warn');
    let res;
    if (api && api.ramClean) {
      res = await api.ramClean();
    } else {
      res = { ok: true, freedMB: 1120 + Math.floor(Math.random() * 640), output: 'Simulated RAM purge finished.' };
    }
    toast(`RAM Cleaned! Freed ~${res.freedMB} MB`, 'ok');
    logLine(`RAM CLEAN COMPLETE: ${res.output} (~${res.freedMB} MB freed)`, 'ok');
    refreshTelemetry();
  }

  async function applyGamingPack() {
    const ids = ['GOJO-0001', 'GOJO-0002', 'GOJO-0003', 'GOJO-0004', 'GOJO-0006', 'GOJO-0007', 'GOJO-0008'];
    let done = 0;
    for (const id of ids) {
      const tw = tweaks.find((t) => t.id === id);
      if (tw) {
        await applyTweak(tw, false, true);
        done++;
      }
    }
    toast(`Max FPS Gaming Pack Activated (${done} core tweaks)!`, 'ok');
    updateAppliedMeters();
    if (currentView === 'tweaks') renderTweaks();
  }

  // ==================== 2000 TWEAKS FILTER & PAGINATION ====================
  function applyFilters() {
    const q = $('tweakSearch').value.trim().toLowerCase();
    const cat = $('filterCat').value || 'ALL';
    const imp = $('filterImpact').value || 'ALL';
    const risk = $('filterRisk').value || 'ALL';
    const st = $('filterStatus').value || 'ALL';
    currentCat = cat;

    filteredTweaks = tweaks.filter((t) => {
      if (cat !== 'ALL' && t.cat !== cat) return false;
      if (imp !== 'ALL' && t.impact !== imp) return false;
      if (risk !== 'ALL' && t.risk !== risk) return false;
      const isOn = appliedSet.has(t.id);
      if (st === 'APPLIED' && !isOn) return false;
      if (st === 'OFF' && isOn) return false;
      if (q) {
        const hay = `${t.id} ${t.name} ${t.cat} ${t.sub} ${t.desc}`.toLowerCase();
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

    $('resultCountText').textContent = `Showing ${slice.length} of ${total} matching tweaks (Total: ${tweaks.length})`;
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
      card.style.animationDelay = `${Math.min(idx * 10, 180)}ms`;
      card.innerHTML = `
        <div>
          <div class="tw-head">
            <span class="tw-id">${t.id}</span>
            <div class="tw-badges">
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
            <button class="btn-apply ${isOn ? 'active' : ''}" data-id="${t.id}">
              ${isOn ? '✓ APPLIED' : (t.kind === 'button' ? 'RUN' : 'APPLY')}
            </button>
            ${t.kind === 'toggle' ? `<button class="btn-revert" title="Revert to Default">↺</button>` : ''}
          </div>
        </div>
      `;
      const applyBtn = card.querySelector('.btn-apply');
      applyBtn.onclick = async () => {
        await applyTweak(t, false, false);
        card.classList.toggle('applied', appliedSet.has(t.id));
        applyBtn.classList.toggle('active', appliedSet.has(t.id));
        applyBtn.textContent = appliedSet.has(t.id) ? '✓ APPLIED' : (t.kind === 'button' ? 'RUN' : 'APPLY');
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
    if (!silent) {
      if (isRevert) window.soundFX.applyOff();
      else window.soundFX.applyOn();
    }
    const res = api
      ? await api.runTweak({ id: t.id, name: t.name, cmd: command })
      : { ok: true, simulated: true, output: `[PREVIEW] ${isRevert ? 'REVERT' : 'APPLY'} ${t.id}: ${command.slice(0, 110)}` };

    if (res.ok) {
      if (isRevert) appliedSet.delete(t.id);
      else appliedSet.add(t.id);
      saveApplied();
      logLine(`${t.id} ${isRevert ? 'REVERTED' : 'APPLIED'}: ${t.name} → ${res.output}`, 'ok');
      if (!silent) toast(`${isRevert ? 'Reverted' : 'Applied'}: ${t.name}`, 'ok');
    } else {
      logLine(`${t.id} ERROR: ${res.output}`, 'err');
      if (!silent) toast(`Error on ${t.id}`, 'err');
    }
  }

  // Filter events
  let searchTimer;
  $('tweakSearch').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(applyFilters, 110);
  });
  ['filterCat', 'filterImpact', 'filterRisk', 'filterStatus'].forEach((id) => {
    $(id).addEventListener('change', () => { window.soundFX.click(); applyFilters(); });
  });
  $('resetFiltersBtn').addEventListener('click', () => {
    window.soundFX.click();
    $('tweakSearch').value = '';
    $('filterCat').value = 'ALL';
    $('filterImpact').value = 'ALL';
    $('filterRisk').value = 'ALL';
    $('filterStatus').value = 'ALL';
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
    for (const t of safeVisible) {
      await applyTweak(t, false, true);
    }
    toast(`Applied ${safeVisible.length} SAFE tweaks on this page!`, 'ok');
    updateAppliedMeters();
    renderTweaks();
  });

  // Init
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
