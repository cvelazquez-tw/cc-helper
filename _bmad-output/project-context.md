---
project_name: 'cc-help'
user_name: 'Cesarv'
date: '2026-01-23'
sections_completed: ['technology_stack', 'documentation_quality', 'content_evolution', 'visual_content']
existing_patterns_found: 12
workflow_status: 'complete'
rule_count: 45
optimized_for_llm: true
---

# Project Context for AI Agents

_This file contains critical rules and patterns that AI agents must follow when implementing code in this project. Focus on unobvious details that agents might otherwise miss._

---

## Technology Stack & Versions

**Project Type:** Documentation Library (Read-Only Prompt Helper)
- **Format:** Markdown (CommonMark specification)
- **Markdown Flavor:** Pure CommonMark - no GitHub Flavored Markdown extensions
- **Target Integration:** Claude Code CLI via ~/.claude/CLAUDE.md instructions
- **Mount Point:** `docs/cc-help/` in user repositories
- **Deployment Model:** Symlinked or mounted static content (no runtime state)

**Architecture Pattern:**
- **State:** Stateless - distributed read-only knowledge base
- **Boundary Enforcement:** File system read-only permissions
- **Integration:** Consumed via CLAUDE.md instructions, never modified

**Document Structure:**
- `skills/` - Claude Companion behavioral skills (prompt-compiler, file-review-first, pre-review-me)
- `prompt-patterns/` - Structured execution templates (bug-fix, feature-change, refactor, test-coverage)
- `examples/` - Real-world usage demonstrations
- `testing/` - Testing principles and guidelines

**Critical Constraints:**
- ⚠️ **READ-ONLY:** This is reference material, NEVER modify these files
- ⚠️ **NOT APPLICATION CODE:** Pure documentation, no executable code
- ⚠️ **SOURCE OF TRUTH:** Content changes require explicit File Review First approval
- ⚠️ **COPY, DON'T MODIFY:** Reference and adapt patterns to your project, never edit source

**For AI Agents:**
- ✅ READ and REFERENCE these patterns in implementations
- ✅ COPY examples and adapt them to user projects
- ❌ NEVER modify files under docs/cc-help/
- ❌ Don't try to "improve" these docs during feature work
- ❌ Flag documentation issues separately, don't fix inline

---

## Critical Implementation Rules

### Documentation Quality & Style Rules

**Markdown Structure:**
- Use H1 (`#`) only for file title (one per file)
- Use H2 (`##`) for major sections
- Use bullet points (`-`) for lists, not asterisks (`*`)
- Keep line length reasonable (no hard limit, but favor readability)

**File Organization:**
- **Skills** (`skills/*.md`): Describe Claude behaviors and workflows
  - Must include: Purpose, Behavior, Rules sections
  - Format: Declarative statements about what Claude does
- **Prompt Patterns** (`prompt-patterns/*.md`): Execution templates
  - Must include: "Use when" section + structured template sections
  - Format: H2 sections defining required components (Context, Goal, Scope, Tasks, Tests, etc.)
- **Examples** (`examples/*.md`): Real-world usage demonstrations
  - Show natural language request → execution prompt transformation
  - Include reasoning blocks explaining why the pattern was selected
- **Testing** (`testing/*.md`): Testing principles and guidelines
  - Focus on general rules, not specific implementations

**Naming Conventions:**
- Files: `kebab-case.md` (e.g., `file-review-first.md`, `bug-fix.md`)
- Folders: `kebab-case/` (e.g., `prompt-patterns/`, `examples/`)
- Headers: Title Case for H1, Sentence case for H2+

**Content Clarity:**
- Write for AI agents as the primary audience
- Be explicit about what agents MUST do vs what they MAY do
- Use warning emojis (⚠️) for critical constraints
- Use checkmarks (✅/❌) for DO/DON'T lists
- Keep language clear and actionable, not theoretical

**Consistency Requirements:**
- All skills must follow the same structural template
- All prompt patterns must follow the same structural template
- Examples must demonstrate the pattern → execution flow
- No orphaned files - every file must fit into the hierarchy

### Content Evolution & Improvement Rules

