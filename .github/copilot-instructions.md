# GitHub Copilot Instructions (FE)

These instructions are mandatory for AI-generated changes in this frontend repository.

- Follow `AGENTS.md` as the canonical project standards.
- Reuse existing shared UI building blocks in `src/components/common` and `src/components/layout`.
- Keep screen layout and interaction patterns consistent across modules, especially CRUD flows.
- Use i18n keys for all user-facing text, and update both `src/i18n/locales/vi.json` and `src/i18n/locales/en.json`.
- Apply mobile-first implementation and preserve responsive behavior on small screens.
- Do not add arbitrary CSS; prefer existing tokens and classes from `src/styles`.
- Handle API flows with `try/catch/finally`, structured logging, and clear error states.
- Keep frontend payload and view models aligned with backend common fields (`id`, `status`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy`).

