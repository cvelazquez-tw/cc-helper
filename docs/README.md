# Claude Companion (cc-help)

This folder is a shared, read-only prompt helper library.

It exists to help Claude convert natural language requests into:
- High-quality execution prompts
- Safe, review-first plans
- Consistent testing expectations

⚠️ IMPORTANT
- This folder MUST be mounted at `docs/cc-help/` in a repository.
- Claude may READ files here.
- Claude MUST NEVER modify files here.
- This folder contains NO application code.
- If this folder is missing, Claude Companion behavior will NOT activate.

This library is shared across teams and repositories.