**Project Philosophy:**
- ⚠️ **IMPORTANT:** cc-help is an ACTIVE, EVOLVING helper tool, not frozen documentation
- This project is meant to be improved, modified, and extended over time
- It's a collaborative toolkit for better Claude Code usage
- Contributions and improvements are ENCOURAGED, not restricted

**When Working on cc-help:**
- ✅ Improve existing skills, patterns, and examples
- ✅ Add new skills and patterns as Claude Code evolves
- ✅ Create visual demonstrations and interactive examples
- ✅ Enhance documentation clarity and usefulness
- ✅ Refactor structure for better organization
- ✅ Add multimedia content (diagrams, flowcharts, demos)

**Target Audience:**
- **Primary:** Claude Code users (developers, PMs, designers, etc.)
- **Secondary:** People learning about AI-assisted development
- **Tertiary:** Demo audiences and stakeholders

**Content Types:**
- **Skills** - How Claude behaves in specific workflows
- **Prompt Patterns** - Templates for structured execution
- **Examples** - Real usage demonstrations
- **Visual Guides** - Diagrams, flowcharts, wireframes showing workflows
- **Demos** - Interactive or visual demonstrations of concepts
- **Testing Principles** - Quality guidelines

**Improvement Guidelines:**
- Make content more accessible and easier to understand
- Add visual elements where they enhance comprehension
- Create demo-ready materials for showcasing capabilities
- Keep content practical and actionable
- Balance comprehensiveness with clarity
- Test improvements with real Claude Code usage

**Quality Standards:**
- Clear and concise writing
- Consistent formatting across similar content types
- Examples should be realistic and relatable
- Visual elements should clarify, not clutter
- Content should work for both technical and non-technical audiences

### Visual Content & Demo Standards

**Visual Content Goals:**
- Make abstract workflows concrete and easy to understand
- Show the "before → after" transformation
- Demonstrate value to potential users
- Support presentations and demos

**Supported Visual Formats:**
- **Excalidraw diagrams** - Flowcharts, process flows, architecture diagrams
- **Markdown diagrams** - Mermaid for simple flows
- **Screenshots** - Annotated examples of Claude Code in action
- **GIFs/Videos** - Workflow demonstrations (if applicable)

**When Creating Flowcharts/Diagrams:**
- Show USER journey, not just system architecture
- Label steps clearly with action verbs
- Use consistent visual language (shapes, colors, connectors)
- Include decision points where Claude makes choices
- Highlight key benefits or "aha!" moments

**Demo Content Requirements:**
- Demonstrate end-to-end workflows (natural language → result)
- Show File Review First in action
- Illustrate Prompt Compiler transformations
- Compare before/after (without vs with cc-help)
- Keep demos realistic - use actual project scenarios

**Visual Organization:**
- Store diagrams in `docs/diagrams/` or alongside related content
- Use descriptive filenames: `prompt-compiler-flow.excalidraw`
- Include both source files (.excalidraw) and exports (.svg, .png)
- Document what each visual demonstrates

**Accessibility:**
- All visuals should have text descriptions
- Diagrams should work in both light and dark modes (where possible)
- Keep visual complexity manageable
- Ensure text in diagrams is readable

---

## Usage Guidelines

**For AI Agents:**
- Read this file when working on cc-help improvements
- Follow documentation standards exactly as documented
- Prioritize clarity and accessibility for diverse audiences
- Create visual content when it enhances understanding
- Test all examples and patterns with real Claude Code usage

**For Humans:**
- Keep this file updated as the project evolves
- Add new patterns and standards as they emerge
- Review periodically to ensure accuracy and relevance
- Remove outdated rules that no longer apply
- Balance comprehensiveness with maintainability

**When to Update:**
- New content types are added to the project
- Documentation structure changes significantly
- Visual standards or formats are introduced
- Target audience needs shift or expand
- Quality standards need refinement

---

## Summary

This project context provides AI agents with critical information about cc-help:
- A living, evolving documentation library for Claude Code
- Structured content (skills, patterns, examples, visuals)
- Clear quality standards and improvement guidelines
- Focus on accessibility for diverse audiences (technical and non-technical)
- Emphasis on visual demonstrations for better comprehension

**Last Updated:** 2026-01-23
