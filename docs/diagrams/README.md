# cc-help Visual Diagrams

This directory contains visual diagrams that demonstrate how cc-help works, both as static documentation and as an interactive tool.

## Diagrams Overview

### 1. [User Journey Flow](01-user-journey-flow.md)
**Purpose:** Shows the complete end-to-end user experience

**What it demonstrates:**
- How users interact with cc-help interactive tool
- Pattern detection and suggestion process
- Guided input with real-time preview
- Validation and export options
- Success indicators at each step

**Best for:**
- Onboarding new users
- Demos to stakeholders
- Understanding the UX flow
- Training materials

---

### 2. [Architecture Diagram](02-architecture-diagram.md)
**Purpose:** Technical system architecture and components

**What it demonstrates:**
- System components and their relationships
- Data flow between layers
- Integration points (web app, CLI, Claude Code)
- Local-first architecture principle
- Pattern library and validation system

**Best for:**
- Technical discussions
- Architecture reviews
- Implementation planning
- Developer onboarding

---

### 3. [Prompt Compiler Flow](03-prompt-compiler-flow.md)
**Purpose:** Detailed transformation process from natural language to structured prompt

**What it demonstrates:**
- Step-by-step compilation process
- How pattern matching works
- Guided input for each section
- Real-time validation
- Before/After comparison showing value

**Best for:**
- Understanding the core value proposition
- Sales/demo presentations
- User education
- Showing time/quality improvements

---

## Using These Diagrams

### For Demos
1. Start with **User Journey** to show the experience
2. Use **Prompt Compiler** to demonstrate value (before/after)
3. Show **Architecture** if technical audience asks

### For Documentation
- Link from main README
- Include in onboarding guides
- Reference in training materials
- Use in technical specifications

### For Development
- **Architecture** diagram guides implementation
- **User Journey** defines UX requirements
- **Prompt Compiler** specifies transformation logic

---

## Diagram Format

All diagrams are created using [Mermaid](https://mermaid.js.org/), which means they:
- ✅ Render automatically in GitHub, GitLab, and VS Code
- ✅ Can be edited as text (version control friendly)
- ✅ Are accessible (can be read by screen readers)
- ✅ Export to PNG/SVG if needed

### Viewing Options

**In GitHub/GitLab:**
- Diagrams render automatically in markdown preview

**In VS Code:**
- Install "Markdown Preview Mermaid Support" extension
- Open any diagram.md file and click preview

**Export to Image:**
```bash
# Using mermaid-cli
npx -p @mermaid-js/mermaid-cli mmdc -i diagram.md -o diagram.png
```

---

## Contributing

When adding new diagrams:
1. Use Mermaid syntax for consistency
2. Follow naming convention: `##-descriptive-name.md`
3. Include explanatory text before/after diagram
4. Add entry to this README
5. Consider mobile/accessibility

---

## Roadmap

**Future diagrams to create:**
- UI Wireframes (web app interface)
- Data Flow Diagram (detailed data movement)
- Deployment Architecture (hosting options)
- Integration Diagram (Claude Code API)
- Comparison Chart (vs. static docs)

---

**Questions or suggestions?** Open an issue or contribute directly!
