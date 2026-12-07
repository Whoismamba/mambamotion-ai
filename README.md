# MambaMotion AI — MVP starter

A mobile-friendly Next.js starter for beat-synchronized social video edits.

## What's included
- Music upload (local browser file)
- Multiple video clip uploads
- Four visual presets and 9:16 / 16:9 / 1:1 preview formats
- Browser-side audio analysis that finds approximate beat markers
- Preview playback and a prototype browser export to WebM
- No account or cloud upload required in this first prototype

## Important current limitations
- The export is WebM, not MP4. MP4 transcoding is a planned next step using FFmpeg/WASM or a server-side FFmpeg worker.
- The first preview uses the selected clip; automatic beat-driven multi-clip cutting, full timeline editing, and polished transitions are not implemented yet.
- External-platform URLs are intentionally not downloaded. Add supported official APIs/embeds or user-authorized source integrations after reviewing each platform's terms and copyright permissions.
- Cloud storage, accounts, project persistence, billing, and direct social publishing are not connected yet.

## Run locally
1. Install Node.js 20 or later.
2. Extract this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Architecture and next milestones
See `ARCHITECTURE.md`.

## Deployment
Push the project to a Git repository and deploy on Vercel or Cloudflare's supported Next.js hosting. Configure environment variables only after connecting Supabase and R2. Never expose service-role keys or R2 secret keys in browser code.
