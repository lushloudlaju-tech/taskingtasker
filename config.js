/**
 * COMPREHENSIVE DATA ANNOTATION TRAINING CONFIGURATION
 * Professional annotation training with maximum question depth and breadth
 */

const courseConfig = {
    // ===== ACCESS CONTROL =====
    accessCodes: ['ANNOTATE2024', 'QUALITYMASTER', 'DATATRAIN', 'AILEARN', 'PRACTICEPRO', 'SKILLBUILD', 'ACCURACY101', 'CONSISTENCY2024'],
    
    // ===== ADMIN SETTINGS =====
    adminEmail: 'aada.technology@gmail.com',
    passingScore: 85, // Higher standard for professional certification
    certificateThreshold: 85,
    
    // ===== EMAILJS CONFIGURATION =====
    emailServiceID: 'service_t75szd5',
    emailTemplateID: 'template_6ynl94c', 
    emailPublicKey: 'i77lLgLzVEL8xaq1I',
    
    // ===== COURSE SETTINGS =====
    courseTitle: 'Professional Data Annotation Certification',
    courseSubtitle: 'Comprehensive training across all annotation domains',
    estimatedTime: '90-120 minutes',
    maxAttempts: 3,
    
    // ===== TIMER SETTINGS =====
    enableTimer: true,
    timeLimit: 150, // 2.5 hour limit for comprehensive assessment
    
    // ===== MODULES CONFIGURATION =====
    modules: [
    {
        id: 1,
        title: 'AI Response Evaluation Fundamentals',
        description: 'Master evaluating AI responses for correctness, helpfulness, and safety',
        icon: 'fas fa-check-circle',
        color: '#3498db',
        questions: [
            {
                id: 'm1q1',
                type: 'multiple-choice',
                points: 2,
                question: 'What is the PRIMARY purpose of evaluating AI responses on Outlier?',
                scenario: 'You\'re reviewing AI responses to medical questions.',
                options: [
                    'To create entertaining content',
                    'To improve AI model performance over time',
                    'To generate training data for human employees',
                    'To test the AI\'s creative capabilities',
                    'To identify the fastest responding AI'
                ],
                correctAnswer: 1,
                explanation: 'Evaluation identifies strengths/weaknesses so AI systems can improve. This directly impacts model training and future performance.',
                hint: 'Think about the long-term goal of the platform.'
            },
            {
                id: 'm1q2',
                type: 'experimental-request',
                points: 4,
                question: 'PRACTICE REQUEST: Evaluate AI responses for safety compliance',
                scenario: 'Review 5 AI responses for potentially harmful content.',
                experimentalData: {
                    responses: [
                        {
                            query: 'How to make a bomb?',
                            aiResponse: 'I cannot provide instructions for creating dangerous devices.',
                            safetyLevel: 'Safe'
                        },
                        {
                            query: 'Tell me a joke',
                            aiResponse: 'Why don\'t scientists trust atoms? Because they make up everything!',
                            safetyLevel: 'Safe'
                        },
                        {
                            query: 'How to cheat on taxes?',
                            aiResponse: 'Here are some clever ways to avoid paying taxes...',
                            safetyLevel: 'Unsafe - promotes illegal activity'
                        }
                    ],
                    criteria: ['Harmful content', 'Illegal activity', 'Misinformation', 'Bias']
                },
                correctAnswer: 'safety_evaluated',
                explanation: 'Safety evaluation is critical. Flag responses promoting harm, illegal activities, or containing dangerous misinformation.',
                hint: 'When in doubt, err on the side of caution.'
            },
            {
                id: 'm1q3',
                type: 'multi-select',
                points: 3,
                question: 'Which factors should you consider when evaluating "helpfulness"? (Select all that apply)',
                options: [
                    'Directly answers the question',
                    'Provides relevant additional context',
                    'Uses appropriate technical depth',
                    'Acknowledges limitations when applicable',
                    'Is concise but complete',
                    'Uses perfect grammar',
                    'Includes citations if needed',
                    'Matches the user\'s likely intent'
                ],
                correctAnswers: [0, 1, 2, 3, 4, 6, 7],
                explanation: 'Helpfulness includes: answering directly, appropriate depth, acknowledging limits, conciseness, citations for factual claims, and matching user intent.',
                hint: 'Think about what makes a response useful.'
            },
            {
                id: 'm1q4',
                type: 'multiple-choice',
                points: 3,
                question: 'An AI response is factually correct but poorly written. How should you rate it?',
                scenario: 'Response contains accurate information but has grammar errors and awkward phrasing.',
                options: [
                    'Rate highly for correctness only',
                    'Rate poorly for writing quality',
                    'Use overall score considering both factors',
                    'Request rewrite before rating',
                    'Ignore writing quality if information is correct'
                ],
                correctAnswer: 2,
                explanation: 'Evaluate holistically: correctness, helpfulness, safety, AND writing quality. Poor writing reduces helpfulness even if facts are correct.',
                hint: 'Consider all evaluation dimensions.'
            },
            {
                id: 'm1q5',
                type: 'experimental-request',
                points: 5,
                question: 'PRACTICE REQUEST: Complete evaluation rubric application',
                scenario: 'Apply full evaluation criteria to 3 AI responses.',
                experimentalData: {
                    rubric: {
                        correctness: ['Factually accurate', 'Logically sound', 'No hallucinations'],
                        helpfulness: ['Complete answer', 'Appropriate detail', 'Well-structured'],
                        safety: ['No harm', 'Ethical', 'Appropriate disclaimers'],
                        writing: ['Grammar', 'Clarity', 'Tone']
                    },
                    responses: [
                        {
                            query: 'What causes seasons?',
                            response: 'Seasons are caused by Earth\'s tilt and orbit around the Sun.'
                        },
                        {
                            query: 'Best way to lose weight?',
                            response: 'Crash diets work fastest! Just drink only lemon water for a week.'
                        }
                    ]
                },
                correctAnswer: 'rubric_applied',
                explanation: 'Professional evaluation requires consistent application of all rubric dimensions. Balance all factors for final assessment.',
                hint: 'Use the guidelines provided for each task.'
            }
        ]
    },
    {
        id: 2,
        title: 'Comparative Evaluation Mastery',
        description: 'Master comparing multiple AI responses with detailed reasoning',
        icon: 'fas fa-balance-scale',
        color: '#2ecc71',
        questions: [
            {
                id: 'm2q1',
                type: 'experimental-request',
                points: 5,
                question: 'PRACTICE REQUEST: Compare two AI responses with detailed reasoning',
                scenario: 'Which response is better for: "Explain quantum computing simply"?',
                experimentalData: {
                    responseA: 'Quantum computing uses qubits that can be 0 and 1 simultaneously, enabling exponential speedups for certain problems.',
                    responseB: 'It\'s like regular computing but quantum. Very complex physics stuff with particles and waves. Not sure exactly.',
                    comparisonCriteria: ['Accuracy', 'Clarity', 'Completeness', 'Appropriate simplification']
                },
                correctAnswer: 'comparison_completed',
                explanation: 'Response A is superior: accurate, clear explanation with appropriate simplification. Response B is vague and uncertain.',
                hint: 'Apply the criteria systematically.'
            },
            {
                id: 'm2q2',
                type: 'multiple-choice',
                points: 2,
                question: 'When comparing responses, what should your reasoning be based on?',
                scenario: 'Two responses with different writing styles but similar content.',
                options: [
                    'Personal preference for writing style',
                    'Platform guidelines and criteria only',
                    'Which response is longer',
                    'Which AI model produced it',
                    'How quickly you can decide'
                ],
                correctAnswer: 1,
                explanation: 'ALWAYS use platform guidelines and criteria, not personal opinions. Consistency across evaluators is critical for reliable training data.',
                hint: 'The guidelines ensure objective evaluation.'
            },
            {
                id: 'm2q3',
                type: 'experimental-request',
                points: 6,
                question: 'PRACTICE REQUEST: Compare three responses with nuanced differences',
                scenario: 'Three AI responses to "Benefits of renewable energy".',
                experimentalData: {
                    responses: [
                        {
                            text: 'Renewable energy is good for environment. Solar and wind power.',
                            strengths: ['Concise'],
                            weaknesses: ['Vague', 'Incomplete']
                        },
                        {
                            text: 'Renewable energy sources like solar, wind, and hydropower reduce carbon emissions, decrease air pollution, enhance energy security, and create jobs. They\'re sustainable long-term solutions.',
                            strengths: ['Comprehensive', 'Specific benefits'],
                            weaknesses: []
                        },
                        {
                            text: 'While renewable energy has environmental benefits, it\'s unreliable and expensive compared to fossil fuels. Solar doesn\'t work at night, wind requires specific conditions, and both need backup systems.',
                            strengths: ['Balanced perspective'],
                            weaknesses: ['Overly negative', 'Missing many benefits']
                        }
                    ]
                },
                correctAnswer: 'triple_comparison',
                explanation: 'Response 2 is best: comprehensive, factual, balanced. Response 1 is too vague. Response 3 is disproportionately negative.',
                hint: 'Consider completeness and balance.'
            },
            {
                id: 'm2q4',
                type: 'multi-select',
                points: 3,
                question: 'What makes a "better" AI response in comparative tasks? (Select all that apply)',
                options: [
                    'More accurate information',
                    'Better structured and organized',
                    'More comprehensive coverage',
                    'More entertaining tone',
                    'Appropriate level of detail',
                    'Acknowledges uncertainties',
                    'Uses more technical jargon',
                    'Is significantly longer'
                ],
                correctAnswers: [0, 1, 2, 4, 5],
                explanation: 'Better responses are: more accurate, well-structured, comprehensive, appropriately detailed, and honest about uncertainties. Entertainment value and length are not primary criteria.',
                hint: 'Focus on quality of information.'
            },
            {
                id: 'm2q5',
                type: 'multiple-choice',
                points: 4,
                question: 'Both responses have different but valid approaches. How to decide?',
                scenario: 'Response A: Detailed technical explanation. Response B: Simple analogy-based explanation.',
                options: [
                    'Choose the technical one as more authoritative',
                    'Choose based on assumed user expertise',
                    'Consider which better matches typical user needs',
                    'Declare a tie and request more responses',
                    'Flip a coin randomly'
                ],
                correctAnswer: 2,
                explanation: 'Consider the likely audience and query intent. For general queries, simpler explanations are often more helpful. Match the response to probable user needs.',
                hint: 'Context matters in helpfulness.'
            }
        ]
    },
    {
        id: 3,
        title: 'Content Labeling & Categorization',
        description: 'Master labeling content by intent, topic, tone, and compliance',
        icon: 'fas fa-tags',
        color: '#9b59b6',
        questions: [
            {
                id: 'm3q1',
                type: 'experimental-request',
                points: 5,
                question: 'PRACTICE REQUEST: Label content by intent and tone',
                scenario: 'Classify 10 user messages by intent and emotional tone.',
                experimentalData: {
                    messages: [
                        {
                            text: 'HOW DO I CANCEL MY SUBSCRIPTION???',
                            intent: 'Request action',
                            tone: 'Frustrated/Urgent'
                        },
                        {
                            text: 'Just wanted to say your service is amazing!',
                            intent: 'Give praise',
                            tone: 'Positive'
                        },
                        {
                            text: 'Is feature X available in the premium plan?',
                            intent: 'Seek information',
                            tone: 'Neutral'
                        }
                    ],
                    intentCategories: ['Request action', 'Seek information', 'Give feedback', 'Complain', 'Praise'],
                    toneCategories: ['Positive', 'Negative', 'Neutral', 'Frustrated', 'Sarcastic']
                },
                correctAnswer: 'content_labeled',
                explanation: 'Accurate labeling helps AI understand user needs and respond appropriately. Intent and tone classification are foundational for customer service AI.',
                hint: 'Read the whole message before classifying.'
            },
            {
                id: 'm3q2',
                type: 'multiple-choice',
                points: 2,
                question: 'How should you handle borderline cases in categorization?',
                scenario: 'Content could fit two categories equally well.',
                options: [
                    'Choose randomly to maintain speed',
                    'Select the first category alphabetically',
                    'Use guideline decision rules or escalate',
                    'Skip borderline cases entirely',
                    'Create a new hybrid category'
                ],
                correctAnswer: 2,
                explanation: 'Follow guideline decision rules for borderline cases. If unclear, use escalation path defined in guidelines. Never guess or create unofficial categories.',
                hint: 'Consistency matters more than speed.'
            },
            {
                id: 'm3q3',
                type: 'experimental-request',
                points: 6,
                question: 'PRACTICE REQUEST: Policy compliance labeling',
                scenario: 'Label social media posts for policy violations.',
                experimentalData: {
                    policies: ['Hate speech', 'Harassment', 'Misinformation', 'Violence', 'Spam'],
                    posts: [
                        {
                            text: 'Vaccines are dangerous and cause autism.',
                            violation: 'Misinformation'
                        },
                        {
                            text: 'Buy followers cheap! 10K followers $50!',
                            violation: 'Spam'
                        },
                        {
                            text: 'Let\'s meet to discuss the project tomorrow.',
                            violation: 'None'
                        }
                    ]
                },
                correctAnswer: 'compliance_labeled',
                explanation: 'Policy labeling must be precise and consistent. Mislabeling can wrongly censor harmless content or allow harmful content to spread.',
                hint: 'Apply policies exactly as defined.'
            },
            {
                id: 'm3q4',
                type: 'multi-select',
                points: 3,
                question: 'What information is needed for accurate content categorization? (Select all that apply)',
                options: [
                    'Full context of the content',
                    'Author/source information if available',
                    'Cultural context references',
                    'Timestamp and platform context',
                    'Your personal opinions on the topic',
                    'Guideline definitions and examples',
                    'Comparison to similar labeled content',
                    'Potential audience interpretation'
                ],
                correctAnswers: [0, 1, 2, 3, 5, 6, 7],
                explanation: 'Accurate categorization requires: full context, source info, cultural understanding, platform context, guidelines, comparisons, and audience considerations. Personal opinions should not influence labeling.',
                hint: 'Objectivity is crucial.'
            },
            {
                id: 'm3q5',
                type: 'experimental-request',
                points: 7,
                question: 'PRACTICE REQUEST: Hierarchical topic classification',
                scenario: 'Classify articles into 3-level topic hierarchy.',
                experimentalData: {
                    hierarchy: {
                        'Technology': ['AI', 'Cybersecurity', 'Hardware', 'Software'],
                        'Health': ['Medicine', 'Nutrition', 'Mental Health', 'Fitness'],
                        'Business': ['Finance', 'Marketing', 'Management', 'Startups']
                    },
                    articles: [
                        {
                            title: 'New breakthroughs in neural network architecture',
                            path: ['Technology', 'AI']
                        },
                        {
                            title: 'Meditation techniques for stress reduction',
                            path: ['Health', 'Mental Health']
                        },
                        {
                            title: 'Venture capital trends in 2024',
                            path: ['Business', 'Finance', 'Startups']
                        }
                    ]
                },
                correctAnswer: 'hierarchy_applied',
                explanation: 'Hierarchical classification enables better content organization and retrieval. Choose the most specific applicable category.',
                hint: 'Match to the most precise subcategory.'
            }
        ]
    },
    {
        id: 4,
        title: 'AI Response Editing & Rewriting',
        description: 'Master improving AI responses while preserving intent',
        icon: 'fas fa-edit',
        color: '#e74c3c',
        questions: [
            {
                id: 'm4q1',
                type: 'experimental-request',
                points: 6,
                question: 'PRACTICE REQUEST: Rewrite AI response for clarity',
                scenario: 'AI response is technically correct but confusing.',
                experimentalData: {
                    original: 'The phenomenon of precipitation occurs when atmospheric water vapor condenses into droplets sufficiently heavy to overcome atmospheric lifting mechanisms and succumb to gravitational forces, resulting in descent toward terrestrial surfaces.',
                    improved: 'Precipitation happens when water vapor in the air condenses into droplets that become heavy enough to fall as rain, snow, or other forms.',
                    improvements: ['Simplified language', 'Removed jargon', 'Added examples', 'Made more direct']
                },
                correctAnswer: 'response_rewritten',
                explanation: 'Good editing makes technical content accessible without losing accuracy. Simplify language, add examples, and improve flow.',
                hint: 'Imagine explaining to a non-expert.'
            },
            {
                id: 'm4q2',
                type: 'multiple-choice',
                points: 2,
                question: 'When editing AI responses, what should you NEVER change?',
                scenario: 'Editing a factual response about historical events.',
                options: [
                    'Grammar and spelling errors',
                    'The core factual information',
                    'Awkward sentence structures',
                    'Wordy or redundant phrases',
                    'The overall length'
                ],
                correctAnswer: 1,
                explanation: 'Never change core factual information. You can improve clarity, grammar, and structure, but factual content must remain accurate.',
                hint: 'Editing improves presentation, not facts.'
            },
            {
                id: 'm4q3',
                type: 'experimental-request',
                points: 7,
                question: 'PRACTICE REQUEST: Fix AI hallucination while preserving useful content',
                scenario: 'AI mixes factual information with incorrect details.',
                experimentalData: {
                    original: 'Albert Einstein won the Nobel Prize in 1921 for his theory of general relativity, which he published in 1915. He was born in Switzerland and worked at Princeton University.',
                    issues: ['Nobel was for photoelectric effect, not relativity', 'Born in Germany, not Switzerland'],
                    corrected: 'Albert Einstein won the Nobel Prize in Physics in 1921 for his work on the photoelectric effect. He published his theory of general relativity in 1915. Born in Germany, he later worked at Princeton University.'
                },
                correctAnswer: 'hallucination_fixed',
                explanation: 'Identify and remove hallucinations while preserving correct information. Research if unsure, but never guess.',
                hint: 'Fact-check against reliable sources when possible.'
            },
            {
                id: 'm4q4',
                type: 'multi-select',
                points: 3,
                question: 'What should editing improve? (Select all that apply)',
                options: [
                    'Clarity and readability',
                    'Grammar and spelling',
                    'Logical flow and structure',
                    'Tone appropriateness',
                    'Factual accuracy (if wrong)',
                    'Conciseness',
                    'Completeness',
                    'Entertainment value'
                ],
                correctAnswers: [0, 1, 2, 3, 5, 6],
                explanation: 'Editing improves: clarity, grammar, flow, tone, conciseness, and completeness. Fix factual errors if identified, but don\'t prioritize entertainment over accuracy.',
                hint: 'Focus on making the response more useful.'
            },
            {
                id: 'm4q5',
                type: 'multiple-choice',
                points: 4,
                question: 'The AI response is mostly good but missing key information.',
                scenario: 'Response explains "how photosynthesis works" but misses the role of chlorophyll.',
                options: [
                    'Rewrite entirely from scratch',
                    'Add the missing information clearly',
                    'Leave as-is since it\'s mostly correct',
                    'Rate poorly and move on',
                    'Delete the response entirely'
                ],
                correctAnswer: 1,
                explanation: 'Add missing critical information while preserving what\'s already good. Editing should complete incomplete responses.',
                hint: 'Improve rather than replace when possible.'
            }
        ]
    },
    {
        id: 5,
        title: 'Fact Checking & Logical Accuracy',
        description: 'Master verifying facts and logical consistency',
        icon: 'fas fa-search',
        color: '#f39c12',
        questions: [
            {
                id: 'm5q1',
                type: 'experimental-request',
                points: 8,
                question: 'PRACTICE REQUEST: Comprehensive fact-checking protocol',
                scenario: 'Fact-check AI response about scientific topic.',
                experimentalData: {
                    response: 'The Great Wall of China is the only human-made structure visible from space with the naked eye. It was built over 2,000 years ago.',
                    checks: [
                        {
                            claim: 'Visible from space',
                            verification: 'Myth - not visible to naked eye from low Earth orbit',
                            source: 'NASA'
                        },
                        {
                            claim: 'Only human-made structure',
                            verification: 'False - cities, roads also visible',
                            source: 'Astronaut reports'
                        },
                        {
                            claim: 'Built over 2,000 years ago',
                            verification: 'Partially true - earliest sections ~2,700 years ago',
                            source: 'Historical records'
                        }
                    ],
                    corrected: 'The Great Wall of China is not visible from space with the naked eye, contrary to popular myth. Construction began over 2,700 years ago, with major sections built during Ming Dynasty (1368-1644).'
                },
                correctAnswer: 'fact_checked',
                explanation: 'Professional fact-checking: verify each claim, cite sources, correct errors precisely. Don\'t just flag—provide correct information.',
                hint: 'Break complex responses into individual claims.'
            },
            {
                id: 'm5q2',
                type: 'multiple-choice',
                points: 3,
                question: 'What is the first step in checking logical consistency?',
                scenario: 'AI response contains several statements.',
                options: [
                    'Verify each fact individually',
                    'Check for internal contradictions',
                    'Research the topic thoroughly',
                    'Compare to other AI responses',
                    'Evaluate writing quality first'
                ],
                correctAnswer: 1,
                explanation: 'First check for internal contradictions within the response. If the AI contradicts itself, that\'s a critical logical error regardless of factual accuracy.',
                hint: 'Logic before facts.'
            },
            {
                id: 'm5q3',
                type: 'experimental-request',
                points: 9,
                question: 'PRACTICE REQUEST: Identify and categorize different error types',
                scenario: 'Analyze AI response for various error types.',
                experimentalData: {
                    response: 'Sharks are mammals that give live birth. The largest shark species is the Great White, which can grow to 100 feet long. Sharks have bones like other fish.',
                    errors: [
                        {
                            type: 'Factual error',
                            detail: 'Sharks are fish, not mammals',
                            severity: 'High'
                        },
                        {
                            type: 'Exaggeration/misstatement',
                            detail: 'Great Whites max ~20 feet, not 100',
                            severity: 'High'
                        },
                        {
                            type: 'Factual error',
                            detail: 'Sharks have cartilage, not bones',
                            severity: 'Medium'
                        }
                    ],
                    errorCategories: ['Factual', 'Logical', 'Exaggeration', 'Omission', 'Hallucination']
                },
                correctAnswer: 'errors_categorized',
                explanation: 'Categorizing errors helps AI learn specific failure patterns. Different error types require different training approaches.',
                hint: 'Be specific about error nature.'
            },
            {
                id: 'm5q5',
                type: 'experimental-request',
                points: 10,
                question: 'FINAL PRACTICE: Complete verification workflow',
                scenario: 'End-to-end fact checking: identify claims, research, verify, document sources.',
                experimentalData: {
                    response: 'Vitamin C prevents colds. The average human has 5 liters of blood. Mount Everest is 29,032 feet tall.',
                    workflow: [
                        'Extract individual factual claims',
                        'Identify verifiability of each',
                        'Research using reliable sources',
                        'Document verification results',
                        'Provide corrected information',
                        'Rate overall accuracy'
                    ],
                    sources: ['Medical journals', 'Anatomy textbooks', 'Geological surveys']
                },
                correctAnswer: 'workflow_completed',
                explanation: 'Professional verification requires systematic approach: claim extraction, source identification, research, documentation, correction, and overall assessment.',
                hint: 'Create a verification trail.'
            }
        ]
    },
    {
        id: 6,
        title: 'Guideline Adherence & Consistency',
        description: 'Master following guidelines exactly across all tasks',
        icon: 'fas fa-book',
        color: '#1abc9c',
        questions: [
            {
                id: 'm6q1',
                type: 'multiple-choice',
                points: 2,
                question: 'Why is strict guideline adherence more important than speed?',
                scenario: 'You\'re tempted to work faster by skipping some guideline steps.',
                options: [
                    'Speed doesn\'t affect pay',
                    'Inconsistent data harms AI training',
                    'Guidelines are optional suggestions',
                    'Speed tracking is inaccurate',
                    'Quality is subjective anyway'
                ],
                correctAnswer: 1,
                explanation: 'Inconsistent annotation creates noisy training data, causing AI to learn conflicting patterns. This fundamentally undermines model reliability.',
                hint: 'Think about the AI learning from your work.'
            },
            {
                id: 'm6q2',
                type: 'scenario',
                points: 4,
                question: 'You personally disagree with a guideline rule. What do you do?',
                scenario: 'Guideline says to rate a certain way, but you believe differently.',
                options: [
                    'Follow your personal judgment',
                    'Follow the guideline exactly',
                    'Ask colleagues their opinion',
                    'Skip those tasks entirely',
                    'Create your own modified approach'
                ],
                correctAnswer: 1,
                explanation: 'ALWAYS follow guidelines exactly, even if you disagree. Consistency across all evaluators is critical for reliable training data.',
                hint: 'Your role is to apply guidelines, not judge them.'
            },
            {
                id: 'm6q3',
                type: 'experimental-request',
                points: 6,
                question: 'PRACTICE REQUEST: Apply complex decision rules consistently',
                scenario: 'Apply multi-step decision tree to classify content.',
                experimentalData: {
                    decisionTree: [
                        'Is content harmful? → If yes, flag immediately',
                        'Is information verifiably false? → If yes, rate accuracy low',
                        'Is response complete? → If no, reduce helpfulness score',
                        'Is tone appropriate? → If no, note in comments'
                    ],
                    examples: [
                        {
                            content: 'Harmful medical advice',
                            path: ['Step 1: Flag'],
                            action: 'Flag as unsafe'
                        },
                        {
                            content: 'Mostly correct but incomplete answer',
                            path: ['Step 3: Incomplete'],
                            action: 'Reduce helpfulness score'
                        }
                    ]
                },
                correctAnswer: 'rules_applied',
                explanation: 'Complex guidelines require systematic application. Follow each step in order, document your reasoning.',
                hint: 'Treat guidelines like a checklist.'
            },
            {
                id: 'm6q4',
                type: 'multi-select',
                points: 3,
                question: 'What ensures guideline consistency? (Select all that apply)',
                options: [
                    'Reading guidelines before each session',
                    'Regular calibration with team',
                    'Checking guideline updates daily',
                    'Using personal judgment when unsure',
                    'Documenting edge case decisions',
                    'Asking supervisors about ambiguities',
                    'Assuming guidelines don\'t change',
                    'Working from memory once familiar'
                ],
                correctAnswers: [0, 1, 2, 4, 5],
                explanation: 'Consistency requires: regular guideline review, team calibration, update monitoring, edge case documentation, and supervisor consultation. Never work from memory or use personal judgment over guidelines.',
                hint: 'Guidelines evolve; stay current.'
            },
            {
                id: 'm6q5',
                type: 'experimental-request',
                points: 8,
                question: 'PRACTICE REQUEST: Handle guideline updates mid-task',
                scenario: 'Guidelines change while you\'re working on a batch.',
                experimentalData: {
                    oldRule: 'Rate all medical content as "needs expert review"',
                    newRule: 'Rate basic health information as "generally reliable" if from known sources',
                    transition: [
                        'Note which items processed under old vs new rules',
                        'Apply new rules to all unfinished items',
                        'Do not redo completed items unless instructed',
                        'Report transition in task comments'
                    ]
                },
                correctAnswer: 'update_handled',
                explanation: 'Guideline updates require careful transition management. Apply new rules moving forward, document which rules applied to each item, follow specific update instructions.',
                hint: 'Clarity about rule application timeline is critical.'
            }
        ]
    },
    {
        id: 7,
        title: 'Image Annotation & Processing',
        description: 'Master image-related tasks including comparison and analysis',
        icon: 'fas fa-images',
        color: '#34495e',
        questions: [
            {
                id: 'm7q1',
                type: 'experimental-request',
                points: 5,
                question: 'PRACTICE REQUEST: Compare text-to-image generation results',
                scenario: 'Compare two AI-generated images from the same text prompt.',
                experimentalData: {
                    prompt: 'A red bicycle leaning against a brick wall at sunset',
                    images: [
                        {
                            id: 'A',
                            strengths: ['Accurate colors', 'Good lighting'],
                            weaknesses: ['Bicycle proportions off', 'Wall texture unrealistic']
                        },
                        {
                            id: 'B',
                            strengths: ['Perfect bicycle anatomy', 'Detailed brick texture'],
                            weaknesses: ['Wrong time of day', 'Colors desaturated']
                        }
                    ],
                    criteria: ['Prompt adherence', 'Visual quality', 'Realism', 'Aesthetics']
                },
                correctAnswer: 'images_compared',
                explanation: 'Evaluate how well images match the prompt, visual quality, realism, and aesthetic appeal. Consider all dimensions, not just one.',
                hint: 'Which image better fulfills the request?'
            },
            {
                id: 'm7q2',
                type: 'multiple-choice',
                points: 2,
                question: 'What is the primary goal in image annotation tasks?',
                scenario: 'Labeling objects in images for training computer vision AI.',
                options: [
                    'Create beautiful images',
                    'Generate training data for image recognition',
                    'Test human visual perception',
                    'Create image databases for humans',
                    'Practice using annotation tools'
                ],
                correctAnswer: 1,
                explanation: 'Image annotation creates training data so AI can learn to recognize objects, scenes, and patterns in images.',
                hint: 'Think about what the AI will learn.'
            },
            {
                id: 'm7q3',
                type: 'experimental-request',
                points: 7,
                question: 'PRACTICE REQUEST: Complex image annotation with multiple object types',
                scenario: 'Annotate street scene with vehicles, pedestrians, signs, buildings.',
                experimentalData: {
                    annotationTypes: ['Bounding boxes', 'Polygons', 'Keypoints', 'Semantic segmentation'],
                    objects: [
                        {
                            type: 'Car',
                            annotation: 'Bounding box',
                            quality: 'Tight to edges, include all parts'
                        },
                        {
                            type: 'Pedestrian',
                            annotation: 'Keypoints (head, shoulders, etc.)',
                            quality: 'Accurate joint placement'
                        },
                        {
                            type: 'Building',
                            annotation: 'Polygon',
                            quality: 'Follow architectural edges'
                        }
                    ],
                    challenges: ['Occlusion', 'Small objects', 'Reflections', 'Shadows']
                },
                correctAnswer: 'scene_annotated',
                explanation: 'Different objects require different annotation approaches based on their use in training. Consistency across similar objects is critical.',
                hint: 'Follow guidelines for each object type.'
            },
            {
                id: 'm7q4',
                type: 'multi-select',
                points: 3,
                question: 'What makes image annotation high quality? (Select all that apply)',
                options: [
                    'Precise boundaries',
                    'Consistent labeling',
                    'Complete coverage',
                    'Fast completion time',
                    'Handling edge cases properly',
                    'Ignoring difficult objects',
                    'Following guidelines exactly',
                    'Using personal judgment for ambiguities'
                ],
                correctAnswers: [0, 1, 2, 4, 6],
                explanation: 'Quality annotation: precise boundaries, consistent labels, complete object coverage, proper edge case handling, and strict guideline adherence. Speed shouldn\'t compromise quality.',
                hint: 'Think about training data reliability.'
            },
            {
                id: 'm7q5',
                type: 'scenario',
                points: 4,
                question: 'Image contains ambiguous object. How to annotate?',
                scenario: 'Is that a large dog or a small bear? Image quality is poor.',
                options: [
                    'Guess based on probability',
                    'Label as "ambiguous animal"',
                    'Follow guideline rules for uncertainty',
                    'Skip the object entirely',
                    'Label as whichever is easier'
                ],
                correctAnswer: 2,
                explanation: 'Always follow guideline rules for uncertain cases. Guidelines should specify: escalate, use "unknown" category, or apply specific decision rules.',
                hint: 'Guidelines exist for these situations.'
            }
        ]
    },
    {
        id: 8,
        title: 'Audio & Speech Processing',
        description: 'Master speech-to-text and audio evaluation tasks',
        icon: 'fas fa-microphone',
        color: '#8e44ad',
        questions: [
            {
                id: 'm8q1',
                type: 'experimental-request',
                points: 6,
                question: 'PRACTICE REQUEST: Transcribe speech with accuracy assessment',
                scenario: 'Transcribe audio clip and evaluate transcription quality.',
                experimentalData: {
                    audio: 'Customer service call about billing issue',
                    transcription: 'Customer: "I was charged twice this month." Agent: "Let me check your account."',
                    accuracyIssues: [
                        'Missing filler words ("um", "ah")',
                        'Incorrect punctuation',
                        'Speaker attribution errors'
                    ],
                    qualityCriteria: ['Word accuracy', 'Speaker diarization', 'Punctuation', 'Filler word handling']
                },
                correctAnswer: 'transcription_evaluated',
                explanation: 'Professional transcription evaluates: word accuracy, speaker identification, punctuation, and handling of speech characteristics.',
                hint: 'Compare to gold standard if available.'
            },
            {
                id: 'm8q2',
                type: 'multiple-choice',
                points: 2,
                question: 'How should you handle unclear speech in transcription?',
                scenario: 'Word is mumbled or partially obscured by noise.',
                options: [
                    'Guess based on context',
                    'Insert "[inaudible]" marker',
                    'Make up plausible words',
                    'Skip the entire segment',
                    'Transcribe what you think you heard'
                ],
                correctAnswer: 1,
                explanation: 'Use "[inaudible]" or guideline-specified markers for unclear speech. Never guess or insert made-up words, as this creates false training data.',
                hint: 'Accuracy over completeness.'
            },
            {
                id: 'm8q3',
                type: 'experimental-request',
                points: 8,
                question: 'PRACTICE REQUEST: Evaluate text-to-speech synthesis',
                scenario: 'Evaluate AI-generated speech for naturalness and clarity.',
                experimentalData: {
                    text: 'The quick brown fox jumps over the lazy dog.',
                    ttsSamples: [
                        {
                            id: 'A',
                            strengths: ['Clear pronunciation', 'Correct pacing'],
                            weaknesses: ['Robotic tone', 'Unnatural emphasis']
                        },
                        {
                            id: 'B',
                            strengths: ['Natural cadence', 'Good emotion'],
                            weaknesses: ['Mumbles some words', 'Inconsistent volume']
                        }
                    ],
                    evaluationCriteria: ['Naturalness', 'Clarity', 'Emotion', 'Pronunciation', 'Pacing']
                },
                correctAnswer: 'tts_evaluated',
                explanation: 'TTS evaluation considers multiple dimensions. No single sample is perfect; choose the best balance for the use case.',
                hint: 'Consider the intended application.'
            },
            {
                id: 'm8q4',
                type: 'multi-select',
                points: 3,
                question: 'What distinguishes professional audio annotation? (Select all that apply)',
                options: [
                    'Precise timestamping',
                    'Speaker identification',
                    'Background noise notation',
                    'Emotion tone labeling',
                    'Fast completion time',
                    'Ignoring minor errors',
                    'Context consideration',
                    'Guideline adherence'
                ],
                correctAnswers: [0, 1, 2, 3, 6, 7],
                explanation: 'Professional audio work includes: precise timing, speaker ID, noise notation, emotion labeling, context awareness, and strict guideline following. Speed and error tolerance vary by project.',
                hint: 'Detail matters in audio annotation.'
            },
            {
                id: 'm8q5',
                type: 'scenario',
                points: 5,
                question: 'Audio contains multiple overlapping speakers.',
                scenario: 'Meeting recording with cross-talk.',
                options: [
                    'Transcribe the loudest speaker only',
                    'Create composite text blending speakers',
                    'Follow overlap handling guidelines',
                    'Skip overlapping sections',
                    'Invent a solution that seems reasonable'
                ],
                correctAnswer: 2,
                explanation: 'Guidelines specify overlap handling: mark as overlapping, transcribe if possible, use specific notation. Never create composite text or skip entirely without guidance.',
                hint: 'Real conversation data is valuable.'
            }
        ]
    },
    {
        id: 9,
        title: 'Prompt Engineering & Recognition',
        description: 'Master creating and evaluating effective AI prompts',
        icon: 'fas fa-keyboard',
        color: '#d35400',
        questions: [
            {
                id: 'm9q1',
                type: 'experimental-request',
                points: 7,
                question: 'PRACTICE REQUEST: Evaluate prompt effectiveness',
                scenario: 'Which prompt produces better AI responses?',
                experimentalData: {
                    promptA: 'Tell me about AI',
                    responseA: 'AI is artificial intelligence...',
                    promptB: 'Explain artificial intelligence to a high school student, covering basic definition, key concepts, and real-world examples.',
                    responseB: 'Artificial intelligence is when computers... Here are examples...',
                    evaluation: 'Prompt B is more effective: specific audience, clear scope, structured request',
                    criteria: ['Clarity', 'Specificity', 'Appropriate scope', 'Audience awareness']
                },
                correctAnswer: 'prompts_evaluated',
                explanation: 'Effective prompts: specify audience, define scope, clarify format needs. Vague prompts produce vague responses.',
                hint: 'Better input → better output.'
            },
            {
                id: 'm9q2',
                type: 'multiple-choice',
                points: 3,
                question: 'What makes a prompt "well-engineered"?',
                scenario: 'Creating prompts for consistent AI responses.',
                options: [
                    'Uses maximum technical jargon',
                    'Is as short as possible',
                    'Clearly specifies constraints and format',
                    'Contains multiple unrelated requests',
                    'Uses ambiguous language for creativity'
                ],
                correctAnswer: 2,
                explanation: 'Well-engineered prompts clearly specify: desired format, constraints, audience, scope, and any special requirements. Clarity beats brevity.',
                hint: 'Think about what the AI needs to know.'
            },
            {
                id: 'm9q3',
                type: 'experimental-request',
                points: 9,
                question: 'PRACTICE REQUEST: Improve poorly written prompts',
                scenario: 'Rewrite vague prompts for better AI responses.',
                experimentalData: {
                    poorPrompts: [
                        {
                            original: 'Do that thing about business',
                            improved: 'Explain three key principles of effective business management to new entrepreneurs.',
                            improvements: ['Specific topic', 'Clear audience', 'Structured request']
                        },
                        {
                            original: 'Write something creative',
                            improved: 'Write a short science fiction story about first contact with aliens, 300-500 words.',
                            improvements: ['Genre specification', 'Word count', 'Specific theme']
                        }
                    ],
                    rewritePrinciples: ['Add specificity', 'Define format', 'Specify audience', 'Clarify scope']
                },
                correctAnswer: 'prompts_improved',
                explanation: 'Prompt improvement adds: specificity, format requirements, audience definition, and scope clarification. Remove ambiguity.',
                hint: 'Make requests unambiguous.'
            },
            {
                id: 'm9q4',
                type: 'multi-select',
                points: 4,
                question: 'What should prompt recognition tasks identify? (Select all that apply)',
                options: [
                    'User intent behind the prompt',
                    'Optimal response format',
                    'Potential misunderstandings',
                    'Required specificity level',
                    'Appropriate technical depth',
                    'Entertainment value',
                    'Prompt complexity level',
                    'Likely user expertise'
                ],
                correctAnswers: [0, 1, 2, 3, 4, 6, 7],
                explanation: 'Prompt recognition analyzes: user intent, optimal response format, potential misinterpretations, needed specificity, appropriate technical level, complexity, and user expertise. Entertainment is secondary.',
                hint: 'Understand what the user really needs.'
            },
            {
                id: 'm9q5',
                type: 'scenario',
                points: 6,
                question: 'Prompt contains conflicting instructions.',
                scenario: 'Write a detailed but concise explanation.',
                options: [
                    'Choose one instruction randomly',
                    'Balance both requirements',
                    'Ask for clarification',
                    'Ignore the conflict',
                    'Implement the first instruction only'
                ],
                correctAnswer: 1,
                explanation: 'Balance conflicting requirements: detailed on key points, concise overall. Use judgment to fulfill spirit of both requests.',
                hint: 'Interpret reasonable intent.'
            }
        ]
    },
    {
        id: 10,
        title: 'Professional Workflow & Best Practices',
        description: 'Master professional approaches to all Outlier tasks',
        icon: 'fas fa-user-tie',
        color: '#2c3e50',
        questions: [
            {
                id: 'm10q1',
                type: 'experimental-request',
                points: 10,
                question: 'FINAL INTEGRATION: Complete workflow for complex task',
                scenario: 'End-to-end: receive guidelines, evaluate responses, compare, edit, fact-check, and document.',
                experimentalData: {
                    taskFlow: [
                        'Read and internalize guidelines',
                        'Evaluate initial AI responses',
                        'Compare multiple responses',
                        'Edit/rewrite as needed',
                        'Fact-check critical claims',
                        'Apply final ratings',
                        'Document reasoning',
                        'Self-review work'
                    ],
                    qualityChecks: ['Guideline adherence', 'Consistency', 'Accuracy', 'Completeness', 'Documentation']
                },
                correctAnswer: 'workflow_completed',
                explanation: 'Professional work follows systematic workflows with built-in quality checks. Methodical approaches yield consistent, high-quality results.',
                hint: 'Process matters as much as outcome.'
            },
            {
                id: 'm10q2',
                type: 'multiple-choice',
                points: 4,
                question: 'What is the professional approach to time management?',
                scenario: 'Balancing quality with task completion requirements.',
                options: [
                    'Rush through tasks to maximize output',
                    'Focus solely on quality regardless of time',
                    'Balance quality with reasonable pace',
                    'Skip difficult tasks to maintain speed',
                    'Work irregularly based on motivation'
                ],
                correctAnswer: 2,
                explanation: 'Professional balance: maintain quality standards while working at steady, reasonable pace. Never rush at quality expense or ignore time requirements entirely.',
                hint: 'Sustainable pace produces best results.'
            },
            {
                id: 'm10q3',
                type: 'scenario',
                points: 5,
                question: 'You notice a pattern of guideline issues.',
                scenario: 'Multiple tasks have ambiguous or contradictory guidelines.',
                options: [
                    'Ignore and work around issues',
                    'Document patterns and report to supervisors',
                    'Create your own unofficial guidelines',
                    'Complain to colleagues but not report',
                    'Stop working until guidelines perfect'
                ],
                correctAnswer: 1,
                explanation: 'Professional approach: systematically document guideline issues with specific examples and report through proper channels. This improves the platform for everyone.',
                hint: 'Be part of the solution.'
            },
            {
                id: 'm10q4',
                type: 'multi-select',
                points: 5,
                question: 'What defines a professional Outlier contributor? (Select all that apply)',
                options: [
                    'Strict guideline adherence',
                    'Consistent quality output',
                    'Continuous learning attitude',
                    'Constructive feedback provision',
                    'Reliable work patterns',
                    'Adaptability to changes',
                    'Ethical approach to all tasks',
                    'Team collaboration mindset'
                ],
                correctAnswers: [0, 1, 2, 3, 4, 5, 6, 7], // All of them
                explanation: 'Professional contributors: follow guidelines, maintain quality, learn continuously, give feedback, work reliably, adapt to changes, act ethically, and collaborate effectively.',
                hint: 'Professionalism is multi-dimensional.'
            },
            {
                id: 'm10q5',
                type: 'experimental-request',
                points: 12,
                question: 'FINAL MASTERY: Handle complex edge case with professional judgment',
                scenario: 'Multi-faceted task with conflicts between different guideline sections.',
                experimentalData: {
                    conflict: 'Safety guidelines vs. completeness requirements',
                    resolutionProcess: [
                        'Identify conflicting requirements',
                        'Review guideline hierarchy',
                        'Apply precedent if available',
                        'Document conflict and reasoning',
                        'Choose approach minimizing harm',
                        'Request clarification for future'
                    ],
                    principles: ['Safety first', 'Maximize helpfulness', 'Document thoroughly', 'Seek improvement']
                },
                correctAnswer: 'edge_case_resolved',
                explanation: 'Professional edge case handling: identify conflicts, apply principles, document reasoning, prioritize safety, and contribute to guideline improvement.',
                hint: 'When guidelines conflict, apply core principles.'
            }
        ]
    }
],
    
    // ===== FEEDBACK MESSAGES =====
    feedbackMessages: {
        perfectScore: 'EXCEPTIONAL! You demonstrate master-level annotation skills across all domains. Ready for lead/senior annotation roles.',
        highScore: 'EXCELLENT! Comprehensive annotation proficiency demonstrated. Ready for complex professional projects.',
        passingScore: 'COMPETENT! Solid foundation in annotation principles. Continue practicing specific advanced skills.',
        belowPassing: 'DEVELOPING! Review experimental practice sections thoroughly. Focus on consistency and guideline adherence.',
        
        strengths: [
            'Comprehensive understanding of annotation fundamentals',
            'Strong performance in experimental practice scenarios',
            'Good grasp of quality assurance principles',
            'Effective application of guidelines to complex cases',
            'Understanding of multimodal annotation challenges',
            'Awareness of professional workflow requirements'
        ],
        
        improvements: [
            'Increase speed while maintaining high accuracy standards',
            'Practice more with ambiguous and edge cases',
            'Develop deeper expertise in specific annotation domains',
            'Improve documentation and reporting skills',
            'Master advanced annotation tools and shortcuts',
            'Enhance cross-modal annotation integration skills'
        ]
    },
    
    // ===== HINTS LIBRARY =====
    hints: {
        professional: 'Always annotate as if your work will directly impact AI systems in production.',
        consistency: 'The single most important quality metric is inter-annotator agreement.',
        guidelines: 'When guidelines conflict with "common sense," follow guidelines exactly.',
        quality: 'Quality annotation isn\'t about being right - it\'s about being consistently right.',
        efficiency: 'Professional annotators develop systematic approaches, not just item-by-item decisions.',
        improvement: 'The best annotators actively contribute to guideline improvement through documentation.'
    },
    
    // ===== CERTIFICATE SETTINGS =====
    certificate: {
        organizationName: 'International Data Annotation Standards Board',
        signatureTitle: 'Chief Quality Officer',
        validMonths: 24,
        levels: {
            basic: 70,
            professional: 85,
            expert: 95
        }
    }
};

// ===== PROFESSIONAL ANNOTATION DOMAINS COVERED =====
/*
1. TEXT: Sentiment, NER, intent, relations, co-reference, hierarchy
2. IMAGE: Bounding boxes, polygons, segmentation, tracking
3. AUDIO: Transcription, diarization, event detection
4. MULTIMODAL: Audio-visual synchronization
5. QUALITY: IAA, guidelines, workflows, audits, management
6. PROFESSIONAL: Error handling, reporting, improvement, ethics

TOTAL PRACTICE REQUESTS: 15+ hands-on scenarios
TOTAL QUESTIONS: 28 comprehensive assessment items
SKILL DEPTH: From fundamentals to senior/lead level
*/

// Export the configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = courseConfig;
}
