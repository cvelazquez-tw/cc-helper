# Prompt Compiler: Transformation Flow

This diagram shows how cc-help transforms natural language into structured prompts using the Prompt Compiler skill.

```mermaid
sequenceDiagram
    participant User
    participant UI as cc-help Interactive UI
    participant PC as Prompt Compiler
    participant PL as Pattern Library
    participant Validator
    participant Claude as Claude Code

    User->>UI: Enters natural language<br/>"Add user login with email"
    UI->>PC: Analyze intent

    PC->>PL: Query pattern library
    PL-->>PC: Returns matching patterns

    PC->>UI: Suggests "Feature Change"<br/>Confidence: 95%
    UI->>User: Show suggested pattern<br/>with template

    User->>UI: Confirms pattern<br/>Fills guided fields

    loop Real-Time Preview
        UI->>PC: Update with field values
        PC-->>UI: Generate prompt preview
        UI->>Validator: Check completeness
        Validator-->>UI: Validation status
        UI->>User: Show preview + validation
    end

    User->>UI: Clicks "Export"
    UI->>Validator: Final validation

    alt All Required Fields Complete
        Validator-->>UI: ✅ Valid
        UI->>User: Show export options
        User->>UI: Select export method

        alt Copy to Clipboard
            UI->>User: Copies structured prompt
        else Generate File
            UI->>User: Saves prompt.md file
        else Send to Claude
            UI->>Claude: Sends structured prompt
            Claude-->>User: Begins execution
        end
    else Missing Required Fields
        Validator-->>UI: ❌ Invalid (missing sections)
        UI->>User: Highlights missing fields
        Note over User,UI: User completes missing fields
    end

    style User fill:#e3f2fd
    style UI fill:#fff3e0
    style PC fill:#f3e5f5
    style PL fill:#c8e6c9
    style Validator fill:#ffe0b2
    style Claude fill:#e1bee7
```

## Transformation Steps

### Step 1: Intent Analysis
**Input:** Natural language request
**Process:**
- Tokenize and analyze keywords
- Detect action verbs (add, fix, refactor, test)
- Identify domain (authentication, API, UI, database)
- Match against pattern signatures

**Output:** Suggested pattern with confidence score

**Example:**
- Input: "Add user login with email"
- Analysis: verb="add", domain="authentication"
- Match: Feature Change pattern (95% confidence)

### Step 2: Pattern Selection
**Process:**
- Present suggested pattern to user
- Show template structure
- Explain required sections
- Allow manual pattern override

**Output:** Selected pattern template

### Step 3: Guided Input
**For each required section:**

**Context Section:**
- Prompt: "Why is this change needed?"
- Suggestions: "User requirement", "Business need", "Technical debt"
- Validation: Min 10 characters

**Goal Section:**
- Prompt: "What does success look like?"
- Suggestions: "Users can...", "System will...", "Code will..."
- Validation: Actionable outcome defined

**Scope Section:**
- Prompt: "What's included and excluded?"
- Suggestions: "In scope:", "Out of scope:"
- Validation: Both in and out defined

**Tasks Section:**
- Prompt: "What specific tasks are needed?"
- Suggestions: Task templates based on pattern
- Validation: At least 2 tasks, actionable verbs

**Tests Section:**
- Prompt: "How will you verify success?"
- Suggestions: Test types (unit, integration, e2e)
- Validation: At least 1 test specified

**Constraints Section (Optional):**
- Prompt: "Any restrictions or requirements?"
- Suggestions: "Backward compatible", "No breaking changes"
- Validation: None (optional)

### Step 4: Real-Time Compilation
**Process:**
- As user fills each field, generate preview
- Apply pattern template structure
- Format as markdown
- Show exactly what Claude will receive

**Output:** Live structured prompt preview

### Step 5: Validation
**Checks:**
- ✅ All required sections filled
- ✅ Context explains the "why"
- ✅ Goal defines success
- ✅ Scope has in/out boundaries
- ✅ Tasks are actionable
- ✅ Tests are specified
- ⚠️ No vague language ("improve", "optimize" without specifics)
- ⚠️ No missing dependencies

**Output:** Validation status with specific feedback

### Step 6: Export
**Options:**

**Clipboard:**
```markdown
## Context
[User-provided context]

## Goal
[User-provided goal]

## Scope
**In scope:**
- [Items]

**Out of scope:**
- [Items]

## Tasks
- [ ] Task 1
- [ ] Task 2

## Tests
- [ ] Test 1
```

**File:**
- Generates `prompt-[timestamp].md`
- Includes all sections
- Ready for version control

**Direct to Claude:**
- Sends via Claude Code API
- Includes metadata
- Tracks prompt history

## Before vs. After

### Before (Without cc-help Interactive)

**User writes:**
```
Add user login with email please
```

**Claude receives:**
```
Add user login with email please
```

**Result:**
- Claude asks: "What kind of login? Social? OAuth? Password?"
- Claude asks: "Which pages need login?"
- Claude asks: "What about password reset?"
- Back-and-forth takes 10+ minutes

### After (With cc-help Interactive)

**User inputs:**
- Role: "Senior Developer"
- Request: "Add user login with email"
- Pattern suggested: "Feature Change"

**User guided through:**
- Context: "Users need to create accounts"
- Goal: "Users can register and login with email/password"
- Scope IN: Registration form, login form, password validation
- Scope OUT: Social login, 2FA (future phase)
- Tasks: Create user model, build registration endpoint, add login UI
- Tests: Unit tests for validation, integration test for auth flow

**Claude receives:**
```markdown
## Context
Users need the ability to create accounts and login to access personalized features.

## Goal
Users can register with email/password and securely login to their accounts.

## Scope
**In scope:**
- User registration form with email/password
- Login form with session management
- Password validation (min 8 chars, complexity)
- Basic error handling

**Out of scope:**
- Social login (OAuth) - future phase
- Two-factor authentication - future phase
- Password reset flow - separate story

## Tasks
- [ ] Create User model with email and hashed password fields
- [ ] Build POST /api/auth/register endpoint with validation
- [ ] Build POST /api/auth/login endpoint with JWT
- [ ] Create registration UI component
- [ ] Create login UI component
- [ ] Add session management to frontend

## Tests
- [ ] Unit tests for password validation logic
- [ ] Integration test for registration flow
- [ ] Integration test for login flow
- [ ] E2E test for complete user journey

## Constraints
- Must use bcrypt for password hashing
- JWT tokens expire after 24 hours
- Follow existing API patterns in /api/auth/*
```

**Result:**
- Claude has complete context
- No clarifying questions needed
- Implementation begins immediately
- Consistent with project patterns
