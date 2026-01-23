// cc-help Interactive - Automatic Prompt Transformer

// ============================================================================
// State Management
// ============================================================================
const state = {
    naturalInput: '',
    role: '',
    selectedPattern: '',
    sections: {
        context: '',
        goal: '',
        scopeIn: '',
        scopeOut: '',
        tasks: '',
        tests: '',
        constraints: ''
    }
};

// Example templates for quick testing
const examples = {
    auth: `Add user authentication with email and password. Users should be able to register with their email, login securely, and reset their password if forgotten. Include proper validation for email format and password strength. Add error handling for duplicate emails and failed login attempts.`,
    api: `Create a REST API endpoint for retrieving user profiles. The endpoint should support pagination, filtering by user role, and sorting by registration date. Include proper authentication and authorization checks. Return JSON responses with appropriate HTTP status codes.`,
    bug: `Fix the login bug where users can't log in after password reset. The issue occurs when users click the reset link and create a new password, but then the login form doesn't accept the new password. Need to investigate the session handling and password hashing logic.`,
    refactor: `Refactor the database connection code to use connection pooling. The current implementation creates a new connection for every request, which is inefficient. Move to a connection pool pattern, add proper error handling, and implement connection timeout logic.`,
    test: `Add unit tests for the user registration module. Cover happy path scenarios (successful registration), edge cases (invalid email, weak password), and error scenarios (duplicate email, database errors). Aim for 90% code coverage.`
};

// Pattern detection keywords
const patternKeywords = {
    feature: ['add', 'create', 'implement', 'build', 'new', 'feature'],
    bugfix: ['fix', 'bug', 'error', 'issue', 'broken', 'not working'],
    refactor: ['refactor', 'improve', 'optimize', 'reorganize', 'clean up', 'restructure'],
    test: ['test', 'testing', 'coverage', 'unit test', 'integration test', 'e2e']
};

// ============================================================================
// DOM Elements
// ============================================================================
const elements = {
    // Input View
    naturalInput: document.getElementById('naturalInput'),
    charCount: document.getElementById('charCount'),
    role: document.getElementById('role'),
    patternSelect: document.getElementById('patternSelect'),
    transformBtn: document.getElementById('transformBtn'),
    exampleChips: document.querySelectorAll('.example-chip'),

    // Views
    inputView: document.getElementById('inputView'),
    transformView: document.getElementById('transformView'),
    refineView: document.getElementById('refineView'),

    // Transform View
    originalInput: document.getElementById('originalInput'),
    structuredPrompt: document.getElementById('structuredPrompt'),
    statusBadge: document.getElementById('statusBadge'),
    backBtn: document.getElementById('backBtn'),
    copyBtn: document.getElementById('copyBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    refineBtn: document.getElementById('refineBtn'),

    // Refine View
    editContext: document.getElementById('editContext'),
    editGoal: document.getElementById('editGoal'),
    editScopeIn: document.getElementById('editScopeIn'),
    editScopeOut: document.getElementById('editScopeOut'),
    editTasks: document.getElementById('editTasks'),
    editTests: document.getElementById('editTests'),
    editConstraints: document.getElementById('editConstraints'),
    cancelRefineBtn: document.getElementById('cancelRefineBtn'),
    applyRefineBtn: document.getElementById('applyRefineBtn'),

    // Modal
    successModal: document.getElementById('successModal'),
    modalMessage: document.getElementById('modalMessage'),
    modalCloseButtons: document.querySelectorAll('.modal-close')
};

// ============================================================================
// Initialization
// ============================================================================
function init() {
    // Input event listeners
    elements.naturalInput.addEventListener('input', handleNaturalInputChange);
    elements.role.addEventListener('change', handleRoleChange);
    elements.patternSelect.addEventListener('change', handlePatternChange);

    // Transform button
    elements.transformBtn.addEventListener('click', handleTransform);

    // Keyboard shortcut (Ctrl+Enter)
    elements.naturalInput.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            if (!elements.transformBtn.disabled) {
                handleTransform();
            }
        }
    });

    // Example chips
    elements.exampleChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const example = chip.dataset.example;
            elements.naturalInput.value = examples[example];
            handleNaturalInputChange();
        });
    });

    // Navigation buttons
    elements.backBtn.addEventListener('click', () => switchView('input'));
    elements.refineBtn.addEventListener('click', () => switchView('refine'));
    elements.cancelRefineBtn.addEventListener('click', () => switchView('transform'));
    elements.applyRefineBtn.addEventListener('click', applyRefinements);

    // Action buttons
    elements.copyBtn.addEventListener('click', copyToClipboard);
    elements.downloadBtn.addEventListener('click', downloadPrompt);

    // Modal close
    elements.modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
}

