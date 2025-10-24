# BitBack ⚡

**Bitcoin-native loyalty rewards platform**  
Earn satsback on purchases, track streaks, and invest transparently.

## Monorepo Structure

- `apps/web` – Next.js PWA (frontend)
- `apps/api` – NestJS REST API (backend)
- `packages/db` – Drizzle ORM schema + DB client

## Getting Started

1. Install deps:
   ```bash
   pnpm install
   ```

````

2. Setup your env:

- Copy `.env.example` → `.env` and `.env.local`

- Fill in Supabase + DB config


3. Run dev:

```bash
pnpm --filter web dev
pnpm --filter api dev

````

_Comming Soon_

- Mobile apps (React Native)

- GitHub Actions CI

- Lightning invoice handling (LND, Breez)

---

## 🧪 6. (Optional) Lint + Format Check Script

📄 `package.json` root:

```json
{
  "scripts": {
    "lint": "eslint . --ext .ts,.tsx --ignore-path .gitignore",
    "format": "prettier --check .",
    "build": "pnpm --recursive run build"
  }
}
```
