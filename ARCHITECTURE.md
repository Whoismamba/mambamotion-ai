# MambaMotion AI — Technical architecture

## Product goals
A free-to-start, browser-first editor for creators making short-form music edits. Initial scope: user-provided audio/video, beat analysis, visual presets, aspect-ratio previews and local export. Cloud projects and optional paid features follow after the editing loop is validated.

## System diagram

```text
Browser (Next.js / React)
  ├─ Media import: local audio + video files
  ├─ Web Audio API: decode, waveform/energy analysis, beat markers
  ├─ Canvas preview: crop, overlays, beat-reactive effects
  ├─ MediaRecorder / FFmpeg: local export
  └─ Authenticated API (later)
       ├─ Supabase Auth: accounts and sessions
       ├─ Supabase Postgres: users, projects, assets, render jobs
       ├─ Cloudflare R2: source assets and rendered exports
       └─ Render worker: FFmpeg jobs for reliable MP4/H.264/AAC output
```

## Core data model (planned)

- `profiles`: `id` (auth user UUID), `display_name`, `plan`, `created_at`
- `projects`: `id`, `user_id`, `name`, `aspect_ratio`, `preset`, `status`, `created_at`, `updated_at`
- `assets`: `id`, `project_id`, `user_id`, `kind` (`audio|video|export`), `object_key`, `mime_type`, `size_bytes`, `duration_seconds`
- `render_jobs`: `id`, `project_id`, `user_id`, `status`, `output_key`, `error_message`, `created_at`, `completed_at`

Use row-level security so users can only access their own rows. Keep R2 credentials and Supabase service-role credentials server-side.

## Render pipeline

1. Validate media types, file size and duration.
2. Decode audio and estimate beat times in the browser.
3. Create an edit decision list: clip order, in/out points, beat markers, transitions, overlays and output aspect ratio.
4. Preview edits in Canvas/HTMLVideoElement.
5. Export locally when possible. For broad browser compatibility, send an authorized render job to a worker.
6. Worker uses FFmpeg to normalize video, crop/pad to target aspect ratio, apply transitions/overlays, mix audio and encode MP4 (H.264 + AAC).
7. Store output in R2 and issue a short-lived signed download URL.

## External sources and copyright
Do not scrape or bypass platform download restrictions. Support direct uploads, licensed stock libraries, creator-owned media, and official platform APIs/embeds where the platform permits the intended use. Users must confirm they have rights to uploaded music and footage. Keep source attribution/licensing metadata where required.

## Free / premium approach
- Free: local editing and export; modest optional cloud allowance with quotas.
- Premium later: larger cloud storage, longer projects, faster queued renders, premium templates and batch exports.
- Do not promise unlimited free cloud rendering. Set upload size, duration, concurrency and storage quotas to protect operating costs.

## Recommended milestones
1. MVP editor (current starter): upload, preview, beat markers, presets, local prototype export.
2. Real timeline: multiple clips arranged to beats, trim controls, transitions, waveform and captions.
3. MP4 export: FFmpeg/WASM for supported devices; server worker fallback for large projects.
4. Accounts and cloud: Supabase Auth + Postgres + R2 signed uploads/downloads.
5. Source integrations: only approved APIs, embeds and licensed media providers.
6. Billing and social publishing: optional subscription and official publishing APIs where eligible.
