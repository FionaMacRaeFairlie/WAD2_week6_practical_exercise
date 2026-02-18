# WAD2 Week 6 Practical Exercise — Express + Jest (ESM)

This repository contains an Express (ESM) project with Jest + Supertest tests.

- ✅ Uses Node ESM ("type": "module")
- ✅ Runs Jest with ESM (Windows‑friendly) via `--experimental-vm-modules`
- ✅ Includes snapshot testing and ESM module mocking examples
- 📄 **Docs:** see [/docs](./docs) for the student worksheet and tutor marking guide

## Quick start
```bash
npm install
npm test
# optional
npm run coverage
```

### Notes
- All local imports include `.js` extension (required by Node ESM).
- Snapshot files are created on first run under `tests/__snapshots__`.
- To update snapshots: `npx jest -u`.

## What’s included in this branch
- `GET /status` route implemented
- Tests and snapshot for `/status`
- ESM DB mocking example for services
- Coverage thresholds enforced in `jest.config.cjs`

This is the staff reference branch.
