// Pemantau mode pengembangan.
// Menjalankan server.js dan me-restart otomatis saat berkas berubah.
// Memakai polling agar tetap bekerja pada bind mount Docker Desktop (Windows).
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const entry = path.join(__dirname, "server.js");
let child = null;
let mtime = 0;

function start() {
  child = spawn(process.execPath, [entry], { stdio: "inherit" });
}

function stop() {
  if (child && child.exitCode === null) {
    child.kill("SIGTERM");
  }
}

start();
mtime = fs.statSync(entry).mtimeMs;
console.log("Mode pengembangan aktif. Menunggu perubahan server.js...");

setInterval(() => {
  try {
    const now = fs.statSync(entry).mtimeMs;
    if (now !== mtime) {
      mtime = now;
      console.log("Perubahan terdeteksi, menjalankan ulang server...");
      stop();
      setTimeout(start, 500);
    }
  } catch (err) {
    // Abaikan berkas yang sedang ditulis.
  }
}, 1000);
