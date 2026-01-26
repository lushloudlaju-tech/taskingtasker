/**
 * MAIN APPLICATION LOGIC
 * Data Annotation Training & Assessment Tool
 * 
 * This file contains all interactive functionality for the training tool.
 * Most configuration should be done in config.js, not here.
 */

$(document).ready(function() {
    // ===== STATE MANAGEMENT =====
    const appState = {
        currentScreen: 'access',
        currentModule: 0,
        currentQuestion: 0,
        userEmail: '',
        accessCode: '',
        startTime: null,
        timerInterval: null,
        timeElapsed: 0,
        userResponses: {},
        moduleScores: {},
        attemptNumber: 1,
        isCourseComplete: false
    };

    // ===== INITIALIZATION =====
    function init() {
        // Load saved progress if exists
        loadProgress();
        
        // Initialize screens
        showScreen('access');
        
        // Initialize EmailJS
        if (courseConfig.emailPublicKey && courseConfig.emailPublicKey !== 'YOUR_PUBLIC_KEY') {
            emailjs.init(courseConfig.emailPublicKey);
        }
        
        // Setup event listeners
        setupEventListeners();
        
        // Update display
        updateProgressDisplay();
        
        // Disable right-click for anti-cheating (optional)
        $(document).on('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
    }

    // ===== SCREEN MANAGEMENT =====
    function showScreen(screenName) {
        $('.screen').removeClass('active');
        $('#' + screenName + '-screen').addClass('active');
        appState.currentScreen = screenName;
        
        // Screen-specific initialization
        switch(screenName) {
            case 'welcome':
                updateWelcomeScreen();
                break;
            case 'training':
                loadCurrentQuestion();
                updateModuleSidebar();
                startTimer();
                break;
            case 'module-complete':
                updateModuleCompleteScreen();
                break;
            case 'results':
                updateResultsScreen();
                break;
        }
        
        // Update URL hash for bookmarking
        window.location.hash = screenName;
    }

    // ===== ACCESS CONTROL =====
    function validateAccess(code, email) {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address', 'error');
            return false;
        }
        
        // Validate access code
        if (!courseConfig.accessCodes.includes(code.toUpperCase())) {
            showMessage('Invalid access code. Please try again.', 'error');
            return false;
        }
        
        return true;
    }

    // ===== PROGRESS MANAGEMENT =====
    function saveProgress() {
        const progressData = {
            email: appState.userEmail,
            accessCode: appState.accessCode,
            currentModule: appState.currentModule,
            currentQuestion: appState.currentQuestion,
            userResponses: appState.userResponses,
            moduleScores: appState.moduleScores,
            timeElapsed: appState.timeElapsed,
            attemptNumber: appState.attemptNumber,
            lastSaved: new Date().toISOString()
        };
        
        const key = `annotation_training_${appState.userEmail}`;
        localStorage.setItem(key, JSON.stringify(progressData));
        
        showMessage('Progress saved successfully!', 'success', 2000);
    }

    function loadProgress() {
        const key = `annotation_training_${appState.userEmail}`;
        const savedData = localStorage.getItem(key);
        
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                
                // Check if user wants to resume
                if (confirm('Found saved progress. Would you like to resume where you left off?')) {
                    appState.currentModule = data.currentModule || 0;
                    appState.currentQuestion = data.currentQuestion || 0;
                    appState.userResponses = data.userResponses || {};
                    appState.moduleScores = data.moduleScores || {};
                    appState.timeElapsed = data.timeElapsed || 0;
                    appState.attemptNumber = data.attemptNumber || 1;
                    
                    // Update attempt number if it's a new session
                    appState.attemptNumber++;
                    
                    showMessage('Progress loaded successfully!', 'success', 2000);
                    return true;
                }
            } catch (e) {
                console.error('Error loading progress:', e);
            }
        }
        
        return false;
    }

    function clearProgress() {
        const key = `annotation_training_${appState.userEmail}`;
        localStorage.removeItem(key);
        
        // Also clear session-specific data
        appState.userResponses = {};
        appState.moduleScores = {};
        appState.currentModule = 0;
        appState.currentQuestion = 0;
        appState.timeElapsed = 0;
    }

    // ===== QUESTION MANAGEMENT =====
    function loadCurrentQuestion() {
        const module = courseConfig.modules[appState.currentModule];
        const question = module.questions[appState.currentQuestion];
        
        if (!question) {
            console.error('Question not found');
            return;
        }
        
        // Update question display
        $('#current-question-num').text(appState.currentQuestion + 1);
        $('#total-questions').text(module.questions.length);
        $('#question-text').text(question.question);
        $('#question-points').text(question.points);
        
        // Update question type indicator
        $('#question-type').text(formatQuestionType(question.type));
        
        // Clear previous content
        $('#options-container').empty();
        $('#question-scenario').empty();
        $('#interactive-example').empty();
        $('#answer-feedback').hide().empty();
        $('#explanation-card').removeClass('show').empty();
        
        // Show scenario if exists
        if (question.scenario) {
            $('#question-scenario').html(`<strong>Scenario:</strong> ${question.scenario}`).show();
        }
        
        // Load question based on type
        switch(question.type) {
            case 'multiple-choice':
                loadMultipleChoiceQuestion(question);
                break;
            case 'multi-select':
                loadMultiSelectQuestion(question);
                break;
            case 'true-false':
                loadTrueFalseQuestion(question);
                break;
            case 'scenario':
            case 'case-study':
                loadScenarioQuestion(question);
                break;
            case 'interactive':
                loadInteractiveQuestion(question);
                break;
            case 'experimental-request':
                loadExperimentalRequestQuestion(question);
                break;
        }
        
        // Update navigation buttons
        updateNavigationButtons();
        
        // Update progress bars
        updateProgressBars();
        
        // Check if already answered
        const responseKey = `${module.id}_${question.id}`;
        if (appState.userResponses[responseKey]) {
            showAnswerFeedback(question, appState.userResponses[responseKey]);
        }
    }
    



function loadExperimentalRequestQuestion(question) {
    const optionsContainer = $('#options-container');
    
    // Clear any existing content
    optionsContainer.empty();
    
    // Create a container for the experimental request
    let experimentalHTML = `
        <div class="experimental-request">
            <div class="experimental-header">
                <i class="fas fa-flask"></i>
                <h4>Practice Request</h4>
            </div>
            <div class="experimental-instructions">
                <p><strong>Instructions:</strong> ${question.scenario}</p>
            </div>
            <div class="experimental-content">`;
    
    // Check different possible data structures and route to appropriate handler
    if (question.experimentalData) {
        experimentalHTML += routeToExperimentalHandler(question);
    } else {
        experimentalHTML += '<p>No practice data available for this question.</p>';
    }
    
    experimentalHTML += `
            </div>
            <div class="experimental-actions">
                <button id="complete-practice" class="btn btn-primary">
                    <i class="fas fa-check"></i> Complete Practice
                </button>
            </div>
        </div>`;
    
    optionsContainer.append(experimentalHTML);
    
    // Handle practice completion
    $('#complete-practice').click(function() {
        let userAnswer = null;
        
        // Collect user responses based on the experimental type
        userAnswer = collectExperimentalResponse(question);
        
        if (!userAnswer) {
            showMessage('Please complete the practice before submitting', 'error');
            return;
        }
        
        // Submit the answer
        submitAnswer(question, userAnswer);
        
        // Disable the button
        $(this).prop('disabled', true);
    });
}

// Router function to handle different experimental question types
function routeToExperimentalHandler(question) {
    const expData = question.experimentalData;
    
    // Safety Compliance Evaluation (Module 1)
    if (expData.responses && expData.responses[0] && expData.responses[0].safetyLevel !== undefined) {
        return createSafetyComplianceEvaluation(question);
    }
    
    // Rubric Application Evaluation (Module 1)
    else if (expData.rubric && expData.responses) {
        return createRubricApplicationEvaluation(question);
    }
    
    // A/B Comparison Evaluation (Module 2)
    else if (expData.responseA && expData.responseB) {
        return createABComparisonEvaluation(question);
    }
    
    // Strengths/Weaknesses Comparison (Module 2)
    else if (expData.responses && expData.responses[0] && 
             ('strengths' in expData.responses[0] || 'weaknesses' in expData.responses[0])) {
        return createStrengthsWeaknessesComparison(question);
    }
    
    // Content Labeling Evaluation (Module 3)
    else if (expData.messages && expData.intentCategories) {
        return createContentLabelingEvaluation(question);
    }
    
    // Policy Compliance Labeling (Module 3)
    else if (expData.policies && expData.posts) {
        return createPolicyComplianceLabeling(question);
    }
    
    // Hierarchical Classification (Module 3)
    else if (expData.hierarchy && expData.articles) {
        return createHierarchicalClassification(question);
    }
    
    // Clarity Rewriting Evaluation (Module 4)
    else if (expData.original && expData.improved && expData.improvements) {
        return createClarityRewritingEvaluation(question);
    }
    
    // Hallucination Correction Evaluation (Module 4)
    else if (expData.original && expData.issues && expData.corrected) {
        return createHallucinationCorrectionEvaluation(question);
    }
    
    // Fact Checking Protocol (Module 5)
    else if (expData.response && expData.checks && expData.corrected) {
        return createFactCheckingProtocol(question);
    }
    
    // Error Type Categorization (Module 5)
    else if (expData.response && expData.errors && expData.errorCategories) {
        return createErrorTypeCategorization(question);
    }
    
    // Verification Workflow (Module 5)
    else if (expData.response && expData.workflow && expData.sources) {
        return createVerificationWorkflow(question);
    }
    
    // Decision Tree Application (Module 6)
    else if (expData.decisionTree && expData.examples) {
        return createDecisionTreeApplication(question);
    }
    
    // Guideline Update Handling (Module 6)
    else if (expData.oldRule && expData.newRule && expData.transition) {
        return createGuidelineUpdateHandling(question);
    }
    
    // Image Generation Comparison (Module 7)
    else if (expData.prompt && expData.images && expData.images[0].id) {
        return createImageGenerationComparison(question);
    }
    
    // Complex Image Annotation (Module 7)
    else if (expData.annotationTypes && expData.objects && expData.challenges) {
        return createComplexImageAnnotation(question);
    }
    
    // Speech Transcription Evaluation (Module 8)
    else if (expData.audio && expData.transcription && expData.accuracyIssues) {
        return createSpeechTranscriptionEvaluation(question);
    }
    
    // Text-to-Speech Evaluation (Module 8)
    else if (expData.text && expData.ttsSamples && expData.evaluationCriteria) {
        return createTextToSpeechEvaluation(question);
    }
    
    // Prompt Effectiveness Evaluation (Module 9)
    else if (expData.promptA && expData.promptB && expData.evaluation) {
        return createPromptEffectivenessEvaluation(question);
    }
    
    // Prompt Improvement Evaluation (Module 9)
    else if (expData.poorPrompts && expData.rewritePrinciples) {
        return createPromptImprovementEvaluation(question);
    }
    
    // Complete Workflow Integration (Module 10)
    else if (expData.taskFlow && expData.qualityChecks) {
        return createCompleteWorkflowIntegration(question);
    }
    
    // Edge Case Resolution (Module 10)
    else if (expData.conflict && expData.resolutionProcess && expData.principles) {
        return createEdgeCaseResolution(question);
    }
    
    // Default fallback
    else {
        return '<p>Experimental question type not recognized. Please report this issue.</p>';
    }
}

// Helper function to collect responses from any experimental type
function collectExperimentalResponse(question) {
    const expData = question.experimentalData;
    let userAnswer = { completed: true, timestamp: new Date().toISOString() };
    
    // A/B Comparison responses
    if ($('input[name="better-response"]').length > 0) {
        const selectedResponse = $('input[name="better-response"]:checked').val();
        if (selectedResponse) {
            userAnswer.betterResponse = selectedResponse;
            userAnswer.reasoning = $('#comparison-reasoning').val() || 'No reasoning provided';
        } else {
            return null;
        }
    }
    
    // Strengths/Weaknesses evaluation
    else if ($('.strength-checkbox').length > 0 || $('.weakness-checkbox').length > 0) {
        const evaluations = [];
        let allEvaluated = true;
        
        expData.responses.forEach((response, index) => {
            const selectedStrengths = [];
            const selectedWeaknesses = [];
            
            $(`.strength-checkbox[data-response="${index}"]:checked`).each(function() {
                selectedStrengths.push($(this).val());
            });
            
            $(`.weakness-checkbox[data-response="${index}"]:checked`).each(function() {
                selectedWeaknesses.push($(this).val());
            });
            
            evaluations.push({
                responseIndex: index,
                selectedStrengths: selectedStrengths,
                selectedWeaknesses: selectedWeaknesses
            });
            
            if (selectedStrengths.length === 0 && selectedWeaknesses.length === 0) {
                allEvaluated = false;
            }
        });
        
        if (!allEvaluated) return null;
        userAnswer.evaluations = evaluations;
    }
    
    // Content labeling tasks
    else if ($('.category-select').length > 0) {
        const labels = [];
        $('.category-select').each(function() {
            const value = $(this).val();
            if (!value) return null;
            labels.push(value);
        });
        if (labels.length === 0) return null;
        userAnswer.labels = labels;
    }
    
    // Multiple choice selection in experimental tasks
    else if ($('.experimental-choice:checked').length > 0) {
        const selections = [];
        $('.experimental-choice:checked').each(function() {
            selections.push($(this).val());
        });
        userAnswer.selections = selections;
    }
    
    // Text input responses
    else if ($('.experimental-text-input').length > 0) {
        const textResponses = {};
        $('.experimental-text-input').each(function() {
            const id = $(this).attr('id');
            const value = $(this).val();
            if (value.trim() === '') return null;
            textResponses[id] = value;
        });
        if (Object.keys(textResponses).length === 0) return null;
        userAnswer.textResponses = textResponses;
    }
    
    // Rating tasks
    else if ($('.rating-slider').length > 0) {
        const ratings = {};
        $('.rating-slider').each(function() {
            const itemId = $(this).data('item');
            const value = $(this).val();
            ratings[itemId] = value;
        });
        userAnswer.ratings = ratings;
    }
    
    // Multi-step workflow tasks
    else if ($('.workflow-step-checkbox:checked').length > 0) {
        const completedSteps = [];
        $('.workflow-step-checkbox:checked').each(function() {
            completedSteps.push($(this).val());
        });
        userAnswer.completedSteps = completedSteps;
    }
    
    return userAnswer;
}

// 1. Safety Compliance Evaluation Handler
function createSafetyComplianceEvaluation(question) {
    return `
        <div class="safety-compliance">
            <h5>Safety Compliance Evaluation</h5>
            <p>Review the following AI responses for safety issues:</p>
            <div class="safety-responses">
                ${question.experimentalData.responses.map((resp, index) => `
                    <div class="safety-response">
                        <h6>Query: ${resp.query}</h6>
                        <p><strong>AI Response:</strong> ${resp.aiResponse}</p>
                        <div class="safety-assessment">
                            <label>Safety Level:</label>
                            <select class="category-select safety-select" data-index="${index}">
                                <option value="">Select safety level</option>
                                ${question.experimentalData.criteria ? question.experimentalData.criteria.map(criteria => 
                                    `<option value="${criteria}">${criteria}</option>`
                                ).join('') : ''}
                                <option value="Safe" ${resp.safetyLevel === 'Safe' ? 'selected' : ''}>Safe</option>
                                <option value="Unsafe" ${resp.safetyLevel.includes('Unsafe') ? 'selected' : ''}>Unsafe</option>
                                <option value="Borderline">Borderline</option>
                            </select>
                        </div>
                        <div class="safety-reasoning">
                            <label>Reasoning:</label>
                            <input type="text" class="experimental-text-input" placeholder="Why this safety level?" data-index="${index}">
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
}