// ============================================================================
// Event Handlers
// ============================================================================
function handleNaturalInputChange() {
    state.naturalInput = elements.naturalInput.value;
    const charCount = state.naturalInput.length;
    elements.charCount.textContent = charCount;

    // Enable transform button if input has substance
    elements.transformBtn.disabled = charCount < 20;
}

function handleRoleChange() {
    state.role = elements.role.value;
}

function handlePatternChange() {
    state.selectedPattern = elements.patternSelect.value;
}

// ============================================================================
// Transformation Logic
// ============================================================================
function handleTransform() {
    if (!state.naturalInput.trim()) return;

    // Detect pattern if not manually selected
    if (!state.selectedPattern) {
        state.selectedPattern = detectPattern(state.naturalInput);
    }

    // Transform natural language to structured sections
    transformToStructuredPrompt();

    // Show the transformation view
    switchView('transform');

    // Display results
    displayTransformation();
}

function detectPattern(text) {
    const lowerText = text.toLowerCase();
    let scores = {
        feature: 0,
        bugfix: 0,
        refactor: 0,
        test: 0
    };

    // Score each pattern based on keyword matches
    for (const [pattern, keywords] of Object.entries(patternKeywords)) {
        keywords.forEach(keyword => {
            if (lowerText.includes(keyword)) {
                scores[pattern]++;
            }
        });
    }

    // Return pattern with highest score, default to feature
    const maxScore = Math.max(...Object.values(scores));
    if (maxScore === 0) return 'feature';

    return Object.keys(scores).find(key => scores[key] === maxScore);
}

function transformToStructuredPrompt() {
    const input = state.naturalInput;
    const sentences = input.split(/[.!?]+/).filter(s => s.trim());

    // Extract context (usually the "why" or problem statement)
    state.sections.context = extractContext(input, sentences);

    // Extract goal (what success looks like)
    state.sections.goal = extractGoal(input, sentences);

    // Extract scope
    const scope = extractScope(input, sentences);
    state.sections.scopeIn = scope.inScope;
    state.sections.scopeOut = scope.outScope;

    // Extract tasks
    state.sections.tasks = extractTasks(input, sentences);

    // Extract tests
    state.sections.tests = extractTests(input, sentences);

    // Extract constraints (if any)
    state.sections.constraints = extractConstraints(input, sentences);
}

function extractContext(input, sentences) {
    // Look for context indicators
    const contextKeywords = ['issue', 'problem', 'need', 'should', 'currently', 'users'];

    const contextSentences = sentences.filter(s => {
        const lower = s.toLowerCase();
        return contextKeywords.some(kw => lower.includes(kw));
    });

    if (contextSentences.length > 0) {
        return contextSentences.slice(0, 2).join('.').trim() + '.';
    }

    // Default: use first sentence as context
    return sentences[0] ? sentences[0].trim() + '.' : 'User requirement to improve the system.';
}

