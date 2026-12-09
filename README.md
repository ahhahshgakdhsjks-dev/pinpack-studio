# PinPack Studio

Turn one Pinterest keyword into a complete, ready-to-publish 5-pin pack
in 2 minutes.

> **Portfolio project — not submitted to any hackathon.** PinPack Studio was
> originally built for the AWS Amplify Your Ideas hackathon (Workplace
> efficiency, `#workplace-efficiency`), but Indonesia is on that hackathon's
> official Rules exclusion list, so it was never deployed to Amplify or
> submitted. It runs fully client-side: no account, no backend, no paid
> services. Packs are saved in the browser (localStorage).

## What it does

- Paste a keyword (e.g. `kitchen ideas`), pick a niche, tone, and pack size (3 or 5 pins)
- Generates matched pins from a curated bank of **60 hook patterns**
  (12 per niche × 5 niches: Home, Kitchen, Toddler, Fashion, Beauty)
  plus 20 description variants and niche hashtag sets
- Titles/descriptions follow the real creator workflow: **no commas,
  no word "Amazon"**, US English, `#ad #affiliate` on affiliate pins
- Edit any title or description inline; regenerate a single pin or
  shuffle the whole pack (deterministic: same keyword + roll = same pack)
- Board name + board description, per-pin image checklist (736px, PNG,
  ≤100 KB, no Amazon badge visible) with tick-off boxes
- Export: copy all, copy one pin, download Excel-ready CSV, print checklist
- Save packs locally (localStorage, up to 20). A cloud save via Amplify Auth +
  PostgreSQL / Data API was planned as a later step and was not built.

## Run locally

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # must pass before any deploy
npm run preview # check the production build locally
```

## Project layout

```
pinpack-studio/
├── src/
│   ├── App.tsx              # layout, form, saved packs, export actions
│   ├── index.css            # responsive styling (mobile + print)
│   ├── components/
│   │   └── PinCard.tsx      # editable pin card + checklist + per-pin actions
│   └── lib/
│       ├── types.ts         # Pin, Pack, Niche, Tone
│       ├── generator.ts     # 60-pattern hook bank, deterministic shuffle,
│       │                    # no-comma / no-Amazon rules, single-pin regen
│       └── export.ts        # CSV builder, copy-to-clipboard, download
├── amplify.jsonc            # Amplify Gen 3 app config (placeholder — real
│                            # values are written by `aws amplifygen3 create`)
└── amplify/backend/README.md  # what `amplifygen3 local backend add` creates
```

## Deploy to AWS Amplify (do NOT run production without Hana's yes)

Prerequisites: AWS account (Hana's), AWS CLI v2 latest, Node 22.12+,
and the Amplify skill installed from the AWS Agent Toolkit:

```bash
aws agent-toolkit add-skill --skill-name aws-amplify
# source: https://github.com/aws/agent-toolkit-for-aws
aws login
aws sts get-caller-identity
```

```bash
aws amplifygen3 create --name pinpack-studio
aws amplifygen3 local backend add   # Auth + PostgreSQL + Data API
aws amplifygen3 local run
aws amplifygen3 deploy              # preview URL first
# only after Hana approves:
aws amplifygen3 deploy --env production
```

## Cost

$0/month target — Amplify free tier (Basic plan). No paid LLM, no paid
storage, no always-on functions. The app is a static frontend; the only
backend is Amplify Auth + a small Postgres table for saved packs. Images
stay on the creator's own device — the app tracks the checklist and the
filenames, never the files.

## Submission assets (in the parent folder)

- `../ARTICLE.md` — 500+ word article draft (884 words, English) for Hana to approve
- `../VIDEO-SCRIPT.md` — demo video script, ~2:30, for Hana to approve
- `../SUBMISSION-CHECKLIST.md` — everything Hana must still do herself

## Status

v0.2 — generator expanded to 60 hooks, UI polished (mobile + print),
article + video script drafted. Build passes locally.
Not deployed. Not submitted. Hana submits from her own Builder Center
account before 15 Jan 2027, 11:59 PM PT (16 Jan 2027, 14:59 WIB).
