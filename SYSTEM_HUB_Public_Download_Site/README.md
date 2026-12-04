# SYSTEM HUB public download site

This project serves the uploaded `MiniGames - Zyuri.rbxm` file from a public website.

## Deploy to Render

1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to https://render.com/ and choose **New + → Blueprint** (or create a Web Service).
3. Connect the GitHub repository. Render will read `render.yaml`.
4. Wait for deployment. Render will give you a public URL similar to `https://system-hub-downloads.onrender.com`.
5. Open that URL to view the download page. The download route is `/download/minigames-zyuri`.

## Run locally

Install Node.js, open a terminal in this folder, then run:

```bash
npm install
npm start
```

Open http://localhost:3000.

## Important

- The public URL does not exist until you deploy this project to a hosting account.
- This starter site makes the file publicly downloadable to anyone with the link. It does **not** verify Roblox Game Pass ownership yet.
- Do not treat a username or UserId typed into a webpage as proof of purchase. To restrict downloads to buyers, add a secure Roblox account authentication and server-side Game Pass ownership verification flow before making the download route public.
- The RBXM file is included in `downloads/`.
