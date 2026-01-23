# cc-help Interactive: System Architecture

This diagram shows the technical architecture of cc-help interactive tool.

```mermaid
graph TB
    subgraph "User Interfaces"
        WebApp[Web App<br/>React]
        CLI[CLI with UI<br/>Ink/Blessed]
    end

    subgraph "Core Engine"
        PatternMatcher[Pattern Matcher<br/>Detects prompt type]
        TemplateEngine[Template Engine<br/>Generates structured prompts]
        Validator[Validator<br/>Checks completeness]
        RoleAdapter[Role Adapter<br/>Adjusts UI per user type]
    end

    subgraph "Data Layer"
        StaticDocs[cc-help Static Docs<br/>Source of Truth]
        Patterns[Pattern Library<br/>Bug Fix, Feature, Refactor, Test]
        Keywords[Keyword Database<br/>Role-based suggestions]
        Examples[Example Library<br/>Domain-specific samples]
    end

    subgraph "Export Layer"
        Clipboard[Clipboard Handler]
        FileGen[File Generator<br/>Markdown export]
        ClaudeAPI[Claude Code Integration<br/>Direct send]
    end

    WebApp --> PatternMatcher
    CLI --> PatternMatcher

    PatternMatcher --> TemplateEngine
    TemplateEngine --> Validator
    RoleAdapter --> TemplateEngine

    PatternMatcher -.reads.-> Patterns
    TemplateEngine -.reads.-> StaticDocs
    RoleAdapter -.reads.-> Keywords
    RoleAdapter -.reads.-> Examples

    Validator --> Clipboard
    Validator --> FileGen
    Validator --> ClaudeAPI

    style WebApp fill:#e3f2fd
    style CLI fill:#e3f2fd
    style PatternMatcher fill:#fff3e0
    style TemplateEngine fill:#fff3e0
    style Validator fill:#fff3e0
    style RoleAdapter fill:#fff3e0
    style StaticDocs fill:#c8e6c9
    style Patterns fill:#c8e6c9
    style Keywords fill:#c8e6c9
    style Examples fill:#c8e6c9
```

## Architecture Principles

### 1. Local-First
- **Client-side processing:** All pattern matching and generation happens locally
- **No server dependency:** Core functionality works offline
- **Performance:** Instant feedback, no network latency

### 2. Single Source of Truth
- **cc-help static docs:** Patterns synced with documentation
- **Version control:** When docs update, tool updates
- **Consistency:** Same patterns across static and interactive

### 3. Progressive Enhancement
- **Basic mode:** Works with minimal JavaScript
- **Enhanced mode:** Real-time preview, advanced validation
- **Graceful degradation:** Falls back to simple forms if needed

### 4. Role-Based Adaptation
- **Dynamic UI:** Interface changes based on user role
- **Smart suggestions:** Keywords and examples match user's domain
- **Progressive complexity:** Simple by default, advanced on demand

## Key Components

### Pattern Matcher
- Analyzes natural language input
- Detects intent (fix bug, add feature, refactor, test)
- Suggests appropriate prompt pattern
- Confidence scoring for ambiguous requests

### Template Engine
- Loads pattern template from library
- Populates fields based on user input
- Generates structured prompt in real-time
- Maintains consistency with cc-help docs

### Validator
- Checks required fields are filled
- Validates scope definition
- Ensures tasks are actionable
- Confirms test specifications exist
- Provides helpful error messages

### Role Adapter
- Detects or asks for user role
- Adjusts terminology for audience
- Shows relevant examples
- Adapts validation messages
- Provides appropriate level of guidance

## Integration Points

### Input
- Natural language from user
- Role/position selection
- Optional: Claude Code context

### Processing
- Pattern detection
- Template population
- Real-time validation
- Preview generation

### Output
- Structured prompt (markdown)
- Validation status
- Export options (clipboard, file, API)

## Scalability Considerations

- **Pattern extensibility:** Easy to add new patterns
- **Keyword updates:** Simple CSV/JSON for suggestions
- **Example library:** Crowdsourced from users
- **Multi-language:** Internationalization ready
- **Theme support:** Light/dark modes
