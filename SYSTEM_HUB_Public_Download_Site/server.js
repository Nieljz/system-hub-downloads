const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const DOWNLOAD_DIR = path.join(__dirname, "downloads");

app.use(express.static(path.join(__dirname, "public")));

app.get("/download/minigames-zyuri", (req, res) => {
  const filePath = path.join(DOWNLOAD_DIR, "MiniGames - Zyuri.rbxm");
  if (!fs.existsSync(filePath)) {
    return res.status(404).send("Download file not found.");
  }
  res.download(filePath, "MiniGames - Zyuri.rbxm");
});

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SYSTEM HUB downloads running on port ${PORT}`);
});
