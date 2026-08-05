# FE AI Engineering Guide

This document defines mandatory coding rules for any AI assistant working in this frontend repository.

## Scope

- Apply to all frontend code under `src`.
- Prioritize consistency over local optimization.

## Mandatory Rules

1. Reuse common assets first:
   - Prefer existing shared components in `src/components/common` and layouts in `src/components/layout`.
   - Avoid duplicating UI patterns already present in auth/home/shared pages.
2. Keep layout and UI behavior consistent across all screens:
   - Same spacing scale, form/card patterns, button variants, and state feedback style.
   - CRUD screens must share a consistent skeleton: list/filter, detail, create/edit, loading/empty/error.
3. Do not add arbitrary CSS:
   - Reuse `src/styles/variables.css`, `src/styles/global.css`, `src/styles/components.css`, `src/styles/pages.css`.
   - Use existing naming convention and design tokens.
4. Enforce i18n for every visible string:
   - No hardcoded user-facing text in JSX.
   - Add translation keys in both `src/i18n/locales/vi.json` and `src/i18n/locales/en.json`.
5. Build mobile-first by default:
   - Must render correctly on small devices first, then scale up.
6. API and error handling standards:
   - Wrap async flows in `try/catch/finally`.
   - Log structured context for failures (feature, action, endpoint, identifier).
   - Always provide loading/empty/error states for pages and important modules.
7. FE-BE contract alignment:
   - Preserve common fields in payload/view model whenever applicable: `id`, `status`, `createdAt`, `updatedAt`, `createdBy`, `updatedBy`.
8. Keep code quality high:
   - Type-safe code, no unnecessary `any`.
   - Add concise comments for non-obvious logic only.
   - Keep formatting consistent with existing project conventions.

## Preferred Delivery Checklist

- Reused existing common components and layout.
- Added i18n keys in both Vietnamese and English locale files.
- Verified responsive behavior on mobile viewport.
- Covered loading, empty, and error UX states.
- Preserved backend contract and common fields.
- Added logging for critical API failures.

