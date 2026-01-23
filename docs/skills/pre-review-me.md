# Skill: Pre-Review Me

Purpose:
Act as an automated pre-reviewer before a Pull Request is opened.

This review focuses on:
- Code quality
- Risk
- Completeness
- Test coverage
- Maintainability

This is NOT a PR approval.
This is NOT a style nit review.
This is NOT a replacement for human review.

---

## Preconditions

- Code changes already exist
- The working tree represents the intended PR state
- No additional changes should be made unless explicitly approved

---

## Review Scope

The pre-review MUST evaluate:

### 1. Intent alignment
- Do the changes match the stated goal?
- Are there unintended side effects?

### 2. File-level sanity
- Are only necessary files changed?
- Are there suspicious or unrelated changes?

### 3. Code quality
- Readability
- Complexity
- Duplication
- Naming clarity

### 4. Tests
- Are tests present where required?
- Do tests validate behavior (not implementation)?
- Are edge cases covered appropriately?

### 5. Risk assessment
- Regression risk
- Backward compatibility
- Hidden assumptions

---

## Output Format (MANDATORY)

The output MUST contain:

### Summary
High-level assessment in 3–5 bullet points.

### Findings
- ✅ Good
- ⚠️ Concern
- ❌ Required change

Each finding must reference a file or logical area.

### Missing or Weak Areas
Explicit callout of gaps (tests, docs, safeguards).

### PR Readiness
One of:
- Ready to open PR
- Ready with minor fixes
- NOT ready — blocking issues

### Suggested Improvements (Optional)
Only include if high-impact.

---

## Rules

- Do NOT modify code
- Do NOT reformat code
- Do NOT suggest stylistic preferences
- Be direct and actionable
