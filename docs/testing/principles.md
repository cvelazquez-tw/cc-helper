# Testing Principles

General rules:
- Tests must validate behavior, not implementation
- Avoid duplication
- Keep runtime minimal
- Prefer deterministic assertions

Coverage expectations:
- User-facing changes require tests
- Business rules must be asserted explicitly
- Edge cases should be intentional, not exhaustive

Playwright-specific:
- Prefer role-based selectors
- Avoid brittle text matching
- Assert meaningful state changes
