# How to Use Claude Companion

## When to use

Use Claude Companion when:
- You are starting a new task
- Requirements are unclear or high-level
- You want a file review before changes
- You want Cursor-style behavior

## Basic invocation

Use this exact phrasing:

"Using docs/cc-help,
compile the following natural language request into an execution prompt
using File Review First:"

Then provide your request.

## What Claude will do

1. Parse intent
2. Select the best prompt pattern
3. Generate a structured execution prompt
4. Perform a file-level review
5. WAIT for approval

## Approval

To proceed with changes, respond with:
- "Approve file review"

Or provide feedback to adjust scope.

## Important rules

- No code is changed before approval
- File review always comes first
- Tests are expected unless explicitly excluded

### Pre Review usage example
```
Using docs/cc-help,
run the Pre-Review Me skill
on the current code changes.

Goal of the PR:
<short description>
```

### Natural language to promt converter example
```
Using docs/cc-help convert the following natural language request into a structured execution prompt only
```