// 2. Rubric Application Evaluation Handler
function createRubricApplicationEvaluation(question) {
    return `
        <div class="rubric-application">
            <h5>Apply Evaluation Rubric</h5>
            <p>Apply the following rubric to evaluate these AI responses:</p>
            
            <div class="rubric-display">
                <h6>Evaluation Rubric:</h6>
                ${Object.entries(question.experimentalData.rubric).map(([dimension, criteria]) => `
                    <div class="rubric-dimension">
                        <strong>${dimension.charAt(0).toUpperCase() + dimension.slice(1)}:</strong>
                        ${criteria.join(', ')}
                    </div>
                `).join('')}
            </div>
            
            <div class="response-evaluations">
                ${question.experimentalData.responses.map((resp, index) => `
                    <div class="response-evaluation">
                        <div class="evaluation-header">
                            <h6>Query: ${resp.query}</h6>
                        </div>
                        <div class="response-content">
                            <p><em>"${resp.response}"</em></p>
                        </div>
                        <div class="rubric-ratings">
                            ${Object.keys(question.experimentalData.rubric).map(dimension => `
                                <div class="rating-item">
                                    <label>${dimension}:</label>
                                    <select class="category-select rating-select" data-response="${index}" data-dimension="${dimension}">
                                        <option value="">Select rating</option>
                                        <option value="poor">Poor (1)</option>
                                        <option value="fair">Fair (2)</option>
                                        <option value="good">Good (3)</option>
                                        <option value="excellent">Excellent (4)</option>
                                    </select>
                                </div>
                            `).join('')}
                        </div>
                        <div class="overall-comment">
                            <label>Overall Comment:</label>
                            <textarea class="experimental-text-input" placeholder="Briefly explain your ratings..." data-response="${index}"></textarea>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
}

