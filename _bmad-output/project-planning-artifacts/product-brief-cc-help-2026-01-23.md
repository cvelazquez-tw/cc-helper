---
stepsCompleted: [1, 2, 3]
inputDocuments: ['_bmad-output/project-context.md']
workflowType: 'product-brief'
lastStep: 3
project_name: 'cc-help'
user_name: 'Cesarv'
date: '2026-01-23'
---

# Product Brief: cc-help

## Executive Summary

cc-help evolves from a static documentation library into an interactive visual tool that transforms how teams communicate with Claude Code. By providing an intuitive interface that guides users through structured prompt creation, we eliminate over-explanation, reduce assumptions, and make AI-assisted development accessible to everyone in the company—not just technical users.

The solution bridges the gap between natural language intent and structured execution prompts through visual selection, keyword suggestions, and real-time preview. Users see their requirements transform into clear, consistent prompts that Claude can execute effectively, reducing miscommunication and improving development outcomes.

**Primary Use Case:** Internal tool for company-wide Claude Code adoption, with demo capabilities to showcase structured prompting best practices.

---

## Core Vision

### Problem Statement

Teams using Claude Code struggle with translating their ideas into effective, structured prompts. Current approaches lead to:
- **Over-explanation:** Users write lengthy, unfocused descriptions trying to be comprehensive
- **Inconsistency:** Different team members structure requests differently, leading to varied results
- **Assumptions & Gaps:** Lack of clear structure causes Claude to make wrong assumptions or miss critical context
- **Technical Barriers:** Non-technical team members (PMs, designers, stakeholders) feel intimidated by prompt engineering
- **Knowledge Silos:** Experienced users know patterns, but knowledge doesn't scale across teams

### Problem Impact

Without structured guidance:
- Time is wasted on back-and-forth clarifications
- Quality varies based on who writes the prompt
- Non-technical contributors avoid using Claude Code or depend on others
- Teams lack confidence in the outputs they receive
- Company-wide AI adoption is slowed by accessibility barriers

### Why Existing Solutions Fall Short

Current state:
- **Static Documentation (cc-help current state):** Users must read, remember, and manually apply patterns—error-prone and slow
- **Copy-Paste Approaches:** Manual template copying leads to forgotten sections and inconsistent application
- **Generic Prompt Builders:** Exist but aren't tailored to Claude Code's specific patterns and File Review First workflow
- **No Validation:** Users don't know if they've provided enough information until Claude responds
- **No Learning Path:** Tools don't teach best practices while users work

### Proposed Solution

An interactive visual interface that transforms natural language into structured Claude Code prompts:

**Core Features:**
- **Pattern Selection:** Visual chooser for prompt types (Bug Fix, Feature Change, Refactor, Test Coverage)
- **Guided Input:** Step-by-step fields with plain language labels and keyword suggestions
- **Real-Time Preview:** Live view of the structured prompt as it's being built
- **Smart Validation:** Highlights missing or incomplete sections before submission
- **Progressive Disclosure:** Start simple, reveal advanced options only when needed
- **Conversational UI Option:** Chat-style prompts for non-technical users
- **Multi-Format:** React web app for broad accessibility + CLI with UI for developer workflows
- **Export Ready:** One-click copy to Claude Code or file generation

**User Experience:**
1. Describe what you want to do in natural language
2. System suggests appropriate pattern type
3. Fill required sections with guidance and examples
4. See structured prompt build in real-time with validation
5. Export directly to Claude Code

**Technical Architecture:**
- **Lightweight Template Engine:** Client-side pattern matching and generation
- **Pattern Version Control:** Synced with cc-help static docs as single source of truth
- **Local-First:** Works offline, no server dependency for core functionality
- **Cloud Optional:** Optional hosting for demos and team sharing

### Key Differentiators

**Accessibility-First:**
- Designed for entire company, not just developers
- Plain language labels instead of technical jargon
- Conversational UI option for non-technical users
- Learning tool—shows best practices as you work

**Quality Through Structure:**
- Enforces complete, consistent prompts automatically
- Reduces over-explanation by providing focused fields
- Eliminates assumptions through required sections with validation
- Teaches Claude Code patterns through guided experience

