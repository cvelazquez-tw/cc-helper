# User Journey: Natural Language to Structured Prompt

This diagram shows the complete user journey through cc-help interactive tool, from initial input to exporting a structured prompt.

```mermaid
flowchart TD
    Start([User Opens cc-help Interactive]) --> Role[Select Role/Position]
    Role --> Input[Enter Natural Language Request<br/>"I need to add user authentication"]

    Input --> Pattern{Pattern Detection}
    Pattern -->|Feature Change| FeaturePattern[Show Feature Change Template]
    Pattern -->|Bug Fix| BugPattern[Show Bug Fix Template]
    Pattern -->|Refactor| RefactorPattern[Show Refactor Template]
    Pattern -->|Test Coverage| TestPattern[Show Test Coverage Template]

    FeaturePattern --> Guide[Guided Input Fields]
    BugPattern --> Guide
    RefactorPattern --> Guide
    TestPattern --> Guide

    Guide --> Context[Fill: Context<br/>with keyword suggestions]
    Context --> Goal[Fill: Goal<br/>with examples]
    Goal --> Scope[Fill: Scope<br/>with validation]
    Scope --> Tasks[Fill: Tasks<br/>with checklist]
    Tasks --> Tests[Fill: Tests<br/>with acceptance criteria]
    Tests --> Constraints[Fill: Constraints<br/>optional]

    Constraints --> Preview[Real-Time Preview<br/>shows structured prompt]

    Preview --> Validate{Validation Check}
    Validate -->|Missing Required| Highlight[Highlight Missing Sections]
    Highlight --> Guide
    Validate -->|Complete| Ready[Prompt Ready]

    Ready --> Export{Export Options}
    Export -->|Copy| Clipboard[Copy to Clipboard]
    Export -->|File| File[Generate .md File]
    Export -->|Direct| Claude[Send to Claude Code]

    Clipboard --> Success([Success!])
    File --> Success
    Claude --> Success

    style Start fill:#e1f5fe
    style Success fill:#c8e6c9
    style Ready fill:#fff9c4
    style Validate fill:#ffe0b2
    style Preview fill:#f3e5f5
```

## Key Moments

### 1. Discovery
User opens cc-help interactive (web or CLI)

### 2. Role Adaptation
Interface adapts based on user's role:
- **Developer:** Technical examples, advanced options visible
- **PM:** Business-focused language, simplified interface
- **Non-technical:** Conversational guidance, progressive disclosure

### 3. Pattern Suggestion
AI analyzes natural language input and suggests appropriate pattern

### 4. Guided Input
Step-by-step fields with:
- Keyword suggestions based on role
- Examples matching user's domain
- Real-time validation

### 5. Real-Time Preview
User sees exactly what Claude will receive as they type

### 6. Validation
Smart checks ensure:
- All required sections filled
- Scope is defined
- Tasks are actionable
- Tests are specified

### 7. Export
One-click export to:
- Clipboard (for pasting)
- File (for saving)
- Claude Code (direct integration)

## Success Indicators

- **Time Saved:** 5-10 minutes per prompt
- **Quality:** 100% complete prompts (no missing sections)
- **Confidence:** User sees preview before sending
- **Learning:** Patterns absorbed through repeated use
