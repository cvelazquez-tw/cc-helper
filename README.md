# Claude Companion (cc-help)

A living documentation library and interactive tool for better Claude Code usage.

---

## What is cc-help?

cc-help evolves from static documentation into an **interactive visual tool** that transforms how teams communicate with Claude Code. By providing an intuitive interface that guides users through structured prompt creation, we eliminate over-explanation, reduce assumptions, and make AI-assisted development accessible to everyone—not just technical users.

---

## Key Features

### 📚 Static Documentation (Current)
- **Skills** - Claude Companion behavioral workflows
- **Prompt Patterns** - Structured execution templates
- **Examples** - Real-world usage demonstrations
- **Testing Principles** - Quality guidelines

### 🎯 Interactive Tool (Coming Soon)
- **Visual Pattern Selection** - Choose prompt types intuitively
- **Guided Input** - Step-by-step fields with suggestions
- **Real-Time Preview** - See exactly what Claude will receive
- **Smart Validation** - Ensure completeness before sending
- **Role-Based Adaptation** - Interface adjusts for technical/non-technical users
- **Multi-Format** - Web app + CLI with UI

---

## Visual Guides

Explore how cc-help works through interactive diagrams:

### 🗺️ [User Journey Flow](docs/diagrams/01-user-journey-flow.md)
See the complete user experience from natural language to structured prompt

### 🏗️ [Architecture Diagram](docs/diagrams/02-architecture-diagram.md)
Understand the technical system components and data flow

### 🔄 [Prompt Compiler Flow](docs/diagrams/03-prompt-compiler-flow.md)
Learn how natural language transforms into structured prompts (with before/after examples)

---

## Quick Start

### Using Static Documentation

1. Mount this folder at `docs/cc-help/` in your repository
2. Reference patterns in your `~/.claude/CLAUDE.md` instructions
3. Claude will read and apply these patterns automatically

### Using Interactive Tool (Coming Soon)

**Web App:**
```bash
# Access via browser
https://cc-help.yourcompany.com
```

**CLI:**
```bash
# Install and run
npm install -g cc-help-interactive
cc-help
```

---

## For Different Users

### Developers
- Quick structured prompts without manual formatting
- Consistent results across team
- CLI integration for fast workflows

### PMs & Designers
- Plain language guidance
- No technical jargon required
- Visual interface for accessibility

### Team Leaders
- Standardized prompt quality
- Scalable onboarding
- Training tool for new members

---

## Documentation Structure

```
docs/
├── README.md                 # This file
├── HOW_TO.md                 # Usage instructions
├── diagrams/                 # Visual guides
│   ├── 01-user-journey-flow.md
│   ├── 02-architecture-diagram.md
│   └── 03-prompt-compiler-flow.md
├── skills/                   # Claude Companion skills
│   ├── prompt-compiler.md
│   ├── file-review-first.md
│   └── pre-review-me.md
├── prompt-patterns/          # Execution templates
│   ├── bug-fix.md
│   ├── feature-change.md
│   ├── refactor.md
│   └── test-coverage.md
├── examples/                 # Real-world demos
│   ├── end-to-end-example.md
│   └── simple-example.md
└── testing/                  # Quality principles
    └── principles.md
```

---

## Important Rules

⚠️ **This folder is READ-ONLY when mounted in user repositories**

- ✅ READ and REFERENCE these patterns in implementations
- ✅ COPY examples and adapt them to your project
- ❌ NEVER modify files under `docs/cc-help/`
- ❌ Don't try to "improve" these docs during feature work
- ❌ Flag documentation issues separately, don't fix inline

---

## Contributing

cc-help is an **active, evolving project**. Contributions are encouraged!

### What You Can Contribute
- ✅ Improve existing skills, patterns, and examples
- ✅ Add new skills and patterns as Claude Code evolves
- ✅ Create visual demonstrations and interactive examples
- ✅ Enhance documentation clarity and usefulness
- ✅ Add multimedia content (diagrams, flowcharts, demos)

### How to Contribute
1. Fork the repository
2. Create a feature branch
3. Make your improvements
4. Submit a pull request with clear description

---

## Roadmap

### Phase 1: Enhanced Documentation (Current)
- ✅ Core skills and patterns documented
- ✅ Visual diagrams created
- ✅ Project context defined
- 🔄 Additional examples and use cases

### Phase 2: Interactive Tool (Next)
- 🔄 React web app for visual prompt building
- 🔄 CLI with UI for developer workflows
- 🔄 Pattern detection and suggestions
- 🔄 Real-time preview and validation

### Phase 3: Advanced Features (Future)
- ⏳ Role-based customization
- ⏳ Template saving and sharing
- ⏳ Usage analytics and insights
- ⏳ Integration with other tools

---

## Resources

- **Visual Guides:** [docs/diagrams/](docs/diagrams/)
- **Skills Reference:** [docs/skills/](docs/skills/)
- **Prompt Patterns:** [docs/prompt-patterns/](docs/prompt-patterns/)
- **Examples:** [docs/examples/](docs/examples/)
- **Project Context:** [_bmad-output/project-context.md](_bmad-output/project-context.md)
- **Product Brief:** [_bmad-output/project-planning-artifacts/product-brief-cc-help-2026-01-23.md](_bmad-output/project-planning-artifacts/product-brief-cc-help-2026-01-23.md)

---

## Questions or Feedback?

Open an issue or contribute directly to help make cc-help better for everyone!

---

**Last Updated:** 2026-01-23
