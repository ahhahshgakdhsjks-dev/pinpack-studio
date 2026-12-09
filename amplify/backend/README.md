# Amplify backend — placeholder

Do NOT hand-write production backend config here.

When Hana's AWS account is ready, the Amplify skill generates this backend:

```bash
aws amplifygen3 create --name pinpack-studio
aws amplifygen3 local backend add   # Auth + PostgreSQL + Data API
aws amplifygen3 local run
aws amplifygen3 deploy              # preview first
```

Planned resources (free tier only):
- Auth (Better Auth, via new Amplify) — sign-in to save packs
- PostgreSQL (managed, Amplify) — one table `packs`
  (id, owner, keyword, niche, tone, board_name, board_description,
  pins JSONB, created_at)
- Data API (auto-generated) — the frontend reads/writes packs through it
- Hosting — static Vite build

No Lambda, no Bedrock, no S3 uploads in v1.