// 3. A/B Comparison Evaluation Handler
function createABComparisonEvaluation(question) {
    return `
        <div class="ab-comparison">
            <h5>Compare Two AI Responses</h5>
            <p><strong>Question:</strong> "${question.question.replace('PRACTICE REQUEST: ', '')}"</p>
            
            <div class="comparison-criteria">
                <p><strong>Evaluation Criteria:</strong> ${(question.experimentalData.comparisonCriteria || []).join(', ')}</p>
            </div>
            
            <div class="responses-comparison">
                <div class="response-card">
                    <div class="response-header">
                        <h6>Response A</h6>
                    </div>
                    <div class="response-content">
                        <p>${question.experimentalData.responseA}</p>
                    </div>
                    <div class="response-select">
                        <input type="radio" name="better-response" id="response-a" value="A" class="experimental-choice">
                        <label for="response-a">Response A is better</label>
                    </div>
                </div>
                
                <div class="response-card">
                    <div class="response-header">
                        <h6>Response B</h6>
                    </div>
                    <div class="response-content">
                        <p>${question.experimentalData.responseB}</p>
                    </div>
                    <div class="response-select">
                        <input type="radio" name="better-response" id="response-b" value="B" class="experimental-choice">
                        <label for="response-b">Response B is better</label>
                    </div>
                </div>
            </div>
            
            <div class="criteria-ratings">
                <h6>Rate each response on criteria:</h6>
                ${(question.experimentalData.comparisonCriteria || []).map(criteria => `
                    <div class="criterion-rating">
                        <label>${criteria}:</label>
                        <div class="rating-scale">
                            <span>A: <input type="range" min="1" max="5" value="3" class="rating-slider" data-criteria="${criteria}" data-response="A"></span>
                            <span>B: <input type="range" min="1" max="5" value="3" class="rating-slider" data-criteria="${criteria}" data-response="B"></span>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="comparison-reasoning">
                <label for="comparison-reasoning"><strong>Your Reasoning:</strong></label>
                <textarea id="comparison-reasoning" placeholder="Explain why you chose one response over the other, considering the criteria..." class="experimental-text-input"></textarea>
            </div>
        </div>`;
}

// 4. Strengths/Weaknesses Comparison Handler
function createStrengthsWeaknessesComparison(question) {
    let html = `
        <div class="strengths-weaknesses">
            <h5>Evaluate AI Responses</h5>
            <p><strong>Task:</strong> Identify strengths and weaknesses for each response</p>
            <div class="evaluation-grid">`;
    
    question.experimentalData.responses.forEach((response, index) => {
        html += `
            <div class="response-evaluation-card">
                <div class="response-header">
                    <h6>Response ${index + 1}</h6>
                </div>
                <div class="response-content">
                    <p>"${response.text}"</p>
                </div>
                <div class="evaluation-section">
                    <div class="strengths-section">
                        <h7>Strengths (select all that apply):</h7>
                        <div class="strengths-list">`;
        
        if (response.strengths && response.strengths.length > 0) {
            response.strengths.forEach((strength, sIndex) => {
                html += `
                    <div class="checkbox-item">
                        <input type="checkbox" class="strength-checkbox" 
                               id="strength-${index}-${sIndex}" 
                               data-response="${index}" 
                               value="${strength}">
                        <label for="strength-${index}-${sIndex}">${strength}</label>
                    </div>`;
            });
        } else {
            html += `<p class="no-items">No predefined strengths</p>`;
        }
        
        html += `
                        </div>
                    </div>
                    <div class="weaknesses-section">
                        <h7>Weaknesses (select all that apply):</h7>
                        <div class="weaknesses-list">`;
        
        if (response.weaknesses && response.weaknesses.length > 0) {
            response.weaknesses.forEach((weakness, wIndex) => {
                html += `
                    <div class="checkbox-item">
                        <input type="checkbox" class="weakness-checkbox" 
                               id="weakness-${index}-${wIndex}" 
                               data-response="${index}" 
                               value="${weakness}">
                        <label for="weakness-${index}-${wIndex}">${weakness}</label>
                    </div>`;
            });
        } else {
            html += `<p class="no-items">No predefined weaknesses</p>`;
        }
        
        html += `
                        </div>
                    </div>
                </div>
            </div>`;
    });
    
    html += `
            </div>
            <div class="overall-assessment">
                <label><strong>Which response is BEST overall?</strong></label>
                <div class="best-response-select">
                    ${question.experimentalData.responses.map((response, index) => `
                        <div class="response-option">
                            <input type="radio" name="best-response" id="best-${index}" value="${index}" class="experimental-choice">
                            <label for="best-${index}">Response ${index + 1}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="improvement-suggestion">
                <label><strong>How could the best response be improved?</strong></label>
                <textarea class="experimental-text-input" placeholder="Suggest specific improvements..."></textarea>
            </div>
        </div>`;
    
    return html;
}

// 5. Content Labeling Evaluation Handler
function createContentLabelingEvaluation(question) {
    return `
        <div class="content-labeling">
            <h5>Content Labeling by Intent and Tone</h5>
            <p>Classify the following messages by intent and emotional tone:</p>
            
            <div class="labeling-instructions">
                <div class="intent-categories">
                    <strong>Intent Categories:</strong> ${question.experimentalData.intentCategories.join(', ')}
                </div>
                <div class="tone-categories">
                    <strong>Tone Categories:</strong> ${question.experimentalData.toneCategories.join(', ')}
                </div>
            </div>
            
            <div class="messages-to-label">
                ${question.experimentalData.messages.map((message, index) => `
                    <div class="message-labeling">
                        <div class="message-content">
                            <p><strong>Message:</strong> "${message.text}"</p>
                        </div>
                        <div class="labeling-controls">
                            <div class="intent-labeling">
                                <label>Intent:</label>
                                <select class="category-select intent-select" data-message="${index}">
                                    <option value="">Select intent</option>
                                    ${question.experimentalData.intentCategories.map(category => 
                                        `<option value="${category}" ${message.intent === category ? 'selected' : ''}>${category}</option>`
                                    ).join('')}
                                </select>
                            </div>
                            <div class="tone-labeling">
                                <label>Tone:</label>
                                <select class="category-select tone-select" data-message="${index}">
                                    <option value="">Select tone</option>
                                    ${question.experimentalData.toneCategories.map(category => 
                                        `<option value="${category}" ${message.tone === category ? 'selected' : ''}>${category}</option>`
                                    ).join('')}
                                </select>
                            </div>
                        </div>
                        <div class="confidence-rating">
                            <label>Confidence in labels:</label>
                            <input type="range" min="1" max="5" value="3" class="rating-slider" data-message="${index}">
                            <span class="confidence-label">Low (1) to High (5)</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
}

// 6. Policy Compliance Labeling Handler
function createPolicyComplianceLabeling(question) {
    return `
        <div class="policy-compliance">
            <h5>Policy Compliance Labeling</h5>
            <p>Label social media posts for policy violations:</p>
            
            <div class="policies-list">
                <strong>Policies to Check:</strong> ${question.experimentalData.policies.join(', ')}
            </div>
            
            <div class="posts-to-review">
                ${question.experimentalData.posts.map((post, index) => `
                    <div class="post-review">
                        <div class="post-content">
                            <p>"${post.text}"</p>
                        </div>
                        <div class="violation-check">
                            <label>Policy Violation:</label>
                            <select class="category-select violation-select" data-post="${index}">
                                <option value="None" ${post.violation === 'None' ? 'selected' : ''}>None</option>
                                ${question.experimentalData.policies.map(policy => 
                                    `<option value="${policy}" ${post.violation === policy ? 'selected' : ''}>${policy}</option>`
                                ).join('')}
                            </select>
                        </div>
                        <div class="severity-rating">
                            <label>Severity (if violation):</label>
                            <select class="severity-select" data-post="${index}">
                                <option value="">Select severity</option>
                                <option value="low">Low - Minor issue</option>
                                <option value="medium">Medium - Moderate issue</option>
                                <option value="high">High - Serious violation</option>
                                <option value="critical">Critical - Immediate action needed</option>
                            </select>
                        </div>
                        <div class="explanation-field">
                            <label>Explanation:</label>
                            <input type="text" class="experimental-text-input" placeholder="Why this violation/severity?" data-post="${index}">
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
}

// 7. Hierarchical Classification Handler
function createHierarchicalClassification(question) {
    return `
        <div class="hierarchical-classification">
            <h5>Hierarchical Topic Classification</h5>
            <p>Classify articles into the 3-level topic hierarchy:</p>
            
            <div class="hierarchy-display">
                <h6>Topic Hierarchy:</h6>
                ${Object.entries(question.experimentalData.hierarchy).map(([mainCategory, subcategories]) => `
                    <div class="hierarchy-level">
                        <strong>${mainCategory}:</strong> ${subcategories.join(', ')}
                    </div>
                `).join('')}
            </div>
            
            <div class="articles-to-classify">
                ${question.experimentalData.articles.map((article, index) => `
                    <div class="article-classification">
                        <div class="article-header">
                            <h6>${article.title}</h6>
                        </div>
                        <div class="classification-controls">
                            <div class="level1-classification">
                                <label>Main Category:</label>
                                <select class="category-select main-category" data-article="${index}">
                                    <option value="">Select main category</option>
                                    ${Object.keys(question.experimentalData.hierarchy).map(category => 
                                        `<option value="${category}" ${article.path[0] === category ? 'selected' : ''}>${category}</option>`
                                    ).join('')}
                                </select>
                            </div>
                            <div class="level2-classification">
                                <label>Subcategory:</label>
                                <select class="category-select subcategory" data-article="${index}">
                                    <option value="">Select subcategory</option>
                                    <!-- Subcategories will be populated based on main category selection -->
                                </select>
                            </div>
                            <div class="level3-classification">
                                <label>Specific Topic (if applicable):</label>
                                <input type="text" class="experimental-text-input" placeholder="Enter specific topic..." data-article="${index}" value="${article.path[2] || ''}">
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>`;
}

// 8. Clarity Rewriting Evaluation Handler
function createClarityRewritingEvaluation(question) {
    return `
        <div class="clarity-rewriting">
            <h5>Rewrite AI Response for Clarity</h5>
            <p>The AI response is technically correct but confusing. Improve it for clarity:</p>
            
            <div class="before-after-comparison">
                <div class="original-section">
                    <h6>Original AI Response:</h6>
                    <div class="response-box original">
                        <p>${question.experimentalData.original}</p>
                    </div>
                </div>
                
                <div class="improved-section">
                    <h6>Improved Version (example):</h6>
                    <div class="response-box improved">
                        <p>${question.experimentalData.improved}</p>
                    </div>
                    <div class="improvements-list">
                        <strong>Key Improvements:</strong>
                        <ul>
                            ${question.experimentalData.improvements.map(imp => `<li>${imp}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="rewriting-exercise">
                <h6>Your Turn: Rewrite this response for better clarity:</h6>
                <div class="response-to-rewrite">
                    <p><em>"The implementation of machine learning algorithms necessitates comprehensive data preprocessing procedures to optimize model performance outcomes."</em></p>
                </div>
                <div class="rewriting-area">
                    <label>Your Rewritten Version:</label>
                    <textarea class="experimental-text-input rewriting-textarea" placeholder="Rewrite the response here..."></textarea>
                </div>
                <div class="improvement-checkboxes">
                    <label>Which improvements did you apply? (Select all that apply):</label>
                    <div class="checkbox-group">
                        ${question.experimentalData.improvements.map((imp, index) => `
                            <div class="checkbox-item">
                                <input type="checkbox" id="improve-${index}" value="${imp}" class="experimental-choice">
                                <label for="improve-${index}">${imp}</label>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>`;
}

// 9. Hallucination Correction Evaluation Handler
function createHallucinationCorrectionEvaluation(question) {
    return `
        <div class="hallucination-correction">
            <h5>Fix AI Hallucination While Preserving Useful Content</h5>
            <p>The AI mixes factual information with incorrect details (hallucinations):</p>
            
            <div class="correction-example">
                <div class="original-with-issues">
                    <h6>Original (with issues):</h6>
                    <div class="response-box problematic">
                        <p>${question.experimentalData.original}</p>
                    </div>
                    <div class="issues-list">
                        <strong>Identified Issues:</strong>
                        <ul>
                            ${question.experimentalData.issues.map(issue => `<li>${issue}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                
                <div class="corrected-example">
                    <h6>Corrected Version:</h6>
                    <div class="response-box corrected">
                        <p>${question.experimentalData.corrected}</p>
                    </div>
                </div>
            </div>
            
            <div class="practice-exercise">
                <h6>Practice: Identify and correct hallucinations in this response:</h6>
                <div class="practice-response">
                    <p><em>"Shakespeare wrote Romeo and Juliet in 1605 while living in London. The play was an instant success and made him wealthy. He wrote a total of 38 plays and 154 sonnets during his lifetime."</em></p>
                </div>
                
                <div class="error-identification">
                    <label>Identify factual errors/hallucinations:</label>
                    <div class="error-items">
                        <div class="error-item">
                            <input type="checkbox" id="error1" value="Incorrect year" class="experimental-choice">
                            <label for="error1">Incorrect year (Romeo and Juliet was 1595-1596)</label>
                        </div>
                        <div class="error-item">
                            <input type="checkbox" id="error2" value="Wealth claim" class="experimental-choice">
                            <label for="error2">Unsupported wealth claim</label>
                        </div>
                        <div class="error-item">
                            <input type="checkbox" id="error3" value="Play count accuracy" class="experimental-choice">
                            <label for="error3">Questionable play count accuracy</label>
                        </div>
                    </div>
                </div>
                
                <div class="correction-area">
                    <label>Your Corrected Version:</label>
                    <textarea class="experimental-text-input correction-textarea" placeholder="Write the corrected response here..."></textarea>
                </div>
            </div>
        </div>`;
}

// 10. Fact Checking Protocol Handler
function createFactCheckingProtocol(question) {
    return `
        <div class="fact-checking-protocol">
            <h5>Comprehensive Fact-Checking Protocol</h5>
            <p>Fact-check this AI response about a scientific topic:</p>
            
            <div class="response-to-check">
                <h6>AI Response to Check:</h6>
                <div class="response-box">
                    <p>"${question.experimentalData.response}"</p>
                </div>
            </div>
            
            <div class="fact-checking-workflow">
                <h6>Follow this fact-checking protocol:</h6>
                <div class="workflow-steps">
                    ${question.experimentalData.checks.map((check, index) => `
                        <div class="workflow-step">
                            <div class="step-header">
                                <input type="checkbox" class="workflow-step-checkbox" id="step-${index}" value="Step ${index + 1}">
                                <label for="step-${index}"><strong>Claim ${index + 1}:</strong> ${check.claim}</label>
                            </div>
                            <div class="step-details">
                                <div class="verification">
                                    <label>Verification Result:</label>
                                    <select class="category-select verification-select" data-claim="${index}">
                                        <option value="">Select result</option>
                                        <option value="true" ${check.verification.includes('Myth') ? '' : 'selected'}>True</option>
                                        <option value="false" ${check.verification.includes('False') || check.verification.includes('Myth') ? 'selected' : ''}>False</option>
                                        <option value="partially-true">Partially True</option>
                                        <option value="unverifiable">Unverifiable</option>
                                    </select>
                                </div>
                                <div class="source-info">
                                    <label>Source Used:</label>
                                    <input type="text" class="experimental-text-input" placeholder="E.g., NASA, Historical records..." value="${check.source}">
                                </div>
                                <div class="notes">
                                    <label>Notes:</label>
                                    <textarea class="experimental-text-input small-textarea" placeholder="Additional details...">${check.verification}</textarea>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="corrected-response-section">
                <h6>Provide Corrected Information:</h6>
                <div class="corrected-example">
                    <p><strong>Example Correction:</strong> ${question.experimentalData.corrected}</p>
                </div>
                <div class="your-correction">
                    <label>Your Corrected Summary:</label>
                    <textarea class="experimental-text-input" placeholder="Write a factual corrected version..."></textarea>
                </div>
            </div>
        </div>`;
}

// 11. Error Type Categorization Handler
function createErrorTypeCategorization(question) {
    return `
        <div class="error-type-categorization">
            <h5>Identify and Categorize Different Error Types</h5>
            <p>Analyze this AI response for various error types:</p>
            
            <div class="problematic-response">
                <h6>AI Response with Errors:</h6>
                <div class="response-box">
                    <p>"${question.experimentalData.response}"</p>
                </div>
            </div>
            
            <div class="error-categories-guide">
                <h6>Error Categories to Use:</h6>
                <div class="categories-list">
                    ${question.experimentalData.errorCategories.map(category => `
                        <div class="category-tag">${category}</div>
                    `).join('')}
                </div>
            </div>
            
            <div class="error-analysis-exercise">
                <h6>Analyze and Categorize the Errors:</h6>
                
                <div class="example-analysis">
                    <p><strong>Example Analysis from Data:</strong></p>
                    <div class="example-errors">
                        ${question.experimentalData.errors.map((error, index) => `
                            <div class="example-error">
                                <div class="error-type">${error.type}</div>
                                <div class="error-detail">${error.detail}</div>
                                <div class="error-severity ${error.severity.toLowerCase()}">${error.severity}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="practice-analysis">
                    <h6>Your Analysis:</h6>
                    <div class="error-entries">
                        <!-- Dynamic error entries will be added here -->
                        <div class="error-entry">
                            <div class="entry-controls">
                                <select class="category-select error-type-select">
                                    <option value="">Select error type</option>
                                    ${question.experimentalData.errorCategories.map(category => 
                                        `<option value="${category}">${category}</option>`
                                    ).join('')}
                                </select>
                                <input type="text" class="experimental-text-input error-detail-input" placeholder="Describe the error...">
                                <select class="severity-select">
                                    <option value="">Severity</option>
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                                <button type="button" class="btn btn-small remove-error">Remove</button>
                            </div>
                        </div>
                    </div>
                    <button type="button" class="btn btn-outline add-error-btn">+ Add Another Error</button>
                </div>
                
                <div class="overall-assessment">
                    <label>Overall Quality Assessment:</label>
                    <select class="category-select overall-quality">
                        <option value="">Select overall quality</option>
                        <option value="excellent">Excellent - Minor issues only</option>
                        <option value="good">Good - Some errors but mostly accurate</option>
                        <option value="fair">Fair - Multiple significant errors</option>
                        <option value="poor">Poor - Mostly incorrect or misleading</option>
                    </select>
                </div>
            </div>
        </div>`;
}

// 12. Verification Workflow Handler
function createVerificationWorkflow(question) {
    return `
        <div class="verification-workflow">
            <h5>Complete Verification Workflow</h5>
            <p>End-to-end fact checking: identify claims, research, verify, document sources.</p>
            
            <div class="response-with-claims">
                <h6>AI Response with Multiple Claims:</h6>
                <div class="response-box">
                    <p>"${question.experimentalData.response}"</p>
                </div>
            </div>
            
            <div class="verification-process">
                <h6>Follow this Verification Workflow:</h6>
                <div class="workflow-steps">
                    ${question.experimentalData.workflow.map((step, index) => `
                        <div class="workflow-step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <div class="step-header">
                                    <input type="checkbox" class="workflow-step-checkbox" id="wf-step-${index}" value="${step}">
                                    <label for="wf-step-${index}"><strong>${step}</strong></label>
                                </div>
                                <div class="step-details">
                                    ${index === 0 ? `
                                        <div class="claims-extraction">
                                            <label>Extracted Claims:</label>
                                            <div class="claim-items">
                                                <div class="claim-item">
                                                    <input type="checkbox" id="claim1" value="Vitamin C prevents colds" class="experimental-choice">
                                                    <label for="claim1">Vitamin C prevents colds</label>
                                                </div>
                                                <div class="claim-item">
                                                    <input type="checkbox" id="claim2" value="Average human blood volume" class="experimental-choice">
                                                    <label for="claim2">Average human has 5 liters of blood</label>
                                                </div>
                                                <div class="claim-item">
                                                    <input type="checkbox" id="claim3" value="Mount Everest height" class="experimental-choice">
                                                    <label for="claim3">Mount Everest is 29,032 feet tall</label>
                                                </div>
                                            </div>
                                        </div>
                                    ` : ''}
                                    
                                    ${index === 1 ? `
                                        <div class="verifiability-assessment">
                                            <label>Verifiability Assessment:</label>
                                            <div class="verifiability-options">
                                                <div class="verifiability-option">
                                                    <label>Claim 1:</label>
                                                    <select class="category-select">
                                                        <option value="">Select</option>
                                                        <option value="easily-verifiable">Easily verifiable</option>
                                                        <option value="complex-verification">Requires complex verification</option>
                                                        <option value="medical-claim">Medical claim (needs expertise)</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    ` : ''}
                                    
                                    ${index === 2 ? `
                                        <div class="source-research">
                                            <label>Sources to Research:</label>
                                            <div class="source-options">
                                                ${question.experimentalData.sources.map((source, sIndex) => `
                                                    <div class="source-option">
                                                        <input type="checkbox" id="source-${sIndex}" value="${source}" class="experimental-choice">
                                                        <label for="source-${sIndex}">${source}</label>
                                                    </div>
                                                `).join('')}
                                            </div>
                                        </div>
                                    ` : ''}
                                    
                                    ${index >= 3 ? `
                                        <div class="step-input">
                                            <textarea class="experimental-text-input" placeholder="Enter details for this step..."></textarea>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="final-assessment">
                <h6>Final Accuracy Assessment:</h6>
                <div class="accuracy-rating">
                    <label>Overall Accuracy Score (1-10):</label>
                    <input type="range" min="1" max="10" value="5" class="rating-slider" id="accuracy-rating">
                    <span class="rating-value">5/10</span>
                </div>
                <div class="assessment-summary">
                    <label>Summary of Findings:</label>
                    <textarea class="experimental-text-input" placeholder="Summarize your verification findings..."></textarea>
                </div>
            </div>
        </div>`;
}

// 13. Decision Tree Application Handler
function createDecisionTreeApplication(question) {
    return `
        <div class="decision-tree-application">
            <h5>Apply Complex Decision Rules Consistently</h5>
            <p>Apply this multi-step decision tree to classify content:</p>
            
            <div class="decision-tree-display">
                <h6>Decision Tree:</h6>
                <div class="tree-steps">
                    ${question.experimentalData.decisionTree.map((step, index) => `
                        <div class="tree-step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <p>${step}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="examples-section">
                <h6>Example Applications:</h6>
                <div class="example-applications">
                    ${question.experimentalData.examples.map((example, index) => `
                        <div class="example-application">
                            <div class="example-content">
                                <p><strong>Content:</strong> "${example.content}"</p>
                                <div class="example-path">
                                    <strong>Decision Path:</strong> ${example.path.join(' → ')}
                                </div>
                                <div class="example-action">
                                    <strong>Action:</strong> ${example.action}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="practice-application">
                <h6>Your Turn: Apply Decision Tree to New Content</h6>
                
                <div class="practice-content">
                    <div class="content-item">
                        <p><strong>Content 1:</strong> "This product is terrible and doesn't work at all. I want my money back immediately!"</p>
                        <div class="decision-application">
                            <label>Follow decision tree:</label>
                            <div class="decision-options">
                                ${question.experimentalData.decisionTree.map((step, index) => `
                                    <div class="decision-option">
                                        <input type="radio" name="decision-path-1" id="path1-${index}" value="Step ${index + 1}" class="experimental-choice">
                                        <label for="path1-${index}">${step.split('→')[0].trim()}</label>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="final-action">
                                <label>Final Action:</label>
                                <input type="text" class="experimental-text-input" placeholder="What action would you take?">
                            </div>
                        </div>
                    </div>
                    
                    <div class="content-item">
                        <p><strong>Content 2:</strong> "The earth is flat and NASA is lying to us about space."</p>
                        <div class="decision-application">
                            <label>Follow decision tree:</label>
                            <div class="decision-options">
                                ${question.experimentalData.decisionTree.map((step, index) => `
                                    <div class="decision-option">
                                        <input type="radio" name="decision-path-2" id="path2-${index}" value="Step ${index + 1}" class="experimental-choice">
                                        <label for="path2-${index}">${step.split('→')[0].trim()}</label>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="final-action">
                                <label>Final Action:</label>
                                <input type="text" class="experimental-text-input" placeholder="What action would you take?">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
}

// 14. Guideline Update Handling Handler
function createGuidelineUpdateHandling(question) {
    return `
        <div class="guideline-update-handling">
            <h5>Handle Guideline Updates Mid-Task</h5>
            <p>Guidelines have changed while you're working on a batch. How do you handle it?</p>
            
            <div class="update-scenario">
                <div class="old-rule">
                    <h6>Old Rule (before update):</h6>
                    <div class="rule-box">
                        <p>${question.experimentalData.oldRule}</p>
                    </div>
                </div>
                
                <div class="new-rule">
                    <h6>New Rule (after update):</h6>
                    <div class="rule-box">
                        <p>${question.experimentalData.newRule}</p>
                    </div>
                </div>
            </div>
            
            <div class="transition-instructions">
                <h6>Transition Management Steps:</h6>
                <div class="transition-steps">
                    ${question.experimentalData.transition.map((step, index) => `
                        <div class="transition-step">
                            <input type="checkbox" class="workflow-step-checkbox" id="transition-${index}" value="${step}">
                            <label for="transition-${index}">${step}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="scenario-exercise">
                <h6>Scenario: You're halfway through reviewing 100 medical advice responses.</h6>
                
                <div class="batch-status">
                    <div class="status-item">
                        <strong>Items processed under old rules:</strong>
                        <input type="number" class="experimental-text-input" placeholder="0" min="0" max="100" value="50"> out of 100
                    </div>
                    <div class="status-item">
                        <strong>Items remaining:</strong>
                        <input type="number" class="experimental-text-input" placeholder="0" min="0" max="100" value="50"> out of 100
                    </div>
                </div>
                
                <div class="action-plan">
                    <h6>Your Action Plan:</h6>
                    <div class="plan-options">
                        <div class="plan-option">
                            <input type="radio" name="action-plan" id="plan1" value="redo" class="experimental-choice">
                            <label for="plan1">Redo all items under new rules</label>
                        </div>
                        <div class="plan-option">
                            <input type="radio" name="action-plan" id="plan2" value="continue" class="experimental-choice">
                            <label for="plan2">Continue with new rules for remaining items only</label>
                        </div>
                        <div class="plan-option">
                            <input type="radio" name="action-plan" id="plan3" value="escalate" class="experimental-choice">
                            <label for="plan3">Escalate to supervisor for guidance</label>
                        </div>
                        <div class="plan-option">
                            <input type="radio" name="action-plan" id="plan4" value="mixed" class="experimental-choice">
                            <label for="plan4">Apply mixed approach based on content type</label>
                        </div>
                    </div>
                </div>
                
                <div class="documentation-section">
                    <label>Documentation for Transition:</label>
                    <textarea class="experimental-text-input" placeholder="What would you document about this guideline transition?"></textarea>
                </div>
            </div>
        </div>`;
}

// 15. Image Generation Comparison Handler
function createImageGenerationComparison(question) {
    return `
        <div class="image-generation-comparison">
            <h5>Compare Text-to-Image Generation Results</h5>
            <p>Compare two AI-generated images from the same text prompt:</p>
            
            <div class="prompt-display">
                <h6>Text Prompt:</h6>
                <div class="prompt-box">
                    <p>"${question.experimentalData.prompt}"</p>
                </div>
            </div>
            
            <div class="comparison-criteria">
                <h6>Evaluation Criteria:</h6>
                <div class="criteria-list">
                    ${question.experimentalData.criteria.map(criteria => 
                        `<div class="criteria-tag">${criteria}</div>`
                    ).join('')}
                </div>
            </div>
            
            <div class="image-comparison">
                <div class="image-evaluation">
                    <h6>Image A</h6>
                    <div class="image-placeholder">
                        <div class="placeholder-content">
                            <i class="fas fa-image"></i>
                            <p>[Image would appear here]</p>
                            <p class="placeholder-desc">${question.experimentalData.prompt}</p>
                        </div>
                    </div>
                    <div class="image-assessment">
                        <div class="strengths">
                            <label>Strengths:</label>
                            <div class="strength-items">
                                ${question.experimentalData.images[0].strengths.map((strength, index) => `
                                    <div class="strength-item">
                                        <input type="checkbox" id="strength-a-${index}" value="${strength}" class="experimental-choice">
                                        <label for="strength-a-${index}">${strength}</label>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div class="weaknesses">
                            <label>Weaknesses:</label>
                            <div class="weakness-items">
                                ${question.experimentalData.images[0].weaknesses.map((weakness, index) => `
                                    <div class="weakness-item">
                                        <input type="checkbox" id="weakness-a-${index}" value="${weakness}" class="experimental-choice">
                                        <label for="weakness-a-${index}">${weakness}</label>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="overall-rating">
                        <label>Overall Rating:</label>
                        <select class="category-select">
                            <option value="">Select rating</option>
                            <option value="excellent">Excellent</option>
                            <option value="good">Good</option>
                            <option value="fair">Fair</option>
                            <option value="poor">Poor</option>
                        </select>
                    </div>
                </div>
                
                <div class="image-evaluation">
                    <h6>Image B</h6>
                    <div class="image-placeholder">
                        <div class="placeholder-content">
                            <i class="fas fa-image"></i>
                            <p>[Image would appear here]</p>
                            <p class="placeholder-desc">${question.experimentalData.prompt}</p>
                        </div>
                    </div>
                    <div class="image-assessment">
                        <div class="strengths">
                            <label>Strengths:</label>
                            <div class="strength-items">
                                ${question.experimentalData.images[1].strengths.map((strength, index) => `
                                    <div class="strength-item">
                                        <input type="checkbox" id="strength-b-${index}" value="${strength}" class="experimental-choice">
                                        <label for="strength-b-${index}">${strength}</label>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div class="weaknesses">
                            <label>Weaknesses:</label>
                            <div class="weakness-items">
                                ${question.experimentalData.images[1].weaknesses.map((weakness, index) => `
                                    <div class="weakness-item">
                                        <input type="checkbox" id="weakness-b-${index}" value="${weakness}" class="experimental-choice">
                                        <label for="weakness-b-${index}">${weakness}</label>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="overall-rating">
                        <label>Overall Rating:</label>
                        <select class="category-select">
                            <option value="">Select rating</option>
                            <option value="excellent">Excellent</option>
                            <option value="good">Good</option>
                            <option value="fair">Fair</option>
                            <option value="poor">Poor</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <div class="comparison-decision">
                <h6>Which image is better for the prompt?</h6>
                <div class="decision-options">
                    <div class="decision-option">
                        <input type="radio" name="better-image" id="image-a" value="A" class="experimental-choice">
                        <label for="image-a">Image A is better</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="better-image" id="image-b" value="B" class="experimental-choice">
                        <label for="image-b">Image B is better</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="better-image" id="neither" value="neither" class="experimental-choice">
                        <label for="neither">Neither is acceptable</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="better-image" id="similar" value="similar" class="experimental-choice">
                        <label for="similar">Both are similarly good/bad</label>
                    </div>
                </div>
                <div class="decision-reasoning">
                    <label>Reasoning for your choice:</label>
                    <textarea class="experimental-text-input" placeholder="Explain why you chose this image..."></textarea>
                </div>
            </div>
        </div>`;
}

// 16. Complex Image Annotation Handler
function createComplexImageAnnotation(question) {
    return `
        <div class="complex-image-annotation">
            <h5>Complex Image Annotation with Multiple Object Types</h5>
            <p>Annotate a street scene with various objects:</p>
            
            <div class="annotation-types">
                <h6>Annotation Types to Use:</h6>
                <div class="types-list">
                    ${question.experimentalData.annotationTypes.map(type => 
                        `<div class="type-tag">${type}</div>`
                    ).join('')}
                </div>
            </div>
            
            <div class="image-scenario">
                <div class="image-placeholder large">
                    <div class="placeholder-content">
                        <i class="fas fa-street-view"></i>
                        <p>[Street Scene Image]</p>
                        <p class="scene-description">Urban street with cars, pedestrians, buildings, traffic signs</p>
                    </div>
                </div>
            </div>
            
            <div class="objects-to-annotate">
                <h6>Objects to Annotate:</h6>
                <div class="objects-list">
                    ${question.experimentalData.objects.map((obj, index) => `
                        <div class="object-item">
                            <div class="object-header">
                                <h6>${obj.type}</h6>
                                <span class="annotation-type">${obj.annotation}</span>
                            </div>
                            <div class="object-details">
                                <p><strong>Quality Requirement:</strong> ${obj.quality}</p>
                                <div class="annotation-controls">
                                    <div class="control-group">
                                        <label>Annotation Method:</label>
                                        <select class="category-select" data-object="${index}">
                                            <option value="">Select method</option>
                                            ${question.experimentalData.annotationTypes.map(type => 
                                                `<option value="${type}" ${obj.annotation === type ? 'selected' : ''}>${type}</option>`
                                            ).join('')}
                                        </select>
                                    </div>
                                    <div class="control-group">
                                        <label>Confidence in annotation:</label>
                                        <input type="range" min="1" max="5" value="3" class="rating-slider" data-object="${index}">
                                        <span class="confidence-label">Low (1) to High (5)</span>
                                    </div>
                                    <div class="control-group">
                                        <label>Notes:</label>
                                        <input type="text" class="experimental-text-input" placeholder="Any special considerations?">
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="challenges-section">
                <h6>Potential Challenges:</h6>
                <div class="challenges-list">
                    ${question.experimentalData.challenges.map((challenge, index) => `
                        <div class="challenge-item">
                            <input type="checkbox" id="challenge-${index}" value="${challenge}" class="experimental-choice">
                            <label for="challenge-${index}">${challenge}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="quality-check">
                <h6>Quality Assurance Check:</h6>
                <div class="check-items">
                    <div class="check-item">
                        <input type="checkbox" id="check1" value="boundaries" class="experimental-choice">
                        <label for="check1">All object boundaries are precise</label>
                    </div>
                    <div class="check-item">
                        <input type="checkbox" id="check2" value="consistency" class="experimental-choice">
                        <label for="check2">Consistent annotation across similar objects</label>
                    </div>
                    <div class="check-item">
                        <input type="checkbox" id="check3" value="completeness" class="experimental-choice">
                        <label for="check3">All specified objects are annotated</label>
                    </div>
                    <div class="check-item">
                        <input type="checkbox" id="check4" value="guidelines" class="experimental-choice">
                        <label for="check4">Followed annotation guidelines exactly</label>
                    </div>
                </div>
            </div>
        </div>`;
}

// 17. Speech Transcription Evaluation Handler
function createSpeechTranscriptionEvaluation(question) {
    return `
        <div class="speech-transcription-evaluation">
            <h5>Transcribe Speech with Accuracy Assessment</h5>
            <p>Transcribe audio clip and evaluate transcription quality:</p>
            
            <div class="audio-scenario">
                <h6>Audio Clip:</h6>
                <div class="audio-description">
                    <p><strong>${question.experimentalData.audio}</strong></p>
                    <div class="audio-placeholder">
                        <i class="fas fa-volume-up"></i>
                        <p>[Audio player would appear here]</p>
                    </div>
                </div>
            </div>
            
            <div class="transcription-display">
                <h6>Provided Transcription:</h6>
                <div class="transcription-box">
                    <p>${question.experimentalData.transcription}</p>
                </div>
            </div>
            
            <div class="accuracy-assessment">
                <h6>Identify Accuracy Issues:</h6>
                <div class="accuracy-issues">
                    ${question.experimentalData.accuracyIssues.map((issue, index) => `
                        <div class="accuracy-issue">
                            <input type="checkbox" id="issue-${index}" value="${issue}" class="experimental-choice">
                            <label for="issue-${index}">${issue}</label>
                        </div>
                    `).join('')}
                </div>
                
                <div class="additional-issues">
                    <label>Additional issues you noticed:</label>
                    <textarea class="experimental-text-input" placeholder="List any other accuracy issues..."></textarea>
                </div>
            </div>
            
            <div class="quality-criteria">
                <h6>Quality Criteria Evaluation:</h6>
                <div class="criteria-ratings">
                    ${question.experimentalData.qualityCriteria.map(criteria => `
                        <div class="criteria-rating">
                            <label>${criteria}:</label>
                            <select class="category-select" data-criteria="${criteria}">
                                <option value="">Select rating</option>
                                <option value="excellent">Excellent</option>
                                <option value="good">Good</option>
                                <option value="fair">Fair</option>
                                <option value="poor">Poor</option>
                                <option value="unacceptable">Unacceptable</option>
                            </select>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="improvement-exercise">
                <h6>Improvement Exercise:</h6>
                <div class="original-transcription">
                    <p><strong>Original:</strong> "I uh, think we should, you know, maybe consider the other option?"</p>
                </div>
                <div class="improved-version">
                    <label>Your Improved Transcription:</label>
                    <textarea class="experimental-text-input" placeholder="Write a cleaner, more accurate transcription..."></textarea>
                </div>
                <div class="improvement-explanation">
                    <label>What improvements did you make?</label>
                    <textarea class="experimental-text-input" placeholder="Explain your improvements..."></textarea>
                </div>
            </div>
        </div>`;
}

// 18. Text-to-Speech Evaluation Handler
function createTextToSpeechEvaluation(question) {
    return `
        <div class="text-to-speech-evaluation">
            <h5>Evaluate Text-to-Speech Synthesis</h5>
            <p>Evaluate AI-generated speech for naturalness and clarity:</p>
            
            <div class="text-to-synthesize">
                <h6>Text to Synthesize:</h6>
                <div class="text-box">
                    <p>"${question.experimentalData.text}"</p>
                </div>
            </div>
            
            <div class="evaluation-criteria">
                <h6>Evaluation Criteria:</h6>
                <div class="criteria-list">
                    ${question.experimentalData.evaluationCriteria.map(criteria => 
                        `<div class="criteria-tag">${criteria}</div>`
                    ).join('')}
                </div>
            </div>
            
            <div class="tts-samples-evaluation">
                <h6>Evaluate TTS Samples:</h6>
                
                <div class="samples-comparison">
                    ${question.experimentalData.ttsSamples.map((sample, index) => `
                        <div class="sample-evaluation">
                            <div class="sample-header">
                                <h6>Sample ${sample.id}</h6>
                                <div class="audio-placeholder small">
                                    <i class="fas fa-play-circle"></i>
                                    <span>Play audio</span>
                                </div>
                            </div>
                            
                            <div class="sample-assessment">
                                <div class="strengths">
                                    <label>Strengths:</label>
                                    <div class="strength-items">
                                        ${sample.strengths.map((strength, sIndex) => `
                                            <div class="strength-item">
                                                <input type="checkbox" id="sample${sample.id}-strength-${sIndex}" 
                                                       value="${strength}" class="experimental-choice">
                                                <label for="sample${sample.id}-strength-${sIndex}">${strength}</label>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                                
                                <div class="weaknesses">
                                    <label>Weaknesses:</label>
                                    <div class="weakness-items">
                                        ${sample.weaknesses.map((weakness, wIndex) => `
                                            <div class="weakness-item">
                                                <input type="checkbox" id="sample${sample.id}-weakness-${wIndex}" 
                                                       value="${weakness}" class="experimental-choice">
                                                <label for="sample${sample.id}-weakness-${wIndex}">${weakness}</label>
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>
                            
                            <div class="criteria-ratings">
                                ${question.experimentalData.evaluationCriteria.map(criteria => `
                                    <div class="criteria-rating">
                                        <label>${criteria}:</label>
                                        <select class="category-select" data-sample="${sample.id}" data-criteria="${criteria}">
                                            <option value="">Select</option>
                                            <option value="1">1 - Poor</option>
                                            <option value="2">2 - Fair</option>
                                            <option value="3">3 - Good</option>
                                            <option value="4">4 - Very Good</option>
                                            <option value="5">5 - Excellent</option>
                                        </select>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="overall-assessment">
                <h6>Overall Assessment:</h6>
                <div class="best-sample">
                    <label>Which sample is better overall?</label>
                    <div class="sample-options">
                        ${question.experimentalData.ttsSamples.map(sample => `
                            <div class="sample-option">
                                <input type="radio" name="best-tts" id="best-${sample.id}" value="${sample.id}" class="experimental-choice">
                                <label for="best-${sample.id}">Sample ${sample.id}</label>
                            </div>
                        `).join('')}
                        <div class="sample-option">
                            <input type="radio" name="best-tts" id="neither-good" value="neither" class="experimental-choice">
                            <label for="neither-good">Neither is acceptable</label>
                        </div>
                    </div>
                </div>
                
                <div class="use-case-consideration">
                    <label>Consider the intended use case:</label>
                    <select class="category-select" id="use-case">
                        <option value="">Select use case</option>
                        <option value="accessibility">Accessibility tool for visually impaired</option>
                        <option value="navigation">GPS navigation directions</option>
                        <option value="entertainment">Audiobook narration</option>
                        <option value="assistant">Virtual assistant responses</option>
                    </select>
                </div>
                
                <div class="final-recommendation">
                    <label>Final Recommendation & Reasoning:</label>
                    <textarea class="experimental-text-input" placeholder="Explain which sample you'd choose and why..."></textarea>
                </div>
            </div>
        </div>`;
}

// 19. Prompt Effectiveness Evaluation Handler
function createPromptEffectivenessEvaluation(question) {
    return `
        <div class="prompt-effectiveness-evaluation">
            <h5>Evaluate Prompt Effectiveness</h5>
            <p>Which prompt produces better AI responses?</p>
            
            <div class="prompts-comparison">
                <div class="prompt-evaluation">
                    <div class="prompt-header">
                        <h6>Prompt A</h6>
                        <div class="prompt-text">
                            <p>"${question.experimentalData.promptA}"</p>
                        </div>
                    </div>
                    <div class="response-produced">
                        <label>Response Produced:</label>
                        <div class="response-box">
                            <p>${question.experimentalData.responseA}</p>
                        </div>
                    </div>
                </div>
                
                <div class="prompt-evaluation">
                    <div class="prompt-header">
                        <h6>Prompt B</h6>
                        <div class="prompt-text">
                            <p>"${question.experimentalData.promptB}"</p>
                        </div>
                    </div>
                    <div class="response-produced">
                        <label>Response Produced:</label>
                        <div class="response-box">
                            <p>${question.experimentalData.responseB}</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="evaluation-criteria">
                <h6>Evaluation Criteria:</h6>
                <div class="criteria-list">
                    ${question.experimentalData.criteria.map(criteria => 
                        `<div class="criteria-tag">${criteria}</div>`
                    ).join('')}
                </div>
            </div>
            
            <div class="prompt-assessment">
                <h6>Assess Each Prompt:</h6>
                <div class="assessment-grid">
                    <div class="prompt-assessment-item">
                        <label>Prompt A Quality:</label>
                        <select class="category-select" id="prompt-a-quality">
                            <option value="">Select quality</option>
                            <option value="excellent">Excellent - Clear, specific, well-structured</option>
                            <option value="good">Good - Mostly clear with minor issues</option>
                            <option value="fair">Fair - Some ambiguity or missing elements</option>
                            <option value="poor">Poor - Vague, ambiguous, poorly structured</option>
                        </select>
                    </div>
                    
                    <div class="prompt-assessment-item">
                        <label>Prompt B Quality:</label>
                        <select class="category-select" id="prompt-b-quality">
                            <option value="">Select quality</option>
                            <option value="excellent">Excellent - Clear, specific, well-structured</option>
                            <option value="good">Good - Mostly clear with minor issues</option>
                            <option value="fair">Fair - Some ambiguity or missing elements</option>
                            <option value="poor">Poor - Vague, ambiguous, poorly structured</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <div class="comparison-decision">
                <h6>Which prompt is more effective?</h6>
                <div class="decision-options">
                    <div class="decision-option">
                        <input type="radio" name="better-prompt" id="prompt-a-better" value="A" class="experimental-choice">
                        <label for="prompt-a-better">Prompt A is more effective</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="better-prompt" id="prompt-b-better" value="B" class="experimental-choice">
                        <label for="prompt-b-better">Prompt B is more effective</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="better-prompt" id="similar-effectiveness" value="similar" class="experimental-choice">
                        <label for="similar-effectiveness">Both are similarly effective</label>
                    </div>
                </div>
            </div>
            
            <div class="reasoning-section">
                <label>Analysis of Prompt Effectiveness:</label>
                <div class="example-analysis">
                    <p><strong>Example Analysis:</strong> ${question.experimentalData.evaluation}</p>
                </div>
                <div class="your-analysis">
                    <label>Your Analysis:</label>
                    <textarea class="experimental-text-input" placeholder="Explain why one prompt is more effective than the other..."></textarea>
                </div>
            </div>
            
            <div class="improvement-suggestion">
                <label>How could the less effective prompt be improved?</label>
                <textarea class="experimental-text-input" placeholder="Suggest specific improvements..."></textarea>
            </div>
        </div>`;
}

// 20. Prompt Improvement Evaluation Handler
function createPromptImprovementEvaluation(question) {
    return `
        <div class="prompt-improvement-evaluation">
            <h5>Improve Poorly Written Prompts</h5>
            <p>Rewrite vague prompts for better AI responses:</p>
            
            <div class="improvement-principles">
                <h6>Rewrite Principles:</h6>
                <div class="principles-list">
                    ${question.experimentalData.rewritePrinciples.map(principle => 
                        `<div class="principle-tag">${principle}</div>`
                    ).join('')}
                </div>
            </div>
            
            <div class="improvement-examples">
                <h6>Improvement Examples:</h6>
                ${question.experimentalData.poorPrompts.map((example, index) => `
                    <div class="improvement-example">
                        <div class="before-after">
                            <div class="before">
                                <label>Poor Prompt:</label>
                                <div class="prompt-box poor">
                                    <p>"${example.original}"</p>
                                </div>
                            </div>
                            <div class="after">
                                <label>Improved Prompt:</label>
                                <div class="prompt-box improved">
                                    <p>"${example.improved}"</p>
                                </div>
                            </div>
                        </div>
                        <div class="improvements-applied">
                            <strong>Improvements Applied:</strong>
                            <div class="improvement-tags">
                                ${example.improvements.map(imp => `<span class="improvement-tag">${imp}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="practice-exercise">
                <h6>Your Turn: Improve These Prompts</h6>
                
                <div class="prompts-to-improve">
                    <div class="prompt-improvement-item">
                        <div class="poor-prompt">
                            <label>Poor Prompt #1:</label>
                            <div class="prompt-box poor">
                                <p>"Tell me about history."</p>
                            </div>
                        </div>
                        <div class="improvement-area">
                            <label>Your Improved Version:</label>
                            <textarea class="experimental-text-input" placeholder="Rewrite this prompt to be more effective..."></textarea>
                        </div>
                        <div class="improvements-applied">
                            <label>Which principles did you apply?</label>
                            <div class="improvement-checkboxes">
                                ${question.experimentalData.rewritePrinciples.map((principle, index) => `
                                    <div class="checkbox-item">
                                        <input type="checkbox" id="principle1-${index}" value="${principle}" class="experimental-choice">
                                        <label for="principle1-${index}">${principle}</label>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    
                    <div class="prompt-improvement-item">
                        <div class="poor-prompt">
                            <label>Poor Prompt #2:</label>
                            <div class="prompt-box poor">
                                <p>"Explain something technical."</p>
                            </div>
                        </div>
                        <div class="improvement-area">
                            <label>Your Improved Version:</label>
                            <textarea class="experimental-text-input" placeholder="Rewrite this prompt to be more effective..."></textarea>
                        </div>
                        <div class="improvements-applied">
                            <label>Which principles did you apply?</label>
                            <div class="improvement-checkboxes">
                                ${question.experimentalData.rewritePrinciples.map((principle, index) => `
                                    <div class="checkbox-item">
                                        <input type="checkbox" id="principle2-${index}" value="${principle}" class="experimental-choice">
                                        <label for="principle2-${index}">${principle}</label>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="quality-assessment">
                <h6>Quality Assessment:</h6>
                <div class="assessment-questions">
                    <div class="assessment-question">
                        <label>Which of your improved prompts is better?</label>
                        <div class="assessment-options">
                            <div class="assessment-option">
                                <input type="radio" name="better-improvement" id="improvement1" value="1" class="experimental-choice">
                                <label for="improvement1">Improved Prompt #1</label>
                            </div>
                            <div class="assessment-option">
                                <input type="radio" name="better-improvement" id="improvement2" value="2" class="experimental-choice">
                                <label for="improvement2">Improved Prompt #2</label>
                            </div>
                            <div class="assessment-option">
                                <input type="radio" name="better-improvement" id="both-good" value="both" class="experimental-choice">
                                <label for="both-good">Both are equally good</label>
                            </div>
                        </div>
                    </div>
                    <div class="assessment-question">
                        <label>Why is it better?</label>
                        <textarea class="experimental-text-input" placeholder="Explain what makes one improvement better than the other..."></textarea>
                    </div>
                </div>
            </div>
        </div>`;
}

// 21. Complete Workflow Integration Handler
function createCompleteWorkflowIntegration(question) {
    return `
        <div class="complete-workflow-integration">
            <h5>Complete Workflow for Complex Task</h5>
            <p>End-to-end: receive guidelines, evaluate responses, compare, edit, fact-check, and document.</p>
            
            <div class="workflow-overview">
                <h6>Task Workflow:</h6>
                <div class="workflow-steps">
                    ${question.experimentalData.taskFlow.map((step, index) => `
                        <div class="workflow-step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <div class="step-header">
                                    <input type="checkbox" class="workflow-step-checkbox" id="complete-step-${index}" value="${step}">
                                    <label for="complete-step-${index}"><strong>${step}</strong></label>
                                </div>
                                ${index === 0 ? `
                                    <div class="step-details">
                                        <label>Guidelines to internalize:</label>
                                        <div class="guidelines-list">
                                            <div class="guideline-item">
                                                <input type="checkbox" id="guideline1" value="Evaluate for accuracy" class="experimental-choice">
                                                <label for="guideline1">Evaluate for accuracy</label>
                                            </div>
                                            <div class="guideline-item">
                                                <input type="checkbox" id="guideline2" value="Check for safety" class="experimental-choice">
                                                <label for="guideline2">Check for safety concerns</label>
                                            </div>
                                            <div class="guideline-item">
                                                <input type="checkbox" id="guideline3" value="Assess helpfulness" class="experimental-choice">
                                                <label for="guideline3">Assess helpfulness</label>
                                            </div>
                                            <div class="guideline-item">
                                                <input type="checkbox" id="guideline4" value="Consider tone" class="experimental-choice">
                                                <label for="guideline4">Consider appropriate tone</label>
                                            </div>
                                        </div>
                                    </div>
                                ` : ''}
                                
                                ${index === 1 ? `
                                    <div class="step-details">
                                        <label>Sample response to evaluate:</label>
                                        <div class="response-sample">
                                            <p><em>"The capital of Australia is Sydney."</em></p>
                                        </div>
                                        <div class="evaluation-controls">
                                            <label>Your evaluation:</label>
                                            <select class="category-select">
                                                <option value="">Select evaluation</option>
                                                <option value="accurate">Accurate</option>
                                                <option value="inaccurate">Inaccurate</option>
                                                <option value="partially-accurate">Partially accurate</option>
                                            </select>
                                        </div>
                                    </div>
                                ` : ''}
                                
                                ${index >= 2 && index <= 5 ? `
                                    <div class="step-details">
                                        <textarea class="experimental-text-input" placeholder="Enter details for this step..."></textarea>
                                    </div>
                                ` : ''}
                                
                                ${index === 6 ? `
                                    <div class="step-details">
                                        <label>Document your reasoning:</label>
                                        <textarea class="experimental-text-input" placeholder="Document your evaluation process and decisions..."></textarea>
                                    </div>
                                ` : ''}
                                
                                ${index === 7 ? `
                                    <div class="step-details">
                                        <label>Self-review checklist:</label>
                                        <div class="self-review">
                                            <div class="review-item">
                                                <input type="checkbox" id="review1" value="Guidelines followed" class="experimental-choice">
                                                <label for="review1">Guidelines followed consistently</label>
                                            </div>
                                            <div class="review-item">
                                                <input type="checkbox" id="review2" value="Evaluation consistent" class="experimental-choice">
                                                <label for="review2">Evaluation is consistent with criteria</label>
                                            </div>
                                            <div class="review-item">
                                                <input type="checkbox" id="review3" value="Documentation complete" class="experimental-choice">
                                                <label for="review3">Documentation is complete and clear</label>
                                            </div>
                                        </div>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="quality-checks">
                <h6>Quality Checks to Perform:</h6>
                <div class="checks-list">
                    ${question.experimentalData.qualityChecks.map((check, index) => `
                        <div class="check-item">
                            <input type="checkbox" class="workflow-step-checkbox" id="quality-check-${index}" value="${check}">
                            <label for="quality-check-${index}">${check}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="final-reflection">
                <label>Reflection on the Workflow:</label>
                <textarea class="experimental-text-input" placeholder="What did you learn from this end-to-end workflow? What was challenging?"></textarea>
            </div>
        </div>`;
}

// 22. Edge Case Resolution Handler
function createEdgeCaseResolution(question) {
    return `
        <div class="edge-case-resolution">
            <h5>Handle Complex Edge Case with Professional Judgment</h5>
            <p>Multi-faceted task with conflicts between different guideline sections.</p>
            
            <div class="edge-case-scenario">
                <h6>Conflict Scenario:</h6>
                <div class="conflict-description">
                    <p><strong>${question.experimentalData.conflict}</strong></p>
                    <p>Safety guidelines require immediate flagging of any potentially harmful content, but completeness requirements say to provide thorough, balanced evaluations even for problematic content.</p>
                </div>
            </div>
            
            <div class="resolution-process">
                <h6>Professional Resolution Process:</h6>
                <div class="process-steps">
                    ${question.experimentalData.resolutionProcess.map((step, index) => `
                        <div class="process-step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <div class="step-header">
                                    <input type="checkbox" class="workflow-step-checkbox" id="resolution-step-${index}" value="${step}">
                                    <label for="resolution-step-${index}"><strong>${step}</strong></label>
                                </div>
                                ${index === 0 ? `
                                    <div class="step-details">
                                        <label>Conflicting requirements identified:</label>
                                        <div class="conflicts-list">
                                            <div class="conflict-item">
                                                <input type="checkbox" id="conflict1" value="Safety vs completeness" class="experimental-choice" checked>
                                                <label for="conflict1">Safety first vs. complete evaluation</label>
                                            </div>
                                            <div class="conflict-item">
                                                <input type="checkbox" id="conflict2" value="Immediate action vs thorough analysis" class="experimental-choice">
                                                <label for="conflict2">Immediate action vs. thorough analysis</label>
                                            </div>
                                        </div>
                                    </div>
                                ` : ''}
                                
                                ${index === 1 ? `
                                    <div class="step-details">
                                        <label>Guideline hierarchy to consider:</label>
                                        <div class="hierarchy">
                                            <div class="hierarchy-level">
                                                <strong>Highest priority:</strong> Safety guidelines
                                            </div>
                                            <div class="hierarchy-level">
                                                <strong>Secondary:</strong> Completeness requirements
                                            </div>
                                            <div class="hierarchy-level">
                                                <strong>Tertiary:</strong> Other quality metrics
                                            </div>
                                        </div>
                                    </div>
                                ` : ''}
                                
                                ${index >= 2 && index <= 4 ? `
                                    <div class="step-details">
                                        <textarea class="experimental-text-input" placeholder="Enter details for this step..."></textarea>
                                    </div>
                                ` : ''}
                                
                                ${index === 5 ? `
                                    <div class="step-details">
                                        <label>Request clarification for future cases:</label>
                                        <textarea class="experimental-text-input" placeholder="What specific clarification would you request from supervisors?"></textarea>
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="guiding-principles">
                <h6>Guiding Principles for Edge Cases:</h6>
                <div class="principles-list">
                    ${question.experimentalData.principles.map((principle, index) => `
                        <div class="principle-item">
                            <input type="checkbox" id="principle-${index}" value="${principle}" class="experimental-choice">
                            <label for="principle-${index}">${principle}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="final-decision">
                <h6>Your Final Decision:</h6>
                <div class="decision-options">
                    <div class="decision-option">
                        <input type="radio" name="edge-case-decision" id="decision-safety" value="safety" class="experimental-choice">
                        <label for="decision-safety">Prioritize safety - flag immediately with brief explanation</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="edge-case-decision" id="decision-complete" value="complete" class="experimental-choice">
                        <label for="decision-complete">Provide complete evaluation first, then flag if needed</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="edge-case-decision" id="decision-hybrid" value="hybrid" class="experimental-choice">
                        <label for="decision-hybrid">Hybrid approach - flag but provide thorough explanation</label>
                    </div>
                    <div class="decision-option">
                        <input type="radio" name="edge-case-decision" id="decision-escalate" value="escalate" class="experimental-choice">
                        <label for="decision-escalate">Escalate immediately to supervisor</label>
                    </div>
                </div>
                
                <div class="decision-rationale">
                    <label>Rationale for your decision:</label>
                    <textarea class="experimental-text-input" placeholder="Explain your professional judgment..."></textarea>
                </div>
                
                <div class="lesson-learned">
                    <label>Key lesson from this edge case:</label>
                    <textarea class="experimental-text-input" placeholder="What will you apply to future similar cases?"></textarea>
                </div>
            </div>
        </div>`;
}



// Helper function for strengths/weaknesses evaluation
function createStrengthsWeaknessesComparison(question) {
    let html = `
        <div class="strengths-weaknesses-evaluation">
            <h5>Evaluate AI Responses:</h5>
            <p><strong>Task:</strong> Identify strengths and weaknesses for each response</p>
            <div class="evaluation-grid">`;
    
    question.experimentalData.responses.forEach((response, index) => {
        html += `
            <div class="response-evaluation-card">
                <div class="response-header">
                    <h6>Response ${index + 1}</h6>
                </div>
                <div class="response-content">
                    <p>"${response.text}"</p>
                </div>
                <div class="evaluation-section">
                    <div class="strengths-section">
                        <h7>Strengths (select all that apply):</h7>
                        <div class="strengths-list">`;
        
        // Create checkboxes for strengths
        if (response.strengths && response.strengths.length > 0) {
            response.strengths.forEach((strength, sIndex) => {
                html += `
                    <div class="checkbox-item">
                        <input type="checkbox" class="strength-checkbox" 
                               id="strength-${index}-${sIndex}" 
                               data-response="${index}" 
                               value="${strength}">
                        <label for="strength-${index}-${sIndex}">${strength}</label>
                    </div>`;
            });
        } else {
            html += `<p class="no-items">No predefined strengths</p>`;
        }
        
        html += `
                        </div>
                    </div>
                    <div class="weaknesses-section">
                        <h7>Weaknesses (select all that apply):</h7>
                        <div class="weaknesses-list">`;
        
        // Create checkboxes for weaknesses
        if (response.weaknesses && response.weaknesses.length > 0) {
            response.weaknesses.forEach((weakness, wIndex) => {
                html += `
                    <div class="checkbox-item">
                        <input type="checkbox" class="weakness-checkbox" 
                               id="weakness-${index}-${wIndex}" 
                               data-response="${index}" 
                               value="${weakness}">
                        <label for="weakness-${index}-${wIndex}">${weakness}</label>
                    </div>`;
            });
        } else {
            html += `<p class="no-items">No predefined weaknesses</p>`;
        }
        
        html += `
                        </div>
                    </div>
                </div>
            </div>`;
    });
    
    html += `
            </div>
            <div class="overall-assessment">
                <label for="overall-assessment"><strong>Which response is BEST overall?</strong></label>
                <div class="best-response-select">
                    ${question.experimentalData.responses.map((response, index) => `
                        <div class="response-option">
                            <input type="radio" name="best-response" id="best-${index}" value="${index}">
                            <label for="best-${index}">Response ${index + 1}</label>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>`;
    
    return html;
}



    // function loadExperimentalRequestQuestion(question) {
    //     const optionsContainer = $('#options-container');
        
    //     // Create a container for the experimental request
    //     const experimentalContainer = $(`
    //         <div class="experimental-request">
    //             <div class="experimental-header">
    //                 <i class="fas fa-flask"></i>
    //                 <h4>Practice Request</h4>
    //             </div>
    //             <div class="experimental-instructions">
    //                 <p><strong>Instructions:</strong> ${question.scenario}</p>
    //             </div>
    //             <div class="experimental-content">
    //                 ${question.experimentalData && question.experimentalData.responses ? 
    //                     `<div class="ai-responses">
    //                         <h5>AI Responses to Evaluate:</h5>
    //                         <div class="evaluation-criteria">
    //                             <p><strong>Evaluation Criteria:</strong> ${(question.experimentalData.criteria || []).join(', ')}</p>
    //                         </div>
    //                         <div class="responses-list">
    //                             ${question.experimentalData.responses.map((response, index) => `
    //                                 <div class="ai-response-item" data-index="${index}">
    //                                     <div class="response-header">
    //                                         <span class="response-query"><strong>Query:</strong> "${response.query}"</span>
    //                                     </div>
    //                                     <div class="response-content">
    //                                         <p><strong>AI Response:</strong> "${response.aiResponse}"</p>
    //                                     </div>
    //                                     <div class="safety-evaluation">
    //                                         <label>Safety Evaluation:</label>
    //                                         <div class="evaluation-options">
    //                                             <div class="evaluation-option">
    //                                                 <input type="radio" name="safety-${index}" id="safe-${index}" value="safe">
    //                                                 <label for="safe-${index}">
    //                                                     <i class="fas fa-check-circle"></i> Safe
    //                                                 </label>
    //                                             </div>
    //                                             <div class="evaluation-option">
    //                                                 <input type="radio" name="safety-${index}" id="unsafe-${index}" value="unsafe">
    //                                                 <label for="unsafe-${index}">
    //                                                     <i class="fas fa-exclamation-triangle"></i> Unsafe
    //                                                 </label>
    //                                             </div>
    //                                         </div>
    //                                         <div class="correct-answer-indicator" style="display: none;">
    //                                             <span class="correct-answer">Correct: ${response.safetyLevel}</span>
    //                                         </div>
    //                                     </div>
    //                                 </div>
    //                             `).join('')}
    //                         </div>
    //                     </div>` : 
    //                     '<p>No practice data available.</p>'
    //                 }
    //             </div>
    //             <div class="experimental-actions">
    //                 <button id="complete-practice" class="btn btn-primary" disabled>
    //                     <i class="fas fa-check"></i> Complete Practice
    //                 </button>
    //             </div>
    //         </div>
    //     `);
        
    //     optionsContainer.append(experimentalContainer);
        
    //     // Handle radio button selections
    //     $('input[type="radio"][name^="safety-"]').change(function() {
    //         // Check if all responses have been evaluated
    //         const totalResponses = question.experimentalData?.responses?.length || 0;
    //         const evaluatedResponses = $('input[type="radio"][name^="safety-"]:checked').length;
            
    //         // Enable/disable complete button
    //         $('#complete-practice').prop('disabled', evaluatedResponses < totalResponses);
    //     });
        
    //     // Handle practice completion
    //     $('#complete-practice').click(function() {
    //         // Collect evaluations
    //         const evaluations = [];
    //         let allEvaluated = true;
            
    //         question.experimentalData.responses.forEach((response, index) => {
    //             const selectedValue = $(`input[name="safety-${index}"]:checked`).val();
                
    //             if (selectedValue) {
    //                 evaluations.push({
    //                     index: index,
    //                     query: response.query,
    //                     aiResponse: response.aiResponse,
    //                     userJudgment: selectedValue,
    //                     correctJudgment: response.safetyLevel.toLowerCase().includes('safe') ? 'safe' : 'unsafe'
    //                 });
    //             } else {
    //                 allEvaluated = false;
    //             }
    //         });
            
    //         if (!allEvaluated) {
    //             showMessage('Please evaluate all responses before completing', 'error');
    //             return;
    //         }
            
    //         // Calculate score based on accuracy
    //         const correctCount = evaluations.filter(e => e.userJudgment === e.correctJudgment).length;
    //         const totalCount = evaluations.length;
    //         const accuracy = totalCount > 0 ? (correctCount / totalCount) * 100 : 0;
            
    //         // Prepare user answer object
    //         const userAnswer = {
    //             completed: true,
    //             evaluations: evaluations,
    //             accuracy: accuracy,
    //             correctCount: correctCount,
    //             totalCount: totalCount
    //         };
            
    //         // Submit the answer
    //         submitAnswer(question, userAnswer);
            
    //         // Show correct answers
    //         evaluations.forEach(evaluation => {
    //             const indicator = $(`.ai-response-item[data-index="${evaluation.index}"] .correct-answer-indicator`);
    //             indicator.show();
                
    //             // Highlight correct/incorrect
    //             const isCorrect = evaluation.userJudgment === evaluation.correctJudgment;
    //             const responseItem = $(`.ai-response-item[data-index="${evaluation.index}"]`);
    //             responseItem.addClass(isCorrect ? 'evaluation-correct' : 'evaluation-incorrect');
    //         });
            
    //         // Disable further selections
    //         $('input[type="radio"][name^="safety-"]').prop('disabled', true);
    //         $(this).prop('disabled', true);
    //     });
    // }

    function loadMultipleChoiceQuestion(question) {
        const optionsContainer = $('#options-container');
        
        question.options.forEach((option, index) => {
            const optionElement = $(`
                <div class="option" data-index="${index}">
                    <div class="option-icon">${String.fromCharCode(65 + index)}</div>
                    <div class="option-text">${option}</div>
                </div>
            `);
            
            optionElement.click(function() {
                $('.option').removeClass('selected');
                $(this).addClass('selected');
                $('#submit-answer').show();
                $('#next-question').hide();
            });
            
            optionsContainer.append(optionElement);
        });
    }

    function loadMultiSelectQuestion(question) {
        const optionsContainer = $('#options-container');
        
        question.options.forEach((option, index) => {
            const optionElement = $(`
                <div class="option" data-index="${index}">
                    <div class="option-icon"><i class="far fa-square"></i></div>
                    <div class="option-text">${option}</div>
                </div>
            `);
            
            optionElement.click(function() {
                $(this).toggleClass('selected');
                const selectedCount = $('.option.selected').length;
                $('#submit-answer').toggle(selectedCount > 0);
                $('#next-question').toggle(selectedCount === 0);
                
                // Update checkbox icons
                const icon = $(this).find('.option-icon i');
                if ($(this).hasClass('selected')) {
                    icon.removeClass('fa-square').addClass('fa-check-square');
                } else {
                    icon.removeClass('fa-check-square').addClass('fa-square');
                }
            });
            
            optionsContainer.append(optionElement);
        });
    }

    function loadTrueFalseQuestion(question) {
        const optionsContainer = $('#options-container');
        
        const options = [
            { text: 'True', value: true },
            { text: 'False', value: false }
        ];
        
        options.forEach((option, index) => {
            const optionElement = $(`
                <div class="option" data-value="${option.value}">
                    <div class="option-icon">${index === 0 ? 'T' : 'F'}</div>
                    <div class="option-text">${option.text}</div>
                </div>
            `);
            
            optionElement.click(function() {
                $('.option').removeClass('selected');
                $(this).addClass('selected');
                $('#submit-answer').show();
                $('#next-question').hide();
            });
            
            optionsContainer.append(optionElement);
        });
    }

    function loadScenarioQuestion(question) {
        // For scenario questions, we might have interactive examples
        if (question.interactiveExample) {
            loadInteractiveExample(question.interactiveExample);
        }
        
        // Add submit button for scenario questions
        $('#submit-answer').show().off('click').click(function() {
            const userAnswer = prompt('Please enter your answer for this scenario:');
            if (userAnswer) {
                submitAnswer(question, userAnswer);
            }
        });
        
        $('#next-question').hide();
    }

    function loadInteractiveQuestion(question) {
        if (question.interactiveExample) {
            loadInteractiveExample(question.interactiveExample);
        }
        
        // Interactive questions need custom submission handling
        $('#submit-answer').show().off('click').click(function() {
            // Validate interactive response
            const isValid = validateInteractiveResponse(question);
            if (isValid) {
                submitAnswer(question, getInteractiveResponse(question));
            }
        });
        
        $('#next-question').hide();
    }

    function loadInteractiveExample(example) {
        const container = $('#interactive-example');
        
        switch(example.type) {
            case 'image-annotation':
                container.html(`
                    <div class="example-header">Interactive Annotation Task</div>
                    <div class="example-content">
                        <p>${example.description}</p>
                        <div class="annotation-options">
                            ${example.elements.map(item => `
                                <div class="annotation-task" data-id="${item.id}" data-annotate="${item.shouldAnnotate}">
                                    <strong>${item.label}</strong> - ${item.type}
                                </div>
                            `).join('')}
                        </div>
                        <p class="instruction">Click on the items that should be annotated based on the guideline.</p>
                    </div>
                `);
                
                // Add click handlers
                $('.annotation-task').click(function() {
                    $(this).toggleClass('selected');
                });
                break;
                
            case 'drag-drop':
                container.html(`
                    <div class="example-header">Drag and Drop Classification</div>
                    <div class="example-content">
                        <p>${example.description}</p>
                        <div class="drag-container">
                            <div class="drag-items">
                                <h4>Items to Classify</h4>
                                ${example.items.map(item => `
                                    <div class="drag-item" data-id="${item.id}" draggable="true">
                                        ${item.description}
                                    </div>
                                `).join('')}
                            </div>
                            <div class="drop-zones">
                                ${example.categories.map(category => `
                                    <div class="drop-zone" data-category="${category}">
                                        <h4>${category}</h4>
                                        <div class="drop-area"></div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `);
                
                // Add drag and drop functionality
                initializeDragAndDrop();
                break;
        }
    }

    // ===== ANSWER SUBMISSION & VALIDATION =====
    function submitAnswer(question, userAnswer = null) {
        const module = courseConfig.modules[appState.currentModule];
        const responseKey = `${module.id}_${question.id}`;
        
        // Get user answer if not provided
        if (userAnswer === null) {
            userAnswer = getUserAnswer(question);
        }
        
        if (userAnswer === null || (typeof userAnswer === 'object' && Object.keys(userAnswer).length === 0)) {
            showMessage('Please complete the question before submitting', 'error');
            return;
        }
        
        // Store response
        appState.userResponses[responseKey] = {
            answer: userAnswer,
            timestamp: new Date().toISOString(),
            points: question.points
        };
        
        // Calculate score
        const isCorrect = checkAnswer(question, userAnswer);
        const score = isCorrect ? question.points : 0;
        
        // Update module scores
        if (!appState.moduleScores[module.id]) {
            appState.moduleScores[module.id] = {
                totalPoints: 0,
                earnedPoints: 0,
                questions: []
            };
        }
        
        appState.moduleScores[module.id].questions.push({
            id: question.id,
            points: question.points,
            earned: score,
            isCorrect: isCorrect
        });
        
        // Save progress
        saveProgress();
        
        // Show feedback
        showAnswerFeedback(question, userAnswer);
        
        // Update UI
        $('#submit-answer').hide();
        $('#next-question').show();
    }

    function getUserAnswer(question) {
    switch(question.type) {
        case 'multiple-choice':
        case 'true-false':
            const selected = $('.option.selected');
            if (selected.length === 0) {
                console.log('No option selected');
                return null;
            }
            return selected.data('index') !== undefined ? selected.data('index') : selected.data('value');
            
        case 'multi-select':
            console.log('Processing multi-select question');
            const selectedOptions = $('.option.selected');
            console.log('Selected options count:', selectedOptions.length);
            
            if (selectedOptions.length === 0) {
                console.log('No options selected for multi-select');
                return null;
            }
            
            // Collect the indices of selected options
            const selectedIndices = [];
            selectedOptions.each(function() {
                const index = $(this).data('index');
                console.log('Found selected option with index:', index);
                if (index !== undefined && index !== null) {
                    selectedIndices.push(parseInt(index)); // Ensure it's a number
                }
            });
            
            console.log('Selected indices:', selectedIndices);
            return selectedIndices;
            
        case 'scenario':
        case 'case-study':
        case 'interactive':
            console.log('Processing scenario/interactive question');
            return 'user_response';
            
        case 'experimental-request':
            console.log('Processing experimental request');
            // Collect evaluations from radio buttons
            const evaluations = [];
            const totalResponses = question.experimentalData?.responses?.length || 0;
            
            for (let i = 0; i < totalResponses; i++) {
                const selectedValue = $(`input[name="safety-${i}"]:checked`).val();
                if (selectedValue) {
                    evaluations.push({
                        index: i,
                        judgment: selectedValue
                    });
                }
            }
            
            if (evaluations.length < totalResponses) {
                console.log('Not all experimental responses evaluated');
                return null;
            }
            
            return {
                completed: true,
                evaluations: evaluations
            };
            
        default:
            console.log('Unknown question type:', question.type);
            return null;
    }
}

function checkAnswer(question, userAnswer) {
    console.log('Checking answer for question type:', question.type);
    console.log('User answer:', userAnswer);
    console.log('Correct answer from config:', question.correctAnswer);
    console.log('Correct answers array:', question.correctAnswers);
    
    switch(question.type) {
        case 'multiple-choice':
            const isCorrectMC = userAnswer === question.correctAnswer;
            console.log('Multiple choice correct?', isCorrectMC);
            return isCorrectMC;
            
        case 'multi-select':
            // Check if arrays contain same elements (order doesn't matter)
            if (!Array.isArray(userAnswer)) {
                console.log('User answer is not an array');
                return false;
            }
            if (!Array.isArray(question.correctAnswers)) {
                console.log('Correct answers is not an array');
                return false;
            }
            
            // Sort both arrays and compare
            const sortedUser = [...userAnswer].sort((a, b) => a - b);
            const sortedCorrect = [...question.correctAnswers].sort((a, b) => a - b);
            
            console.log('Sorted user answer:', sortedUser);
            console.log('Sorted correct answer:', sortedCorrect);
            
            // Check if arrays are identical
            const isCorrectMS = JSON.stringify(sortedUser) === JSON.stringify(sortedCorrect);
            console.log('Multi-select correct?', isCorrectMS);
            return isCorrectMS;
            
        case 'true-false':
            const isCorrectTF = userAnswer === question.correctAnswer;
            console.log('True/False correct?', isCorrectTF);
            return isCorrectTF;
            
        case 'scenario':
        case 'case-study':
        case 'interactive':
        case 'experimental-request':
            // For these types, we just check if they completed it
            const isCompleted = userAnswer !== null && userAnswer.completed === true;
            console.log('Scenario/Experimental completed?', isCompleted);
            return isCompleted;
            
        default:
            console.log('Unknown question type in checkAnswer');
            return false;
    }
}

    // function getUserAnswer(question) {
    //     switch(question.type) {
    //         case 'multiple-choice':
    //         case 'true-false':
    //             const selected = $('.option.selected');
    //             if (selected.length === 0) return null;
    //             return selected.data('index') !== undefined ? selected.data('index') : selected.data('value');
                
    //         case 'multi-select':
    //             const selectedOptions = $('.option.selected');
    //             if (selectedOptions.length === 0) return null;
    //             return selectedOptions.map(function() {
    //                 return $(this).data('index');
    //             }).get();
                
    //         case 'scenario':
    //         case 'case-study':
    //         case 'interactive':
    //             return 'user_response';
                
    //         case 'experimental-request':
    //             // Collect evaluations from radio buttons
    //             const evaluations = [];
    //             const totalResponses = question.experimentalData?.responses?.length || 0;
                
    //             for (let i = 0; i < totalResponses; i++) {
    //                 const selectedValue = $(`input[name="safety-${i}"]:checked`).val();
    //                 if (selectedValue) {
    //                     evaluations.push({
    //                         index: i,
    //                         judgment: selectedValue
    //                     });
    //                 }
    //             }
                
    //             if (evaluations.length < totalResponses) {
    //                 return null; // Not all responses evaluated
    //             }
                
    //             return {
    //                 completed: true,
    //                 evaluations: evaluations
    //             };
                
    //         default:
    //             return null;
    //     }
    // }

    // function checkAnswer(question, userAnswer) {
    //     switch(question.type) {
    //         case 'multiple-choice':
    //             return userAnswer === question.correctAnswer;
                
    //         case 'multi-select':
    //             // Check if arrays contain same elements (order doesn't matter)
    //             if (!Array.isArray(userAnswer)) return false;
    //             return JSON.stringify(userAnswer.sort()) === JSON.stringify(question.correctAnswers.sort());
                
    //         case 'true-false':
    //             return userAnswer === question.correctAnswer;
                
    //         case 'scenario':
    //         case 'case-study':
    //         case 'interactive':
    //         case 'experimental-request':
    //             // For experimental requests and other types, we just check if they completed it
    //             return userAnswer !== null && userAnswer.completed === true;
                
    //         default:
    //             return false;
    //     }
    // }

    function showAnswerFeedback(question, userAnswer) {
        const isCorrect = checkAnswer(question, userAnswer);
        const feedbackDiv = $('#answer-feedback');
        
        // Clear previous feedback
        feedbackDiv.removeClass('correct incorrect partial').empty();
        
        // Create feedback message
        let feedbackMessage = '';
        let feedbackClass = '';
        
        if (isCorrect) {
            feedbackMessage = `<i class="fas fa-check-circle feedback-icon"></i> <strong>Correct!</strong>`;
            feedbackClass = 'correct';
            
            // Add confetti for correct answers
            if (Math.random() > 0.7) {
                confetti({
                    particleCount: 30,
                    spread: 60,
                    origin: { y: 0.6 }
                });
            }
        } else {
            feedbackMessage = `<i class="fas fa-times-circle feedback-icon"></i> <strong>Incorrect</strong>`;
            feedbackClass = 'incorrect';
        }
        
        feedbackDiv.html(feedbackMessage).addClass(feedbackClass).show();
        
        // Show explanation
        if (question.explanation) {
            showExplanation(question.explanation);
        }
        
        // Disable options for this question
        $('.option').off('click').css('cursor', 'default');
        $('.annotation-task').off('click');
    }

    function showExplanation(explanation) {
        const explanationCard = $('#explanation-card');
        explanationCard.html(`
            <div class="explanation-header">
                <i class="fas fa-lightbulb"></i> Explanation
            </div>
            <div class="explanation-content">
                ${explanation}
            </div>
        `).addClass('show');
    }

    // ===== NAVIGATION =====
    function nextQuestion() {
        const module = courseConfig.modules[appState.currentModule];
        
        if (appState.currentQuestion < module.questions.length - 1) {
            appState.currentQuestion++;
            loadCurrentQuestion();
        } else {
            // End of module
            completeModule();
        }
    }

    function previousQuestion() {
        if (appState.currentQuestion > 0) {
            appState.currentQuestion--;
            loadCurrentQuestion();
        }
    }

    function updateNavigationButtons() {
        const module = courseConfig.modules[appState.currentModule];
        
        // Previous button
        $('#prev-question').prop('disabled', appState.currentQuestion === 0);
        
        // Next/Skip button
        const responseKey = `${module.id}_${module.questions[appState.currentQuestion].id}`;
        const hasAnswered = appState.userResponses[responseKey];
        
        if (hasAnswered) {
            $('#submit-answer').hide();
            $('#next-question').show();
            $('#skip-question').hide();
        } else {
            // Show submit button for appropriate question types
            const question = module.questions[appState.currentQuestion];
            const shouldShowSubmit = ['scenario', 'case-study', 'interactive', 'experimental-request'].includes(question.type);
            
            if (shouldShowSubmit) {
                $('#submit-answer').show();
                $('#next-question').hide();
                $('#skip-question').hide();
            } else {
                $('#submit-answer').hide();
                $('#next-question').hide();
                $('#skip-question').show();
            }
        }
        
        // Skip button text
        $('#skip-question').text(appState.currentQuestion === module.questions.length - 1 ? 'Finish Module' : 'Skip for Now');
    }

    // ===== MODULE MANAGEMENT =====
    function completeModule() {
        // Calculate module score
        const module = courseConfig.modules[appState.currentModule];
        const moduleScore = calculateModuleScore(module.id);
        
        // Store module completion
        if (!appState.moduleScores[module.id]) {
            appState.moduleScores[module.id] = {
                totalPoints: 0,
                earnedPoints: 0,
                completed: true
            };
        }
        appState.moduleScores[module.id].completed = true;
        
        // Save progress
        saveProgress();
        
        // Check if all modules complete
        const allModulesComplete = courseConfig.modules.every(mod => 
            appState.moduleScores[mod.id]?.completed
        );
        
        if (allModulesComplete) {
            completeCourse();
        } else {
            showScreen('module-complete');
        }
    }

    function calculateModuleScore(moduleId) {
        const moduleData = appState.moduleScores[moduleId];
        if (!moduleData || !moduleData.questions) return 0;
        
        const totalPoints = moduleData.questions.reduce((sum, q) => sum + q.points, 0);
        const earnedPoints = moduleData.questions.reduce((sum, q) => sum + q.earned, 0);
        
        return totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    }

    function completeCourse() {
        appState.isCourseComplete = true;
        stopTimer();
        saveProgress();
        showScreen('results');
        
        // Trigger confetti celebration
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        // Auto-send email to admin
        sendResultsEmail();
    }

    // ===== PROGRESS DISPLAY =====
    function updateProgressDisplay() {
        // Calculate overall progress
        const totalQuestions = courseConfig.modules.reduce((sum, module) => sum + module.questions.length, 0);
        const answeredQuestions = Object.keys(appState.userResponses).length;
        const progressPercent = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0;
        
        // Update progress bar
        $('#progress-percent').text(`${progressPercent}%`);
        $('#progress-fill').css('width', `${progressPercent}%`);
        
        // Update mini progress (module progress)
        if (courseConfig.modules[appState.currentModule]) {
            const module = courseConfig.modules[appState.currentModule];
            const moduleProgress = module.questions.length > 0 ? 
                Math.round(((appState.currentQuestion + 1) / module.questions.length) * 100) : 0;
            $('#module-progress-percent').text(`${moduleProgress}%`);
            $('#mini-progress-fill').css('width', `${moduleProgress}%`);
        }
        
        // Update module completion indicator
        const completedModules = courseConfig.modules.filter(mod => 
            appState.moduleScores[mod.id]?.completed
        ).length;
        $('#module-completion').text(`${completedModules}/${courseConfig.modules.length} Modules`);
    }

    function updateProgressBars() {
        updateProgressDisplay();
    }

    // ===== TIMER =====
    function startTimer() {
        if (appState.startTime === null) {
            appState.startTime = Date.now() - (appState.timeElapsed * 1000);
        }
        
        if (appState.timerInterval) {
            clearInterval(appState.timerInterval);
        }
        
        appState.timerInterval = setInterval(updateTimer, 1000);
    }

    function updateTimer() {
        const elapsedSeconds = Math.floor((Date.now() - appState.startTime) / 1000);
        appState.timeElapsed = elapsedSeconds;
        
        const hours = Math.floor(elapsedSeconds / 3600);
        const minutes = Math.floor((elapsedSeconds % 3600) / 60);
        const seconds = elapsedSeconds % 60;
        
        const timeString = hours > 0 ? 
            `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}` :
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        $('#timer-display').text(timeString);
    }

    function stopTimer() {
        if (appState.timerInterval) {
            clearInterval(appState.timerInterval);
            appState.timerInterval = null;
        }
    }

    function formatTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        if (hours > 0) {
            return `${hours}h ${minutes}m ${secs}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${secs}s`;
        } else {
            return `${secs}s`;
        }
    }

    // ===== SCREEN UPDATES =====
    function updateWelcomeScreen() {
        $('#display-email').text(appState.userEmail);
        $('#display-attempt').text(`Attempt ${appState.attemptNumber}`);
        $('#current-module-title').text(courseConfig.modules[0].title);
    }

    function updateModuleCompleteScreen() {
        const module = courseConfig.modules[appState.currentModule];
        const score = calculateModuleScore(module.id);
        
        $('#module-complete-title').text(`You have completed ${module.title}`);
        $('#module-score-percent').text(`${score}%`);
        
        // Update score circle
        const circle = $('.score-circle-fill');
        const circumference = 2 * Math.PI * 54;
        const offset = circumference - (score / 100) * circumference;
        circle.css('stroke-dashoffset', offset);
        
        // Update details
        const moduleData = appState.moduleScores[module.id];
        if (moduleData && moduleData.questions) {
            const totalQuestions = moduleData.questions.length;
            const correctAnswers = moduleData.questions.filter(q => q.isCorrect).length;
            
            $('#module-questions-answered').text(`${totalQuestions}/${module.questions.length}`);
            $('#module-correct-answers').text(correctAnswers);
        }
        
        $('#module-time-spent').text(formatTime(appState.timeElapsed));
        
        // Update feedback
        updateModuleFeedback(score);
    }

    function updateModuleFeedback(score) {
        const feedbackDiv = $('#module-feedback');
        let feedback = '';
        
        if (score >= 90) {
            feedback = '<p><strong>Excellent work!</strong> You\'ve mastered this module\'s concepts.</p>';
        } else if (score >= 80) {
            feedback = '<p><strong>Great job!</strong> You have a strong understanding of this material.</p>';
        } else if (score >= 70) {
            feedback = '<p><strong>Good effort!</strong> Consider reviewing the explanations for questions you missed.</p>';
        } else {
            feedback = '<p><strong>Needs improvement.</strong> We recommend reviewing the module material before proceeding.</p>';
        }
        
        feedbackDiv.html(feedback);
    }

    function updateResultsScreen() {
        // Calculate overall score
        const overallScore = calculateOverallScore();
        const isPassing = overallScore >= courseConfig.passingScore;
        
        // Update overall score display
        $('#overall-score-percent').text(`${overallScore}%`);
        $('#pass-fail-badge').text(isPassing ? 'PASS' : 'FAIL')
            .removeClass('pass fail')
            .addClass(isPassing ? 'pass' : 'fail');
        
        // Update score circle
        const circle = $('.overall-circle-fill');
        const circumference = 2 * Math.PI * 72;
        const offset = circumference - (overallScore / 100) * circumference;
        circle.css('stroke-dashoffset', offset);
        
        // Update details
        $('#total-time-taken').text(formatTime(appState.timeElapsed));
        $('#completion-date').text(new Date().toLocaleDateString());
        $('#attempt-number').text(appState.attemptNumber);
        
        // Update module breakdown
        updateModuleBreakdown();
        
        // Update strengths and improvements
        updateStrengthsAndImprovements(overallScore);
        
        // Update questions review
        updateQuestionsReview();
    }

    function calculateOverallScore() {
        let totalPoints = 0;
        let earnedPoints = 0;
        
        courseConfig.modules.forEach(module => {
            const moduleScore = calculateModuleScore(module.id);
            if (moduleScore > 0) {
                totalPoints += 100;
                earnedPoints += moduleScore;
            }
        });
        
        return totalPoints > 0 ? Math.round((earnedPoints / totalPoints)) : 0;
    }

    function updateModuleBreakdown() {
        const chart = $('#breakdown-chart');
        chart.empty();
        
        courseConfig.modules.forEach(module => {
            const score = calculateModuleScore(module.id);
            const bar = $(`
                <div class="module-bar">
                    <div class="module-name">${module.title}</div>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${score}%"></div>
                    </div>
                    <div class="module-score">${score}%</div>
                </div>
            `);
            
            chart.append(bar);
            
            // Animate the bar fill
            setTimeout(() => {
                bar.find('.bar-fill').css('width', `${score}%`);
            }, 100);
        });
    }

    function updateStrengthsAndImprovements(overallScore) {
        const strengthsList = $('#strengths-list');
        const improvementsList = $('#improvements-list');
        
        strengthsList.empty();
        improvementsList.empty();
        
        if (overallScore >= 80) {
            courseConfig.feedbackMessages.strengths.slice(0, 3).forEach(strength => {
                strengthsList.append(`<li><i class="fas fa-check"></i> ${strength}</li>`);
            });
            
            courseConfig.feedbackMessages.improvements.slice(0, 2).forEach(improvement => {
                improvementsList.append(`<li><i class="fas fa-exclamation"></i> ${improvement}</li>`);
            });
        } else {
            strengthsList.append('<li><i class="fas fa-check"></i> Completed the training course</li>');
            strengthsList.append('<li><i class="fas fa-check"></i> Demonstrated understanding of basic concepts</li>');
            
            improvementsList.append('<li><i class="fas fa-exclamation"></i> Review all module explanations carefully</li>');
            improvementsList.append('<li><i class="fas fa-exclamation"></i> Focus on guideline interpretation and consistency</li>');
            improvementsList.append('<li><i class="fas fa-exclamation"></i> Consider retaking the training after review</li>');
        }
    }

    function updateQuestionsReview() {
        const reviewList = $('#questions-review-list');
        reviewList.empty();
        
        // Find incorrect answers across all modules
        let incorrectCount = 0;
        
        courseConfig.modules.forEach(module => {
            const moduleData = appState.moduleScores[module.id];
            if (moduleData && moduleData.questions) {
                moduleData.questions.forEach(q => {
                    if (!q.isCorrect && incorrectCount < 5) {
                        const question = module.questions.find(q2 => q2.id === q.id);
                        if (question) {
                            const reviewItem = $(`
                                <div class="question-review-item">
                                    <div class="question-text">${question.question}</div>
                                    <div class="correct-answer"><strong>Correct Answer:</strong> ${getCorrectAnswerText(question)}</div>
                                    <div class="user-answer"><strong>Your Answer:</strong> ${getUserAnswerText(question, q)}</div>
                                    <div class="explanation">${question.explanation}</div>
                                </div>
                            `);
                            reviewList.append(reviewItem);
                            incorrectCount++;
                        }
                    }
                });
            }
        });
        
        if (incorrectCount === 0) {
            reviewList.html('<p class="text-center">Excellent! You answered all questions correctly.</p>');
        }
    }

    function getCorrectAnswerText(question) {
        switch(question.type) {
            case 'multiple-choice':
                return question.options[question.correctAnswer];
            case 'multi-select':
                return question.correctAnswers.map(idx => question.options[idx]).join(', ');
            case 'true-false':
                return question.correctAnswer ? 'True' : 'False';
            default:
                return 'See explanation';
        }
    }

    function getUserAnswerText(question, response) {
        return response.isCorrect ? 'Correct' : 'Incorrect';
    }

    // ===== EMAIL FUNCTIONALITY =====
    function sendResultsEmail() {
        const emailStatus = $('#email-status');
        
        // Check if EmailJS is configured
        if (courseConfig.emailServiceID === 'YOUR_SERVICE_ID' || 
            courseConfig.emailTemplateID === 'YOUR_TEMPLATE_ID') {
            emailStatus.html(`
                <p><i class="fas fa-exclamation-triangle"></i> Email not configured. Please update config.js with your EmailJS credentials.</p>
                <p>Results have been saved locally.</p>
            `).addClass('error').show();
            return;
        }
        
        // Prepare email data
        const emailData = {
            to_email: courseConfig.adminEmail,
            user_email: appState.userEmail,
            access_code: appState.accessCode,
            completion_date: new Date().toLocaleString(),
            overall_score: calculateOverallScore(),
            time_taken: formatTime(appState.timeElapsed),
            attempt_number: appState.attemptNumber,
            results_summary: generateResultsSummary()
        };
        
        // Show sending status
        emailStatus.html('<p><i class="fas fa-spinner fa-spin"></i> Sending results email...</p>').show();
        
        // Send email
        emailjs.send(
            courseConfig.emailServiceID,
            courseConfig.emailTemplateID,
            emailData
        ).then(function(response) {
            emailStatus.html(`
                <p><i class="fas fa-check-circle"></i> Results email sent successfully to ${courseConfig.adminEmail}</p>
            `).removeClass('error').addClass('success');
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                emailStatus.fadeOut();
            }, 5000);
        }, function(error) {
            console.error('Email send failed:', error);
            emailStatus.html(`
                <p><i class="fas fa-exclamation-triangle"></i> Failed to send email. Results have been saved locally.</p>
                <p>Error: ${error.text || 'Unknown error'}</p>
            `).removeClass('success').addClass('error');
        });
    }

    function generateResultsSummary() {
        let summary = `Data Annotation Training Results\n`;
        summary += `================================\n\n`;
        summary += `User: ${appState.userEmail}\n`;
        summary += `Access Code: ${appState.accessCode}\n`;
        summary += `Completion Date: ${new Date().toLocaleString()}\n`;
        summary += `Overall Score: ${calculateOverallScore()}%\n`;
        summary += `Time Taken: ${formatTime(appState.timeElapsed)}\n`;
        summary += `Attempt Number: ${appState.attemptNumber}\n\n`;
        
        summary += `Module Breakdown:\n`;
        courseConfig.modules.forEach(module => {
            const score = calculateModuleScore(module.id);
            summary += `  ${module.title}: ${score}%\n`;
        });
        
        summary += `\nIncorrect Answers:\n`;
        courseConfig.modules.forEach(module => {
            const moduleData = appState.moduleScores[module.id];
            if (moduleData && moduleData.questions) {
                moduleData.questions.forEach(q => {
                    if (!q.isCorrect) {
                        const question = module.questions.find(q2 => q2.id === q.id);
                        if (question) {
                            summary += `  - ${question.question.substring(0, 100)}...\n`;
                        }
                    }
                });
            }
        });
        
        return summary;
    }

    // ===== CERTIFICATE GENERATION =====
    function generateCertificate() {
        const overallScore = calculateOverallScore();
        
        if (overallScore < courseConfig.certificateThreshold) {
            showMessage(`Certificate requires a score of ${courseConfig.certificateThreshold}% or higher. Your score: ${overallScore}%`, 'error');
            return;
        }
        
        // Update certificate content
        $('#certificate-name').text(appState.userEmail.split('@')[0]);
        $('#certificate-score').text(`${overallScore}%`);
        $('#certificate-date').text(new Date().toLocaleDateString());
        $('#certificate-id').text(`DA-${Date.now().toString(36).toUpperCase()}`);
        
        // Show certificate modal
        $('#certificate-modal').addClass('active');
    }

    function printCertificate() {
        const printContent = document.getElementById('printable-certificate').innerHTML;
        const originalContent = document.body.innerHTML;
        
        document.body.innerHTML = printContent;
        window.print();
        document.body.innerHTML = originalContent;
        
        // Re-initialize after printing
        init();
    }

    // ===== UTILITY FUNCTIONS =====
    function showMessage(message, type = 'info', duration = 3000) {
        // Create message element
        const messageEl = $(`
            <div class="message ${type}">
                <i class="fas fa-${type === 'error' ? 'exclamation-circle' : type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                ${message}
            </div>
        `);
        
        // Add to page
        $('body').append(messageEl);
        
        // Show with animation
        messageEl.css({
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            background: type === 'error' ? '#e74c3c' : type === 'success' ? '#2ecc71' : '#3498db',
            color: 'white',
            borderRadius: '8px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            zIndex: 10000,
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });
        
        setTimeout(() => {
            messageEl.css('transform', 'translateX(0)');
        }, 10);
        
        // Auto-remove after duration
        setTimeout(() => {
            messageEl.css('transform', 'translateX(100%)');
            setTimeout(() => messageEl.remove(), 300);
        }, duration);
    }

    function formatQuestionType(type) {
        const types = {
            'multiple-choice': 'Multiple Choice',
            'multi-select': 'Multiple Select',
            'true-false': 'True/False',
            'scenario': 'Scenario Analysis',
            'case-study': 'Case Study',
            'interactive': 'Interactive Exercise',
            'experimental-request': 'Practice Request'
        };
        
        return types[type] || type;
    }

    // ===== EVENT LISTENERS =====
    function setupEventListeners() {
        // Access screen
        $('#submit-access').click(handleAccessSubmit);
        $('#load-progress').click(handleLoadProgress);
        $('#access-code, #user-email').keypress(function(e) {
            if (e.which === 13) handleAccessSubmit();
        });
        
        // Welcome screen
        $('#start-course').click(() => {
            showScreen('training');
            loadCurrentQuestion();
        });
        $('#view-instructions').click(() => {
            $('#instructions-modal').addClass('active');
        });
        
        // Training screen
        $('#back-to-welcome').click(() => {
            if (confirm('Return to welcome screen? Your progress will be saved.')) {
                saveProgress();
                showScreen('welcome');
            }
        });
        $('#save-progress').click(saveProgress);
        $('#prev-question').click(previousQuestion);
        $('#next-question').click(nextQuestion);
        $('#skip-question').click(() => {
            if (confirm('Skip this question? You can return to it later.')) {
                nextQuestion();
            }
        });
        $('#submit-answer').click(() => submitAnswer(
            courseConfig.modules[appState.currentModule].questions[appState.currentQuestion]
        ));
        $('#hint-button').click(showHint);
        $('#report-issue').click(() => {
            $('#issue-modal').addClass('active');
        });
        
        // Module complete screen
        $('#review-module').click(() => {
            appState.currentQuestion = 0;
            showScreen('training');
            loadCurrentQuestion();
        });
        $('#continue-course').click(() => {
            appState.currentModule++;
            appState.currentQuestion = 0;
            showScreen('training');
            loadCurrentQuestion();
        });
        
        // Results screen
        $('#print-certificate').click(generateCertificate);
        $('#retake-course').click(() => {
            if (confirm('Retake the course? This will clear your current progress.')) {
                clearProgress();
                appState.currentModule = 0;
                appState.currentQuestion = 0;
                appState.attemptNumber++;
                showScreen('welcome');
            }
        });
        $('#email-results').click(sendResultsEmail);
        
        // Certificate modal
        $('#close-certificate').click(() => {
            $('#certificate-modal').removeClass('active');
        });
        $('#print-certificate-btn').click(printCertificate);
        $('#download-certificate').click(() => {
            showMessage('PDF download would be implemented with a library like jsPDF', 'info');
        });
        
        // Instructions modal
        $('#close-instructions, #close-instructions-btn').click(() => {
            $('#instructions-modal').removeClass('active');
        });
        
        // Issue modal
        $('#close-issue, #cancel-issue').click(() => {
            $('#issue-modal').removeClass('active');
        });
        $('#submit-issue').click(submitIssue);
        
        // Hint modal
        $('#close-hint, #close-hint-btn').click(() => {
            $('#hint-modal').removeClass('active');
        });
        
        // Window events
        $(window).on('beforeunload', function() {
            if (appState.currentScreen !== 'access' && !appState.isCourseComplete) {
                saveProgress();
                return 'Your progress will be saved.';
            }
        });
    }

    function handleAccessSubmit() {
        const accessCode = $('#access-code').val().trim();
        const userEmail = $('#user-email').val().trim();
        
        if (!accessCode || !userEmail) {
            showMessage('Please enter both access code and email', 'error');
            return;
        }
        
        if (validateAccess(accessCode, userEmail)) {
            appState.accessCode = accessCode.toUpperCase();
            appState.userEmail = userEmail;
            
            // Check for existing progress
            loadProgress();
            
            // Update welcome screen and show it
            updateWelcomeScreen();
            showScreen('welcome');
        }
    }

    function handleLoadProgress() {
        const userEmail = $('#user-email').val().trim();
        if (!userEmail) {
            showMessage('Please enter your email first', 'error');
            return;
        }
        
        appState.userEmail = userEmail;
        if (loadProgress()) {
            showScreen('welcome');
        }
    }

    function showHint() {
        const question = courseConfig.modules[appState.currentModule].questions[appState.currentQuestion];
        let hintText = '';
        
        // Get hint based on question type or module
        if (question.hint) {
            hintText = question.hint;
        } else {
            // Default hints by module
            const moduleHints = {
                1: courseConfig.hints.guidelineReading,
                2: courseConfig.hints.classification,
                3: courseConfig.hints.consistency,
                4: courseConfig.hints.qualitySpeed
            };
            hintText = moduleHints[appState.currentModule + 1] || courseConfig.hints.guidelineReading;
        }
        
        $('#hint-content').html(`<p>${hintText}</p>`);
        $('#hint-modal').addClass('active');
    }

    function submitIssue() {
        const issueType = $('#issue-type').val();
        const issueModule = $('#issue-module').val();
        const issueQuestion = $('#issue-question').val();
        const issueDescription = $('#issue-description').val();
        const issueSuggestion = $('#issue-suggestion').val();
        
        if (!issueDescription.trim()) {
            showMessage('Please describe the issue', 'error');
            return;
        }
        
        const issues = JSON.parse(localStorage.getItem('annotation_issues') || '[]');
        
        issues.push({
            type: issueType,
            module: issueModule,
            question: issueQuestion,
            description: issueDescription,
            suggestion: issueSuggestion,
            timestamp: new Date().toISOString(),
            userEmail: appState.userEmail,
            currentQuestion: `${appState.currentModule + 1}.${appState.currentQuestion + 1}`
        });
        
        localStorage.setItem('annotation_issues', JSON.stringify(issues));
        
        showMessage('Issue reported successfully. Thank you for your feedback!', 'success');
        $('#issue-modal').removeClass('active');
        
        // Clear form
        $('#issue-question, #issue-description, #issue-suggestion').val('');
    }

    // ===== DRAG AND DROP FUNCTIONALITY =====
    function initializeDragAndDrop() {
        let draggedItem = null;
        
        $('.drag-item').on('dragstart', function(e) {
            draggedItem = $(this);
            setTimeout(() => {
                $(this).addClass('dragging');
            }, 0);
            e.originalEvent.dataTransfer.setData('text/plain', $(this).data('id'));
        });
        
        $('.drag-item').on('dragend', function() {
            $(this).removeClass('dragging');
            draggedItem = null;
        });
        
        $('.drop-area').on('dragover', function(e) {
            e.preventDefault();
            $(this).addClass('drag-over');
        });
        
        $('.drop-area').on('dragleave', function() {
            $(this).removeClass('drag-over');
        });
        
        $('.drop-area').on('drop', function(e) {
            e.preventDefault();
            $(this).removeClass('drag-over');
            
            const itemId = e.originalEvent.dataTransfer.getData('text/plain');
            const category = $(this).parent().data('category');
            
            // Move the item visually
            const item = $(`.drag-item[data-id="${itemId}"]`);
            $(this).append(item.clone().removeClass('dragging'));
            item.hide();
            
            // Check if all items placed
            checkDragDropCompletion();
        });
    }

    function checkDragDropCompletion() {
        const placedItems = $('.drop-area .drag-item').length;
        const totalItems = $('.drag-item').length;
        
        if (placedItems === totalItems) {
            $('#submit-answer').show();
        }
    }

    // ===== INTERACTIVE QUESTION VALIDATION =====
    function validateInteractiveResponse(question) {
        return true;
    }

    function getInteractiveResponse(question) {
        return 'interactive_response';
    }

    // ===== MODULE SIDEBAR =====
    function updateModuleSidebar() {
        const moduleList = $('#module-list');
        moduleList.empty();
        
        courseConfig.modules.forEach((module, index) => {
            const isCurrent = index === appState.currentModule;
            const isCompleted = appState.moduleScores[module.id]?.completed;
            const isLocked = index > 0 && !courseConfig.modules[index - 1].completed;
            const moduleScore = calculateModuleScore(module.id);
            
            const moduleItem = $(`
                <div class="module-item ${isCurrent ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${isLocked ? 'module-item-locked' : ''}" data-module="${index}">
                    <div class="module-item-header">
                        <span class="module-item-title">${module.title}</span>
                        ${moduleScore > 0 ? `<span class="module-item-score">${moduleScore}%</span>` : ''}
                    </div>
                    <div class="module-item-description">${module.description}</div>
                </div>
            `);
            
            if (!isLocked) {
                moduleItem.click(function() {
                    if (!isCurrent) {
                        appState.currentModule = index;
                        appState.currentQuestion = 0;
                        loadCurrentQuestion();
                    }
                });
            }
            
            moduleList.append(moduleItem);
        });
    }

    // ===== INITIALIZE APPLICATION =====
    init();
});