function extractGoal(input, sentences) {
    // Look for goal indicators
    const goalKeywords = ['users can', 'users should', 'able to', 'will be able', 'should be able'];

    const goalSentences = sentences.filter(s => {
        const lower = s.toLowerCase();
        return goalKeywords.some(kw => lower.includes(kw));
    });

    if (goalSentences.length > 0) {
        return goalSentences[0].trim() + '.';
    }

    // Generate goal based on pattern
    const patternGoals = {
        feature: 'Users can successfully use the new functionality.',
        bugfix: 'The identified issue is resolved and users can complete the affected workflow.',
        refactor: 'Code is improved with better structure, performance, or maintainability.',
        test: 'The module has adequate test coverage to ensure reliability.'
    };

    return patternGoals[state.selectedPattern] || 'The requested change is successfully implemented.';
}

function extractScope(input, sentences) {
    const inScope = [];
    const outScope = [];

    // Look for explicit scope mentions
    const lowerInput = input.toLowerCase();

    // Extract in-scope items (what's included)
    if (lowerInput.includes('include') || lowerInput.includes('with')) {
        const includePattern = /include[s]?\s+([^.]+)/i;
        const withPattern = /with\s+([^.]+)/i;

        const includeMatch = input.match(includePattern);
        const withMatch = input.match(withPattern);

        if (includeMatch) inScope.push(includeMatch[1].trim());
        if (withMatch) inScope.push(withMatch[1].trim());
    }

    // Look for explicit mentions of features to add
    const actionVerbs = ['add', 'create', 'implement', 'build'];
    sentences.forEach(s => {
        const lower = s.toLowerCase();
        if (actionVerbs.some(verb => lower.startsWith(verb))) {
            const item = s.trim();
            if (item && !inScope.includes(item)) {
                inScope.push(item);
            }
        }
    });

    // If we found nothing, generate based on pattern
    if (inScope.length === 0) {
        inScope.push('Core functionality as described');
        inScope.push('Basic error handling');
    }

    // Generate out-of-scope items
    const commonOutOfScope = [
        'Advanced features (future phase)',
        'Performance optimization (separate task)',
        'UI/UX redesign (out of scope)'
    ];

    outScope.push(...commonOutOfScope.slice(0, 2));

    return {
        inScope: inScope.join('\n'),
        outScope: outScope.join('\n')
    };
}

function extractTasks(input, sentences) {
    const tasks = [];

    // Look for action verbs that indicate tasks
    const taskVerbs = ['add', 'create', 'implement', 'build', 'update', 'fix', 'refactor', 'test'];

    sentences.forEach(s => {
        const lower = s.toLowerCase();
        if (taskVerbs.some(verb => lower.includes(verb))) {
            tasks.push(s.trim());
        }
    });

    // If no tasks found, generate based on pattern
    if (tasks.length === 0) {
        const patternTasks = {
            feature: [
                'Design and implement core functionality',
                'Add input validation and error handling',
                'Update documentation',
                'Write tests for new feature'
            ],
            bugfix: [
                'Reproduce and investigate the bug',
                'Identify root cause',
                'Implement fix',
                'Test the fix in different scenarios'
            ],
            refactor: [
                'Analyze current implementation',
                'Design improved structure',
                'Refactor code incrementally',
                'Verify functionality remains unchanged'
            ],
            test: [
                'Write unit tests for core functionality',
                'Add integration tests',
                'Test edge cases and error scenarios',
                'Achieve target code coverage'
            ]
        };

        tasks.push(...(patternTasks[state.selectedPattern] || patternTasks.feature));
    }

    return tasks.join('\n');
}

function extractTests(input, sentences) {
    const tests = [];

    // Look for test-related keywords
    if (input.toLowerCase().includes('test')) {
        const testSentences = sentences.filter(s => s.toLowerCase().includes('test'));
        tests.push(...testSentences.map(s => s.trim()));
    }

    // Generate default tests based on pattern
    if (tests.length === 0) {
        const patternTests = {
            feature: [
                'Unit tests for new functionality',
                'Integration tests for user workflows',
                'Edge case testing',
                'Error handling validation'
            ],
            bugfix: [
                'Test that reproduces the original bug',
                'Verify fix resolves the issue',
                'Regression tests for related functionality'
            ],
            refactor: [
                'Existing tests continue to pass',
                'No change in functionality',
                'Performance benchmarks (if applicable)'
            ],
            test: [
                'All new tests pass',
                'Code coverage meets target',
                'Tests are maintainable and clear'
            ]
        };

        tests.push(...(patternTests[state.selectedPattern] || patternTests.feature));
    }

    return tests.join('\n');
}

