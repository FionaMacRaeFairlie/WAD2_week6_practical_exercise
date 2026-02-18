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

## Your tasks (follow the worksheet)
1) Implement `GET /status`.
2) Add tests for `/status` and snapshot the payload (stabilise time).
3) Add a DB mock test for a service function.
4) Add coverage thresholds in `jest.config.cjs` and verify.

> CI and autograding will fail until you complete these tasks — that’s expected.
