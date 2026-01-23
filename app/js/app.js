// cc-help Interactive - Main Application Logic

// State
const state = {
    role: '',
    naturalInput: '',
    selectedPattern: '',
    sections: {
        context: '',
        goal: '',
        scopeIn: '',
        scopeOut: '',
        tasks: '',
        tests: '',
        constraints: ''
    },
    isValid: false
};

// Pattern Suggestions by Role
const keywordSuggestions = {
    context: {
        developer: ['Technical debt', 'Bug report', 'User requirement', 'Performance issue'],
        'pm-technical': ['User feedback', 'Business need', 'Market requirement'],
        'pm-business': ['Business objective', 'Customer request', 'Strategic initiative'],
        designer: ['User experience', 'Accessibility', 'Design system'],
        qa: ['Test coverage', 'Quality issue', 'Regression'],
        other: ['User requirement', 'Business need', 'Technical improvement']
    },
    goal: {
        developer: ['Users can...', 'System will...', 'Code will...', 'Application provides...'],
        'pm-technical': ['Users can...', 'Product will...', 'Feature enables...'],
        'pm-business': ['Business achieves...', 'Users experience...', 'Product delivers...'],
        designer: ['Users can easily...', 'Interface provides...', 'Experience improves...'],
        qa: ['Tests verify...', 'Quality ensures...', 'Coverage includes...'],
        other: ['Users can...', 'System will...', 'Solution provides...']
    }
};

