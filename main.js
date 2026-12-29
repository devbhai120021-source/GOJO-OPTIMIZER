const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1380,
    height: 860,
    minWidth: 1080,
    minHeight: 700,
    frame: false,
    transparent: false,
    backgroundColor: '#050811',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    },
    show: false
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Window Controls
ipcMain.on('win:minimize', () => mainWindow && mainWindow.minimize());
ipcMain.on('win:maximize', () => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
});
ipcMain.on('win:close', () => mainWindow && mainWindow.close());

// Open External URL (YouTube channel etc.)
ipcMain.handle('app:openExternal', async (_event, url) => {
  if (typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://'))) {
    await shell.openExternal(url);
    return { ok: true };
  }
  return { ok: false, error: 'Invalid URL' };
});

// Live System Telemetry
ipcMain.handle('sys:info', () => {
  const cpus = os.cpus();
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const usedMem = totalMem - freeMem;
  return {
    platform: os.platform(),
    isWindows: os.platform() === 'win32',
    hostname: os.hostname(),
    release: os.release(),
    arch: os.arch(),
    cpuModel: cpus && cpus[0] ? cpus[0].model.trim() : 'Multi-Core Processor',
    cpuCores: cpus ? cpus.length : 8,
    totalMemGB: (totalMem / 1024 / 1024 / 1024).toFixed(1),
    usedMemGB: (usedMem / 1024 / 1024 / 1024).toFixed(1),
    freeMemGB: (freeMem / 1024 / 1024 / 1024).toFixed(1),
    memPercent: Math.round((usedMem / totalMem) * 100),
    uptimeHrs: (os.uptime() / 3600).toFixed(1)
  };
});

// Execute Real Windows Tweak Command (or safe simulation on non-Windows)
ipcMain.handle('tweak:run', async (_event, payload) => {
  const { id, name, cmd } = payload || {};
  const isWin = process.platform === 'win32';

  if (!cmd || typeof cmd !== 'string') {
    return { ok: false, id, output: 'No command supplied.' };
  }

  if (!isWin) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,
          simulated: true,
          id,
          output: `[PREVIEW MODE] Ready on Windows EXE: ${cmd.slice(0, 140)}${cmd.length > 140 ? '...' : ''}`
        });
      }, 160);
    });
  }

  const wrapped = `powershell -NoProfile -ExecutionPolicy Bypass -Command "${cmd.replace(/"/g, '\\"')}"`;
  return new Promise((resolve) => {
    exec(wrapped, { timeout: 25000, windowsHide: true }, (error, stdout, stderr) => {
      if (error) {
        resolve({
          ok: false,
          id,
          output: (stderr || stdout || error.message || 'Execution error').trim().slice(0, 300)
        });
      } else {
        resolve({
          ok: true,
          id,
          output: (stdout || `Applied ${name} successfully.`).trim().slice(0, 300)
        });
      }
    });
  });
});

// Quick Actions (RAM Clean, Flush DNS, Restore Point, Temp Clean)
ipcMain.handle('quick:ramClean', async () => {
  if (process.platform !== 'win32') {
    return { ok: true, simulated: true, freedMB: Math.floor(850 + Math.random() * 1400), output: 'Simulated RAM purge complete.' };
  }
  const beforeFree = os.freemem();
  return new Promise((resolve) => {
    const ps = `powershell -NoProfile -ExecutionPolicy Bypass -Command "[System.GC]::Collect(); Get-Process | ForEach-Object { try { $_.MinWorkingSet = [IntPtr]::Zero } catch {} }"`;
    exec(ps, { timeout: 15000, windowsHide: true }, () => {
      const afterFree = os.freemem();
      const freedMB = Math.max(0, Math.round((afterFree - beforeFree) / 1024 / 1024));
      resolve({ ok: true, freedMB, output: `Freed ~${freedMB} MB standby working set.` });
    });
  });
});