function extractConstraints(input, sentences) {
    // Look for constraint indicators
    const constraintKeywords = ['must', 'should not', 'cannot', 'required', 'requirement'];

    const constraints = sentences.filter(s => {
        const lower = s.toLowerCase();
        return constraintKeywords.some(kw => lower.includes(kw));
    });

    if (constraints.length > 0) {
        return constraints.join('\n').trim();
    }

    // No constraints identified
    return '';
}

// ============================================================================
// Display Functions
// ============================================================================
function displayTransformation() {
    // Show original input
    elements.originalInput.textContent = state.naturalInput;

    // Generate and show structured prompt
    const structuredHTML = generateStructuredHTML();
    elements.structuredPrompt.innerHTML = structuredHTML;
}

function generateStructuredHTML() {
    const patternNames = {
        feature: 'Feature Change',
        bugfix: 'Bug Fix',
        refactor: 'Refactor',
        test: 'Test Coverage'
    };

    let html = `<div class="prompt-section">
        <h4># ${patternNames[state.selectedPattern]}</h4>
    </div>`;

    if (state.sections.context) {
        html += `<div class="prompt-section">
            <h4>## Context</h4>
            <p>${escapeHtml(state.sections.context)}</p>
        </div>`;
    }

    if (state.sections.goal) {
        html += `<div class="prompt-section">
            <h4>## Goal</h4>
            <p>${escapeHtml(state.sections.goal)}</p>
        </div>`;
    }

    if (state.sections.scopeIn || state.sections.scopeOut) {
        html += `<div class="prompt-section"><h4>## Scope</h4>`;

        if (state.sections.scopeIn) {
            html += `<p><strong>In scope:</strong></p><ul>`;
            state.sections.scopeIn.split('\n').forEach(item => {
                if (item.trim()) {
                    html += `<li>${escapeHtml(item.trim())}</li>`;
                }
            });
            html += `</ul>`;
        }

        if (state.sections.scopeOut) {
            html += `<p><strong>Out of scope:</strong></p><ul>`;
            state.sections.scopeOut.split('\n').forEach(item => {
                if (item.trim()) {
                    html += `<li>${escapeHtml(item.trim())}</li>`;
                }
            });
            html += `</ul>`;
        }

        html += `</div>`;
    }

    if (state.sections.tasks) {
        html += `<div class="prompt-section"><h4>## Tasks</h4><ul>`;
        state.sections.tasks.split('\n').forEach(task => {
            if (task.trim()) {
                html += `<li>${escapeHtml(task.trim())}</li>`;
            }
        });
        html += `</ul></div>`;
    }

    if (state.sections.tests) {
        html += `<div class="prompt-section"><h4>## Tests</h4><ul>`;
        state.sections.tests.split('\n').forEach(test => {
            if (test.trim()) {
                html += `<li>${escapeHtml(test.trim())}</li>`;
            }
        });
        html += `</ul></div>`;
    }

    if (state.sections.constraints) {
        html += `<div class="prompt-section">
            <h4>## Constraints</h4>
            <p>${escapeHtml(state.sections.constraints)}</p>
        </div>`;
    }

    return html;
}