// DOM Elements
const elements = {
    role: document.getElementById('role'),
    naturalInput: document.getElementById('naturalInput'),
    patternCards: document.querySelectorAll('.pattern-card'),
    guidedSections: document.getElementById('guidedSections'),
    context: document.getElementById('context'),
    goal: document.getElementById('goal'),
    scopeIn: document.getElementById('scopeIn'),
    scopeOut: document.getElementById('scopeOut'),
    tasks: document.getElementById('tasks'),
    tests: document.getElementById('tests'),
    constraints: document.getElementById('constraints'),
    validateBtn: document.getElementById('validateBtn'),
    exportBtn: document.getElementById('exportBtn'),
    copyBtn: document.getElementById('copyBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    promptPreview: document.getElementById('promptPreview'),
    previewStatus: document.getElementById('previewStatus'),
    validationMessages: document.getElementById('validationMessages'),
    exportModal: document.getElementById('exportModal'),
    contextSuggestions: document.getElementById('contextSuggestions'),
    goalSuggestions: document.getElementById('goalSuggestions')
};

// Initialize
function init() {
    // Event Listeners
    elements.role.addEventListener('change', handleRoleChange);
    elements.naturalInput.addEventListener('input', handleNaturalInputChange);

    elements.patternCards.forEach(card => {
        card.addEventListener('click', () => handlePatternSelect(card));
    });

    // Section inputs
    ['context', 'goal', 'scopeIn', 'scopeOut', 'tasks', 'tests', 'constraints'].forEach(field => {
        elements[field].addEventListener('input', () => handleSectionInput(field));
    });

    // Buttons
    elements.validateBtn.addEventListener('click', validatePrompt);
    elements.exportBtn.addEventListener('click', exportPrompt);
    elements.copyBtn.addEventListener('click', copyToClipboard);
    elements.downloadBtn.addEventListener('click', downloadPrompt);

    // Modal close
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    updateUI();
}

// Handle Role Change
function handleRoleChange(e) {
    state.role = e.target.value;
    updateKeywordSuggestions();
    updateUI();
}

// Handle Natural Input Change
function handleNaturalInputChange(e) {
    state.naturalInput = e.target.value;
    suggestPattern();
    updateUI();
}

// Suggest Pattern Based on Natural Input
function suggestPattern() {
    const input = state.naturalInput.toLowerCase();

    if (input.includes('add') || input.includes('create') || input.includes('new')) {
        highlightSuggestedPattern('feature');
    } else if (input.includes('fix') || input.includes('bug') || input.includes('error')) {
        highlightSuggestedPattern('bugfix');
    } else if (input.includes('refactor') || input.includes('improve') || input.includes('clean')) {
        highlightSuggestedPattern('refactor');
    } else if (input.includes('test') || input.includes('coverage')) {
        highlightSuggestedPattern('test');
    }
}

function highlightSuggestedPattern(pattern) {
    elements.patternCards.forEach(card => {
        if (card.dataset.pattern === pattern) {
            card.style.borderColor = 'var(--warning-color)';
            card.style.background = 'rgba(245, 158, 11, 0.05)';
        }
    });
}

// Handle Pattern Selection
function handlePatternSelect(selectedCard) {
    const pattern = selectedCard.dataset.pattern;
    state.selectedPattern = pattern;

    // Update UI
    elements.patternCards.forEach(card => {
        card.classList.remove('selected');
        card.style.borderColor = '';
        card.style.background = '';
    });
    selectedCard.classList.add('selected');

    // Show guided sections
    elements.guidedSections.style.display = 'block';

    updateUI();
    updatePreview();
}

// Handle Section Input
function handleSectionInput(field) {
    state.sections[field] = elements[field].value;
    updatePreview();
    updateUI();
}

// Update Keyword Suggestions
function updateKeywordSuggestions() {
    if (!state.role) return;

    // Context suggestions
    elements.contextSuggestions.innerHTML = '';
    const contextKeys = keywordSuggestions.context[state.role] || [];
    contextKeys.forEach(keyword => {
        const chip = createKeywordChip(keyword, 'context');
        elements.contextSuggestions.appendChild(chip);
    });

    // Goal suggestions
    elements.goalSuggestions.innerHTML = '';
    const goalKeys = keywordSuggestions.goal[state.role] || [];
    goalKeys.forEach(keyword => {
        const chip = createKeywordChip(keyword, 'goal');
        elements.goalSuggestions.appendChild(chip);
    });
}

function createKeywordChip(text, targetField) {
    const chip = document.createElement('span');
    chip.className = 'keyword-chip';
    chip.textContent = text;
    chip.addEventListener('click', () => {
        const currentValue = elements[targetField].value;
        elements[targetField].value = currentValue ? `${currentValue} ${text}` : text;
        state.sections[targetField] = elements[targetField].value;
        updatePreview();
    });
    return chip;
}

// Update Preview
function updatePreview() {
    if (!state.selectedPattern) {
        elements.promptPreview.innerHTML = '<div class="preview-placeholder"><p>Select a pattern to see your structured prompt</p></div>';
        return;
    }

    const preview = generatePromptPreview();
    elements.promptPreview.innerHTML = `<pre>${escapeHtml(preview)}</pre>`;

    // Update status
    const requiredFields = ['context', 'goal', 'scopeIn', 'tasks', 'tests'];
    const filledRequired = requiredFields.filter(field => state.sections[field].trim()).length;

    if (filledRequired === 0) {
        updateStatus('not-started', 'Not Started');
    } else if (filledRequired < requiredFields.length) {
        updateStatus('in-progress', 'In Progress');
    } else {
        updateStatus('valid', 'Complete');
    }
}

function generatePromptPreview() {
    const patternNames = {
        feature: 'Feature Change',
        bugfix: 'Bug Fix',
        refactor: 'Refactor',
        test: 'Test Coverage'
    };

    let preview = `# ${patternNames[state.selectedPattern]}\n\n`;

    if (state.sections.context) {
        preview += `## Context\n${state.sections.context}\n\n`;
    }

    if (state.sections.goal) {
        preview += `## Goal\n${state.sections.goal}\n\n`;
    }

    if (state.sections.scopeIn || state.sections.scopeOut) {
        preview += `## Scope\n`;
        if (state.sections.scopeIn) {
            preview += `**In scope:**\n${formatList(state.sections.scopeIn)}\n\n`;
        }
        if (state.sections.scopeOut) {
            preview += `**Out of scope:**\n${formatList(state.sections.scopeOut)}\n\n`;
        }
    }

    if (state.sections.tasks) {
        preview += `## Tasks\n${formatTasks(state.sections.tasks)}\n\n`;
    }

    if (state.sections.tests) {
        preview += `## Tests\n${formatTests(state.sections.tests)}\n\n`;
    }

    if (state.sections.constraints) {
        preview += `## Constraints\n${state.sections.constraints}\n\n`;
    }

    return preview;
}

function formatList(text) {
    return text.split('\n').filter(line => line.trim()).map(line => `- ${line.trim()}`).join('\n');
}

function formatTasks(text) {
    return text.split('\n').filter(line => line.trim()).map(line => `- [ ] ${line.trim()}`).join('\n');
}

function formatTests(text) {
    return text.split('\n').filter(line => line.trim()).map(line => `- [ ] ${line.trim()}`).join('\n');
}

// Validate Prompt
function validatePrompt() {
    const errors = [];
    const requiredFields = [
        { field: 'context', label: 'Context' },
        { field: 'goal', label: 'Goal' },
        { field: 'scopeIn', label: 'Scope (In)' },
        { field: 'tasks', label: 'Tasks' },
        { field: 'tests', label: 'Tests' }
    ];

    requiredFields.forEach(({ field, label }) => {
        if (!state.sections[field] || !state.sections[field].trim()) {
            errors.push(`${label} is required`);
        }
    });

    elements.validationMessages.innerHTML = '';

    if (errors.length > 0) {
        state.isValid = false;
        errors.forEach(error => {
            const msg = document.createElement('div');
            msg.className = 'validation-message error';
            msg.textContent = `❌ ${error}`;
            elements.validationMessages.appendChild(msg);
        });
        updateStatus('invalid', 'Invalid');
    } else {
        state.isValid = true;
        const msg = document.createElement('div');
        msg.className = 'validation-message success';
        msg.textContent = '✅ Prompt is complete and ready to export!';
        elements.validationMessages.appendChild(msg);
        updateStatus('valid', 'Valid');
    }

    updateUI();
}

// Export Prompt
function exportPrompt() {
    if (!state.isValid) {
        validatePrompt();
        return;
    }

    const prompt = generatePromptPreview();
    copyToClipboardInternal(prompt);
    showModal();
}

// Copy to Clipboard
function copyToClipboard() {
    const prompt = generatePromptPreview();
    copyToClipboardInternal(prompt);
    showModal();
}

function copyToClipboardInternal(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Download Prompt
function downloadPrompt() {
    const prompt = generatePromptPreview();
    const blob = new Blob([prompt], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Update Status
function updateStatus(statusClass, statusText) {
    elements.previewStatus.className = `status-badge ${statusClass}`;
    elements.previewStatus.textContent = statusText;
}

// Update UI
function updateUI() {
    const hasRole = state.role !== '';
    const hasNaturalInput = state.naturalInput.trim() !== '';
    const hasPattern = state.selectedPattern !== '';
    const hasSections = Object.values(state.sections).some(v => v.trim());

    // Enable/disable buttons
    elements.validateBtn.disabled = !hasPattern || !hasSections;
    elements.exportBtn.disabled = !state.isValid;
    elements.copyBtn.disabled = !hasPattern || !hasSections;
    elements.downloadBtn.disabled = !hasPattern || !hasSections;
}

// Modal Functions
function showModal() {
    elements.exportModal.style.display = 'flex';
}

function closeModal() {
    elements.exportModal.style.display = 'none';
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