**Real-Time Feedback:**
- Users see exactly what Claude will receive
- Immediate validation prevents incomplete prompts
- Progressive complexity—simple by default, advanced when needed

**Dual Interface:**
- Web app for accessibility and demos
- CLI integration for developer workflows
- Consistent prompt output across both contexts

**Demo-Ready:**
- Visual demonstration of cc-help methodology
- Live transformation showcase (natural language → structured prompt)
- Training tool for onboarding new Claude Code users

---

## Target Users

### Primary User Segments

cc-help interactive is designed for **anyone in the company who needs to communicate with Claude Code**, with adaptive support based on their role and technical expertise.

**User Categories:**

1. **Technical Users (Developers, Engineers, DevOps)**
   - **Current Challenge:** Express requirements too generally, assume Claude has context
   - **What They Need:** Quick structured prompts that ensure completeness without slowing them down
   - **Value Proposition:** Faster, more consistent results with less back-and-forth
   - **Example:** Senior developer who says "fix the performance issue" needs to be prompted for scope, files, and acceptance criteria

2. **Semi-Technical Users (Technical PMs, QA, Technical Writers)**
   - **Current Challenge:** Understand goals but lack deep technical vocabulary
   - **What They Need:** Plain language guidance to translate business requirements into technical prompts
   - **Value Proposition:** Independence—can create prompts without depending on developers
   - **Example:** PM who knows what feature is needed but struggles to communicate technical implementation details

3. **Non-Technical Users (Business PMs, Designers, Stakeholders)**
   - **Current Challenge:** Claude Code seems intimidating, too technical to approach
   - **What They Need:** Conversational interface that doesn't require technical knowledge
   - **Value Proposition:** Accessibility—can leverage AI assistance without technical barriers
   - **Example:** Product manager who wants to understand feasibility but doesn't know how to phrase technical questions

4. **Team Leaders & Trainers**
   - **Current Challenge:** Need consistent prompt quality across team members
   - **What They Need:** Standardized prompt creation that teaches best practices
   - **Value Proposition:** Team consistency and scalable onboarding
   - **Example:** Tech lead ensuring all team members create complete, reviewable prompts

### Adaptive User Experience

Rather than building separate interfaces for each user type, cc-help adapts based on:

**Role-Based Adaptation:**
- User selects or inputs their role/position
- Interface adjusts terminology, examples, and guidance accordingly
- Technical users see developer-focused examples
- Non-technical users see business-focused examples

**Progressive Complexity:**
- Start with simple, universal fields (What do you want to do?)
- Gradually reveal technical details based on user's inputs and role
- Advanced users can skip straight to structured mode
- New users get more guidance and explanation

**Context-Aware Suggestions:**
- Keyword suggestions adapt to user's stated role
- Examples shown match the user's domain
- Validation messages use appropriate language level

### User Journey (Universal Flow)

**Discovery → First Use → Regular Usage → Mastery**

1. **Discovery (How users find cc-help interactive)**
   - Internal announcement or training
   - Demo at team meetings
   - Recommended by colleagues who've succeeded with it
   - Linked from Claude Code documentation

2. **First Use (Onboarding)**
   - Simple question: "What's your role?" or "What brings you here today?"
   - Guided tour showing how natural language becomes structured prompts
   - Small win: Successfully create first prompt with validation
   - "Aha moment": See exactly what Claude will receive before sending

3. **Regular Usage (Daily workflow integration)**
   - Quick access: Web bookmark or CLI shortcut
   - Habit formation: Faster than writing free-form prompts
   - Trust building: Better results from structured prompts
   - Learning: Absorb patterns through repeated use

4. **Mastery (Power user stage)**
   - Understands all prompt patterns intuitively
   - Can quickly switch between CLI and web interface
   - Teaches others how to use the tool effectively
   - Provides feedback for improving patterns

### Success Indicators

Users will know cc-help is working when:
- **Technical users:** Fewer clarifying questions from Claude, faster implementation
- **Semi-technical users:** Can create prompts independently without asking developers
- **Non-technical users:** Feel confident using Claude Code for their work
- **Team leaders:** See consistent prompt quality across team members

---