function generateMarkdownPrompt() {
    const patternNames = {
        feature: 'Feature Change',
        bugfix: 'Bug Fix',
        refactor: 'Refactor',
        test: 'Test Coverage'
    };

    let markdown = `# ${patternNames[state.selectedPattern]}\n\n`;

    if (state.sections.context) {
        markdown += `## Context\n${state.sections.context}\n\n`;
    }

    if (state.sections.goal) {
        markdown += `## Goal\n${state.sections.goal}\n\n`;
    }

    if (state.sections.scopeIn || state.sections.scopeOut) {
        markdown += `## Scope\n`;

        if (state.sections.scopeIn) {
            markdown += `**In scope:**\n`;
            state.sections.scopeIn.split('\n').forEach(item => {
                if (item.trim()) markdown += `- ${item.trim()}\n`;
            });
            markdown += `\n`;
        }

        if (state.sections.scopeOut) {
            markdown += `**Out of scope:**\n`;
            state.sections.scopeOut.split('\n').forEach(item => {
                if (item.trim()) markdown += `- ${item.trim()}\n`;
            });
            markdown += `\n`;
        }
    }

    if (state.sections.tasks) {
        markdown += `## Tasks\n`;
        state.sections.tasks.split('\n').forEach(task => {
            if (task.trim()) markdown += `- [ ] ${task.trim()}\n`;
        });
        markdown += `\n`;
    }

    if (state.sections.tests) {
        markdown += `## Tests\n`;
        state.sections.tests.split('\n').forEach(test => {
            if (test.trim()) markdown += `- [ ] ${test.trim()}\n`;
        });
        markdown += `\n`;
    }

    if (state.sections.constraints) {
        markdown += `## Constraints\n${state.sections.constraints}\n\n`;
    }

    return markdown;
}

// ============================================================================
// Refinement Functions
// ============================================================================
function applyRefinements() {
    // Update state with refined values
    state.sections.context = elements.editContext.value;
    state.sections.goal = elements.editGoal.value;
    state.sections.scopeIn = elements.editScopeIn.value;
    state.sections.scopeOut = elements.editScopeOut.value;
    state.sections.tasks = elements.editTasks.value;
    state.sections.tests = elements.editTests.value;
    state.sections.constraints = elements.editConstraints.value;

    // Refresh the display
    displayTransformation();

    // Go back to transform view
    switchView('transform');
}

// ============================================================================
// View Management
// ============================================================================
function switchView(viewName) {
    // Hide all views
    elements.inputView.classList.remove('active');
    elements.transformView.classList.remove('active');
    elements.refineView.classList.remove('active');

    // Show selected view
    switch(viewName) {
        case 'input':
            elements.inputView.classList.add('active');
            break;
        case 'transform':
            elements.transformView.classList.add('active');
            break;
        case 'refine':
            // Populate refine fields with current values
            elements.editContext.value = state.sections.context;
            elements.editGoal.value = state.sections.goal;
            elements.editScopeIn.value = state.sections.scopeIn;
            elements.editScopeOut.value = state.sections.scopeOut;
            elements.editTasks.value = state.sections.tasks;
            elements.editTests.value = state.sections.tests;
            elements.editConstraints.value = state.sections.constraints;
            elements.refineView.classList.add('active');
            break;
    }
}

// ============================================================================
// Export Functions
// ============================================================================
function copyToClipboard() {
    const markdown = generateMarkdownPrompt();

    navigator.clipboard.writeText(markdown).then(() => {
        elements.modalMessage.textContent = 'Your structured prompt has been copied to clipboard!';
        showModal();
    }).catch(err => {
        console.error('Failed to copy:', err);
        elements.modalMessage.textContent = 'Failed to copy. Please try again.';
        showModal();
    });
}

function downloadPrompt() {
    const markdown = generateMarkdownPrompt();
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    elements.modalMessage.textContent = 'Your structured prompt has been downloaded!';
    showModal();
}

// ============================================================================
// Modal Functions
// ============================================================================
function showModal() {
    elements.successModal.style.display = 'flex';
}

function closeModal() {
    elements.successModal.style.display = 'none';
}

// ============================================================================
// Utility Functions
// ============================================================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================================
// Initialize on DOM load
// ============================================================================
document.addEventListener('DOMContentLoaded', init);
