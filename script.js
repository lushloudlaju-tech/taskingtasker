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
            // For now, we'll use a simple input
            // In a real implementation, this would capture the scenario response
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
        
        if (userAnswer === null) {
            showMessage('Please select an answer before submitting', 'error');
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
                if (selected.length === 0) return null;
                return selected.data('index') !== undefined ? selected.data('index') : selected.data('value');
                
            case 'multi-select':
                const selectedOptions = $('.option.selected');
                if (selectedOptions.length === 0) return null;
                return selectedOptions.map(function() {
                    return $(this).data('index');
                }).get();
                
            case 'scenario':
            case 'case-study':
            case 'interactive':
                // For interactive questions, we'd capture the specific response
                // This is simplified for the example
                return 'user_response';
                
            default:
                return null;
        }
    }

    function checkAnswer(question, userAnswer) {
        switch(question.type) {
            case 'multiple-choice':
                return userAnswer === question.correctAnswer;
                
            case 'multi-select':
                // Check if arrays contain same elements (order doesn't matter)
                if (!Array.isArray(userAnswer)) return false;
                return JSON.stringify(userAnswer.sort()) === JSON.stringify(question.correctAnswers.sort());
                
            case 'true-false':
                return userAnswer === question.correctAnswer;
                
            case 'scenario':
            case 'case-study':
            case 'interactive':
                // Simplified - in real implementation, this would have specific validation
                return userAnswer === question.correctAnswer;
                
            default:
                return false;
        }
    }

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
            if (Math.random() > 0.7) { // 30% chance for confetti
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
            $('#submit-answer').hide(); // Will be shown when answer selected
            $('#next-question').hide();
            $('#skip-question').show();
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
                totalPoints += 100; // Each module contributes equally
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
        
        // Simplified - in a real implementation, this would analyze specific question performance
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
                    if (!q.isCorrect && incorrectCount < 5) { // Show max 5 incorrect questions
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
        // This is simplified - in real implementation, you'd format the user's answer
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
        $('#certificate-name').text(appState.userEmail.split('@')[0]); // Use username part of email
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
            'interactive': 'Interactive Exercise'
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
            // In a real implementation, this would generate a PDF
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
        
        // In a real implementation, this would send to a server
        // For now, we'll save to localStorage and show confirmation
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
        // Simplified validation for interactive questions
        // In real implementation, this would check the specific interactive response
        return true;
    }

    function getInteractiveResponse(question) {
        // Simplified - in real implementation, this would capture the actual interactive response
        return 'interactive_response';
    }

    // ===== INITIALIZE APPLICATION =====
    init();
});