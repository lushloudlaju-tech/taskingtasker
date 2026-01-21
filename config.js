/**
 * COMPREHENSIVE DATA ANNOTATION TRAINING CONFIGURATION
 * Professional annotation training with maximum question depth and breadth
 */

const courseConfig = {
    // ===== ACCESS CONTROL =====
    accessCodes: ['ANNOTATE2024', 'QUALITYMASTER', 'DATATRAIN', 'AILEARN', 'PRACTICEPRO', 'SKILLBUILD', 'ACCURACY101', 'CONSISTENCY2024'],
    
    // ===== ADMIN SETTINGS =====
    adminEmail: 'training-admin@yourcompany.com',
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
            title: 'Annotation Fundamentals & Quality Principles',
            description: 'Master core concepts, quality metrics, and professional standards',
            icon: 'fas fa-graduation-cap',
            color: '#3498db',
            questions: [
                {
                    id: 'm1q1',
                    type: 'multiple-choice',
                    points: 2,
                    question: 'What is the MOST critical impact of inconsistent data annotation on AI model training?',
                    scenario: 'You\'re working on a sentiment analysis model where different annotators label the same text differently.',
                    options: [
                        'Models train slightly slower',
                        'Computational costs increase by 10-15%',
                        'Models learn conflicting patterns, reducing accuracy and reliability',
                        'Annotation tools require more frequent updates',
                        'Project timelines extend by a few days'
                    ],
                    correctAnswer: 2,
                    explanation: 'Inconsistent annotations create noisy training data where the AI learns conflicting patterns. This fundamentally undermines model accuracy, reliability, and can lead to biased or unpredictable behavior in production.',
                    hint: 'Think about what AI learns from training data.'
                },
                {
                    id: 'm1q2',
                    type: 'experimental-request',
                    points: 4,
                    question: 'PRACTICE REQUEST: Calculate and improve inter-annotator agreement scores',
                    scenario: 'You and 2 colleagues annotated 50 items. Calculate IAA, identify low-agreement items, and propose solutions.',
                    experimentalData: {
                        datasetSize: 50,
                        annotations: [
                            {item: 'Review 1', you: 'Positive', colleague1: 'Positive', colleague2: 'Negative'},
                            {item: 'Review 2', you: 'Neutral', colleague1: 'Neutral', colleague2: 'Neutral'},
                            {item: 'Review 3', you: 'Negative', colleague1: 'Positive', colleague2: 'Negative'},
                            {item: 'Review 4', you: 'Positive', colleague1: 'Positive', colleague2: 'Positive'}
                        ],
                        metrics: ['Cohen\'s Kappa', 'Fleiss\' Kappa', 'Percentage Agreement'],
                        targetIAA: 0.85
                    },
                    correctAnswer: 'iaa_improved',
                    explanation: 'Inter-annotator agreement (IAA) measures annotation consistency. Professional projects require κ > 0.80. Low agreement indicates ambiguous guidelines, unclear examples, or insufficient training.',
                    hint: 'High IAA indicates reliable training data.'
                },
                {
                    id: 'm1q3',
                    type: 'multi-select',
                    points: 3,
                    question: 'Which quality metrics are ESSENTIAL for professional annotation projects? (Select all that apply)',
                    options: [
                        'Inter-annotator agreement (IAA) scores',
                        'Annotations per hour (productivity rate)',
                        'Accuracy against gold standard test sets',
                        'Time spent per annotation task',
                        'Consistency across similar item types',
                        'Documentation rate of edge cases',
                        'Tool proficiency score',
                        'Revision/error rate after review'
                    ],
                    correctAnswers: [0, 2, 4, 5, 7],
                    explanation: 'Professional annotation prioritizes quality metrics: IAA measures team consistency, accuracy against gold standards measures correctness, consistency measures reliability, documentation improves guidelines, and low revision rates indicate mastery.',
                    hint: 'Focus on metrics that ensure reliable training data.'
                },
                {
                    id: 'm1q4',
                    type: 'scenario',
                    points: 3,
                    question: 'You discover a systematic error in your annotations from last week. What is the COMPLETE professional response?',
                    scenario: 'After guideline clarification, you realize you\'ve mislabeled 200+ items over 3 days.',
                    options: [
                        'Correct future annotations but leave past errors',
                        'Document the error pattern and quietly fix what you can',
                        'Immediately notify project lead, document scope, request correction window, and propose guideline update',
                        'Ask colleagues to help you fix errors without reporting',
                        'Blend corrections into normal work to avoid detection'
                    ],
                    correctAnswer: 2,
                    explanation: 'Professional annotation requires transparency about errors. Full disclosure allows: 1) Error impact assessment, 2) Systematic correction, 3) Guideline improvement, 4) Prevention of similar errors.',
                    hint: 'Consider data integrity and continuous improvement.'
                },
                {
                    id: 'm1q5',
                    type: 'experimental-request',
                    points: 5,
                    question: 'PRACTICE REQUEST: Develop annotation guidelines from project requirements',
                    scenario: 'Create guidelines for "customer intent classification" based on business requirements document.',
                    experimentalData: {
                        requirements: [
                            'Classify emails into: Purchase Inquiry, Technical Support, Billing Issue, Feedback, Other',
                            'Handle ambiguous cases with escalation path',
                            'Define clear examples for each category',
                            'Include edge case handling procedures'
                        ],
                        deliverables: ['Category definitions', 'Decision flowchart', 'Example bank', 'Quality checklist']
                    },
                    correctAnswer: 'guidelines_created',
                    explanation: 'Guideline creation is advanced professional skill. Effective guidelines include: clear definitions, representative examples, decision rules, edge case procedures, and quality checks.',
                    hint: 'Guidelines should enable consistent decisions by multiple annotators.'
                }
            ]
        },
        {
            id: 2,
            title: 'Text Annotation Mastery',
            description: 'Comprehensive text annotation across domains and complexity levels',
            icon: 'fas fa-file-alt',
            color: '#2ecc71',
            questions: [
                {
                    id: 'm2q1',
                    type: 'experimental-request',
                    points: 5,
                    question: 'PRACTICE REQUEST: Full-text sentiment analysis with nuanced emotional labels',
                    scenario: 'Annotate 15 customer messages with: Positive, Negative, Neutral, Mixed-Positive, Mixed-Negative, Sarcastic-Positive, Sarcastic-Negative.',
                    experimentalData: [
                        {
                            id: 'msg1',
                            text: 'The product is amazing! Works perfectly, though shipping was a bit slow.',
                            correctLabels: ['Mixed-Positive'],
                            explanation: 'Overall positive with minor negative aspect requires mixed-positive label'
                        },
                        {
                            id: 'msg2',
                            text: 'Oh great, another bug. Just what I needed today.',
                            correctLabels: ['Sarcastic-Negative'],
                            explanation: 'Sarcasm with negative intent requires special handling'
                        },
                        {
                            id: 'msg3',
                            text: 'Please send invoice to accounting@company.com.',
                            correctLabels: ['Neutral'],
                            explanation: 'Pure transactional message without emotional content'
                        },
                        {
                            id: 'msg4', 
                            text: 'Terrible experience from start to finish. Will never use again.',
                            correctLabels: ['Negative'],
                            explanation: 'Clear negative sentiment throughout'
                        },
                        {
                            id: 'msg5',
                            text: 'The app is fantastic! However, the pricing seems high for these features.',
                            correctLabels: ['Mixed-Positive'],
                            explanation: 'Positive overall with specific negative criticism'
                        }
                    ],
                    correctAnswer: 'sentiment_annotated',
                    explanation: 'Professional sentiment analysis requires nuanced understanding beyond simple positive/negative. Mixed sentiments, sarcasm, and contextual emotions require specific handling for accurate AI training.',
                    hint: 'Read the entire message and consider tone, context, and linguistic cues.'
                },
                {
                    id: 'm2q2',
                    type: 'experimental-request',
                    points: 6,
                    question: 'PRACTICE REQUEST: Advanced Named Entity Recognition with entity linking',
                    scenario: 'Annotate entities in news text and link to knowledge base IDs where applicable.',
                    experimentalData: [
                        {
                            id: 'article1',
                            text: 'Microsoft CEO Satya Nadella announced partnership with NVIDIA at CES in Las Vegas.',
                            entities: [
                                {text: 'Microsoft', type: 'ORGANIZATION', kb_id: 'Q2283'},
                                {text: 'Satya Nadella', type: 'PERSON', kb_id: 'Q16269124'},
                                {text: 'NVIDIA', type: 'ORGANIZATION', kb_id: 'Q153978'},
                                {text: 'CES', type: 'EVENT', kb_id: 'Q282028'},
                                {text: 'Las Vegas', type: 'LOCATION', kb_id: 'Q23768'}
                            ],
                            explanation: 'Professional NER includes disambiguation and knowledge base linking'
                        },
                        {
                            id: 'article2',
                            text: 'The Paris Agreement was signed by 195 countries at COP21 in 2015.',
                            entities: [
                                {text: 'Paris Agreement', type: 'TREATY', kb_id: 'Q201559'},
                                {text: '195', type: 'CARDINAL'},
                                {text: 'countries', type: 'NORP'},
                                {text: 'COP21', type: 'EVENT', kb_id: 'Q220746'},
                                {text: '2015', type: 'DATE'}
                            ],
                            explanation: 'Numbers and dates are entities; treaties are specialized entity types'
                        }
                    ],
                    correctAnswer: 'ner_completed',
                    explanation: 'Advanced NER includes: entity typing, boundary detection, overlapping entities, co-reference resolution, and knowledge base linking for entity disambiguation.',
                    hint: 'Consider entity types beyond basic PER/ORG/LOC: dates, numbers, events, products, etc.'
                },
                {
                    id: 'm2q3',
                    type: 'multiple-choice',
                    points: 2,
                    question: 'How should you handle co-reference resolution in annotation?',
                    scenario: 'Text: "Apple announced their new iPhone. The company also revealed updated MacBooks."',
                    options: [
                        'Annotate "Apple" and "The company" as separate ORGANIZATION entities',
                        'Annotate only "Apple" as ORGANIZATION, ignore "The company"',
                        'Annotate "Apple" as ORGANIZATION and link "The company" as referring to same entity',
                        'Annotate both but mark as ambiguous reference',
                        'Skip annotation of pronouns and references entirely'
                    ],
                    correctAnswer: 2,
                    explanation: 'Co-reference resolution is crucial for AI understanding relationships. Professional annotation links referring expressions to their antecedents, enabling models to understand entity continuity.',
                    hint: 'Think about how humans understand text cohesion.'
                },
                {
                    id: 'm2q4',
                    type: 'experimental-request',
                    points: 5,
                    question: 'PRACTICE REQUEST: Intent classification with hierarchical categories',
                    scenario: 'Classify customer service tickets into 3-level hierarchical categories.',
                    experimentalData: {
                        hierarchy: {
                            'Technical Support': ['Software Issue', 'Hardware Problem', 'Connection Error', 'Account Access'],
                            'Billing': ['Invoice Question', 'Payment Issue', 'Refund Request', 'Pricing Inquiry'],
                            'Product Feedback': ['Feature Request', 'Bug Report', 'Usability Issue', 'Performance Feedback']
                        },
                        tickets: [
                            {
                                text: 'My app crashes every time I try to upload photos. This started after latest update.',
                                correctPath: ['Technical Support', 'Software Issue'],
                                explanation: 'Software-specific problem after update'
                            },
                            {
                                text: 'Can you explain the $29.99 charge on my June invoice? It doesn\'t match my plan.',
                                correctPath: ['Billing', 'Invoice Question'],
                                explanation: 'Question about specific invoice charge'
                            },
                            {
                                text: 'The dashboard would be better if it showed weekly summaries automatically.',
                                correctPath: ['Product Feedback', 'Feature Request'],
                                explanation: 'Suggestion for new feature'
                            }
                        ]
                    },
                    correctAnswer: 'hierarchy_applied',
                    explanation: 'Hierarchical classification provides richer data for AI. It enables routing to appropriate teams, priority assignment, and automated response generation at appropriate specificity levels.',
                    hint: 'Match the most specific applicable category in the hierarchy.'
                },
                {
                    id: 'm2q5',
                    type: 'multi-select',
                    points: 3,
                    question: 'Which text annotation challenges require special guideline consideration? (Select all that apply)',
                    options: [
                        'Sarcasm and irony detection',
                        'Cultural reference understanding',
                        'Multilingual text handling',
                        'Domain-specific terminology',
                        'Text with spelling/grammar errors',
                        'Highly technical/scientific content',
                        'Short texts with limited context',
                        'Texts with emojis and internet slang'
                    ],
                    correctAnswers: [0, 1, 2, 3, 4, 5, 6, 7], // All of them
                    explanation: 'Professional text annotation addresses ALL these challenges with specific guidelines: sarcasm markers, cultural context notes, translation handling, terminology glossaries, error tolerance rules, technical documentation, context rules, and emoji interpretation guides.',
                    hint: 'Real-world text is messy and diverse.'
                },
                {
                    id: 'm2q6',
                    type: 'experimental-request',
                    points: 6,
                    question: 'PRACTICE REQUEST: Relation extraction between entities',
                    scenario: 'Identify relationships between entities in business news: COMPANY-acquired-COMPANY, PERSON-employed_at-ORGANIZATION, PRODUCT-manufactured_by-COMPANY.',
                    experimentalData: [
                        {
                            text: 'Google acquired Fitbit for $2.1 billion in 2021.',
                            relations: [
                                {
                                    entity1: 'Google',
                                    entity2: 'Fitbit',
                                    relation: 'acquired',
                                    direction: 'subject→object'
                                }
                            ],
                            explanation: 'Acquisition relationship between companies'
                        },
                        {
                            text: 'Elon Musk is the CEO of Tesla and SpaceX.',
                            relations: [
                                {
                                    entity1: 'Elon Musk',
                                    entity2: 'Tesla',
                                    relation: 'employed_at',
                                    direction: 'person→company'
                                },
                                {
                                    entity1: 'Elon Musk',
                                    entity2: 'SpaceX',
                                    relation: 'employed_at',
                                    direction: 'person→company'
                                }
                            ],
                            explanation: 'Employment relationships can be multiple'
                        }
                    ],
                    correctAnswer: 'relations_extracted',
                    explanation: 'Relation extraction builds knowledge graphs. Accuracy requires understanding relationship types, directionality, and handling multiple relations per sentence.',
                    hint: 'Relations often follow specific syntactic patterns.'
                }
            ]
        },
        {
            id: 3,
            title: 'Image & Video Annotation',
            description: 'Comprehensive visual data annotation across modalities',
            icon: 'fas fa-image',
            color: '#9b59b6',
            questions: [
                {
                    id: 'm3q1',
                    type: 'experimental-request',
                    points: 6,
                    question: 'PRACTICE REQUEST: Bounding box annotation with occlusion handling',
                    scenario: 'Draw precise bounding boxes around all vehicles in traffic scene, handling occluded and partial vehicles.',
                    experimentalData: {
                        imageDescription: 'Busy intersection with cars, trucks, motorcycles. Some vehicles partially hidden behind others.',
                        challenges: [
                            'Partial visibility at image edges',
                            'Occlusion by other vehicles',
                            'Varied vehicle sizes and angles',
                            'Different vehicle types (car/truck/motorcycle)'
                        ],
                        qualityCriteria: [
                            'Tight boxes (minimal background)',
                            'Include partially visible vehicles',
                            'Consistent box style across all',
                            'Correct vehicle type labels'
                        ]
                    },
                    correctAnswer: 'boxes_drawn',
                    explanation: 'Professional bounding boxes require: tight fit around objects, handling partial visibility, consistent occlusion rules, and accurate multi-class labeling. These boxes train object detection models.',
                    hint: 'Include partially visible objects if recognizable.'
                },
                {
                    id: 'm3q2',
                    type: 'multiple-choice',
                    points: 2,
                    question: 'What is the CORRECT approach for polygon annotation of irregular objects?',
                    scenario: 'You need to annotate trees in aerial imagery with precise canopy boundaries.',
                    options: [
                        'Use bounding boxes - polygons take too long',
                        'Draw rough circles around each tree',
                        'Create precise polygons following canopy edges with appropriate vertex density',
                        'Annotate only fully visible trees',
                        'Use automated tools without verification'
                    ],
                    correctAnswer: 2,
                    explanation: 'Polygon annotation for irregular objects requires balance: enough vertices for accuracy, not so many as to be inefficient. Professional work follows edge contours while maintaining reasonable annotation speed.',
                    hint: 'Precision matters for segmentation models.'
                },
                {
                    id: 'm3q3',
                    type: 'experimental-request',
                    points: 7,
                    question: 'PRACTICE REQUEST: Semantic segmentation of street scenes',
                    scenario: 'Segment image into: Road, Sidewalk, Building, Vegetation, Sky, Vehicle, Person, Traffic Sign.',
                    experimentalData: {
                        sceneComplexity: 'Urban street with buildings, cars, pedestrians, trees, traffic signs',
                        segmentationRules: [
                            'Pixel-perfect boundaries between classes',
                            'Handle ambiguous boundaries (e.g., grass between sidewalk cracks)',
                            'Consistent class labeling across similar objects',
                            'Small objects still get full segmentation'
                        ],
                        qualityMetrics: ['Pixel accuracy', 'Boundary precision', 'Class consistency']
                    },
                    correctAnswer: 'segmentation_completed',
                    explanation: 'Semantic segmentation trains models for self-driving cars, AR, and medical imaging. Requires pixel-level accuracy, consistent class application, and handling of edge cases and ambiguous boundaries.',
                    hint: 'Every pixel must be classified, including background.'
                },
                {
                    id: 'm3q4',
                    type: 'multi-select',
                    points: 3,
                    question: 'Which factors MOST affect image annotation quality? (Select all that apply)',
                    options: [
                        'Annotation tool precision and zoom capability',
                        'Monitor resolution and color accuracy',
                        'Guideline clarity for edge cases',
                        'Annotator visual acuity and attention to detail',
                        'Image resolution and quality',
                        'Time pressure and productivity requirements',
                        'Training on specific object characteristics',
                        'Consistency in handling similar visual patterns'
                    ],
                    correctAnswers: [0, 1, 2, 3, 4, 6, 7],
                    explanation: 'Image annotation quality depends on: tool capabilities, display quality, clear guidelines, annotator skills, source image quality, proper training on object characteristics, and visual pattern consistency. Time pressure can reduce quality.',
                    hint: 'Consider both human and technical factors.'
                },
                {
                    id: 'm3q5',
                    type: 'experimental-request',
                    points: 8,
                    question: 'PRACTICE REQUEST: Video annotation with object tracking',
                    scenario: 'Track 5 pedestrians across 30 frames of surveillance footage with consistent IDs.',
                    experimentalData: {
                        videoLength: '30 frames (approx. 1 second at 30fps)',
                        objects: ['Pedestrian 1', 'Pedestrian 2', 'Pedestrian 3', 'Pedestrian 4', 'Pedestrian 5'],
                        challenges: [
                            'Occlusion when pedestrians pass behind objects',
                            'ID maintenance across frames',
                            'Consistent bounding box size as people move',
                            'Handling entering/exiting frame'
                        ],
                        trackingRules: ['Maintain ID unless object leaves frame > 10 frames', 'Handle temporary occlusions', 'Smooth box transitions']
                    },
                    correctAnswer: 'tracking_completed',
                    explanation: 'Video annotation with tracking trains models for surveillance, sports analysis, and autonomous vehicles. Requires consistent ID assignment, handling occlusions, and smooth trajectory annotation.',
                    hint: 'Object permanence matters - IDs continue through brief occlusions.'
                },
                {
                    id: 'm3q6',
                    type: 'scenario',
                    points: 3,
                    question: 'You encounter ambiguous visual data. What\'s the professional approach?',
                    scenario: 'Medical image shows abnormality that could be either benign or malignant based on current guidelines.',
                    options: [
                        'Make best guess based on experience',
                        'Label as ambiguous and move on',
                        'Consult senior annotator or medical expert per guidelines',
                        'Skip medical images entirely',
                        'Label randomly to maintain productivity'
                    ],
                    correctAnswer: 2,
                    explanation: 'Medical and other high-stakes annotation requires expert consultation for ambiguity. Professional protocols define escalation paths for uncertain cases to ensure annotation accuracy and patient safety.',
                    hint: 'Some domains have zero tolerance for guessing.'
                }
            ]
        },
        {
            id: 4,
            title: 'Audio & Multimodal Annotation',
            description: 'Audio processing, speech recognition, and cross-modal annotation',
            icon: 'fas fa-volume-up',
            color: '#e74c3c',
            questions: [
                {
                    id: 'm4q1',
                    type: 'experimental-request',
                    points: 5,
                    question: 'PRACTICE REQUEST: Speech-to-text transcription with speaker diarization',
                    scenario: 'Transcribe customer service call with multiple speakers, identifying speaker changes and timestamps.',
                    experimentalData: {
                        audioDescription: '5-minute customer service call with agent and customer',
                        requirements: [
                            'Accurate verbatim transcription',
                            'Speaker identification (Agent/Customer)',
                            'Timestamp every speaker change',
                            'Note non-speech sounds (hold music, typing)',
                            'Mark unclear speech segments'
                        ],
                        qualityStandards: ['>95% word accuracy', 'Correct speaker labels', 'Precise timestamps (±0.5s)']
                    },
                    correctAnswer: 'transcription_completed',
                    explanation: 'Professional transcription includes: verbatim accuracy, speaker diarization, timestamping, and notation of audio characteristics. This trains speech recognition and conversational AI systems.',
                    hint: 'Listen multiple times for accuracy on difficult segments.'
                },
                {
                    id: 'm4q2',
                    type: 'multiple-choice',
                    points: 2,
                    question: 'How should you handle overlapping speech in audio annotation?',
                    scenario: 'Two speakers talking simultaneously in interview recording.',
                    options: [
                        'Transcribe only the louder speaker',
                        'Guess what was said based on context',
                        'Mark segment as "overlapping speech" and transcribe if possible, otherwise note inaudible',
                        'Skip overlapping segments entirely',
                        'Create composite transcription blending both speakers'
                    ],
                    correctAnswer: 2,
                    explanation: 'Professional audio annotation protocols define handling of overlapping speech: mark the occurrence, attempt transcription if discernible, otherwise note as inaudible. Never guess or create composite text.',
                    hint: 'Accuracy over completeness for unclear segments.'
                },
                {
                    id: 'm4q3',
                    type: 'experimental-request',
                    points: 6,
                    question: 'PRACTICE REQUEST: Audio event detection and classification',
                    scenario: 'Identify and timestamp all sound events in home environment recording.',
                    experimentalData: {
                        audioClip: '10-minute recording of home environment',
                        eventTypes: ['Door closing', 'Footsteps', 'Phone ringing', 'Conversation', 'Appliance noise', 'Pet sounds', 'Vehicle passing'],
                        requirements: [
                            'Identify event type',
                            'Timestamp start and end',
                            'Note intensity (loud/medium/quiet)',
                            'Mark overlapping events',
                            'Identify unknown sounds'
                        ]
                    },
                    correctAnswer: 'events_annotated',
                    explanation: 'Audio event detection trains smart home systems, security monitoring, and environmental monitoring. Requires precise timing, accurate classification, and handling of overlapping/complex soundscapes.',
                    hint: 'Train your ear to distinguish similar sounds (e.g., door close vs cabinet close).'
                },
                {
                    id: 'm4q4',
                    type: 'experimental-request',
                    points: 7,
                    question: 'PRACTICE REQUEST: Multimodal annotation linking audio to visual events',
                    scenario: 'Annotate video with synchronized audio, linking sounds to visual sources.',
                    experimentalData: {
                        videoDescription: 'Street scene with visual and audio events',
                        synchronizationTasks: [
                            'Match car horn sound to specific vehicle',
                            'Link pedestrian speech to visible person',
                            'Connect siren sound to emergency vehicle',
                            'Identify off-screen sound sources',
                            'Time-align visual actions with corresponding sounds'
                        ],
                        challenge: 'Sounds may come from off-screen sources'
                    },
                    correctAnswer: 'multimodal_linked',
                    explanation: 'Multimodal annotation trains AI to understand relationships between sight and sound. Requires temporal alignment, source identification (even off-screen), and understanding of audio-visual causality.',
                    hint: 'Consider sound propagation and visual evidence together.'
                },
                {
                    id: 'm4q5',
                    type: 'multi-select',
                    points: 3,
                    question: 'Which audio annotation quality issues are MOST critical to prevent? (Select all that apply)',
                    options: [
                        'Inaccurate timestamps (>1 second error)',
                        'Misidentifying speaker gender/age',
                        'Missing non-speech audio events',
                        'Over-transcribing inaudible segments',
                        'Inconsistent transcription style',
                        'Ignoring audio quality issues in source',
                        'Failing to note background noise',
                        'Using text normalization inconsistently'
                    ],
                    correctAnswers: [0, 2, 3, 4, 7],
                    explanation: 'Critical audio annotation errors include: timing inaccuracies (breaks synchronization), missing events (incomplete data), over-transcription (inserting false data), inconsistent style (breaks model training), and irregular normalization (inconsistent training examples).',
                    hint: 'Consider what would mis-train an AI system.'
                }
            ]
        },
        {
            id: 5,
            title: 'Advanced Annotation & Quality Assurance',
            description: 'Complex annotation scenarios, quality systems, and professional standards',
            icon: 'fas fa-chart-line',
            color: '#f39c12',
            questions: [
                {
                    id: 'm5q1',
                    type: 'experimental-request',
                    points: 8,
                    question: 'PRACTICE REQUEST: Complete annotation project with full quality pipeline',
                    scenario: 'End-to-end project: Annotate dataset, perform self-QA, peer review, adjudicate disagreements, and produce quality report.',
                    experimentalData: {
                        projectScope: '100 text items requiring sentiment + entity annotation',
                        workflow: [
                            'Initial annotation (you)',
                            'Self-quality check (20% sample)',
                            'Peer review (colleague)',
                            'Disagreement adjudication',
                            'Final quality metrics calculation',
                            'Project report generation'
                        ],
                        deliverables: [
                            'Annotated dataset',
                            'Quality metrics report',
                            'Disagreement analysis',
                            'Guideline improvement suggestions'
                        ]
                    },
                    correctAnswer: 'project_delivered',
                    explanation: 'Professional annotation involves complete workflows: annotation, multiple review stages, disagreement resolution, metric calculation, and reporting. This ensures production-ready training data.',
                    hint: 'Quality is a process, not just individual accuracy.'
                },
                {
                    id: 'm5q2',
                    type: 'multiple-choice',
                    points: 3,
                    question: 'What is the optimal review sampling strategy for quality assurance?',
                    scenario: 'You need to establish QA process for 10,000 item annotation project.',
                    options: [
                        'Review 100% of all annotations',
                        'Random sample of 5% across all annotators',
                        'Stratified sample: higher rate for new annotators, lower for experienced',
                        'Review only items flagged as difficult by annotators',
                        'No review - trust annotator self-assessment'
                    ],
                    correctAnswer: 2,
                    explanation: 'Professional QA uses stratified sampling: higher review rates for new/struggling annotators, lower for consistent performers. This optimizes QA resources while maintaining quality standards and providing targeted feedback.',
                    hint: 'Resources should focus where quality risk is highest.'
                },
                {
                    id: 'm5q3',
                    type: 'experimental-request',
                    points: 9,
                    question: 'PRACTICE REQUEST: Create comprehensive annotation guidelines from scratch',
                    scenario: 'Develop complete guidelines for "social media content moderation" including: categories, examples, edge cases, decision trees, and quality checks.',
                    experimentalData: {
                        project: 'Social media platform content moderation',
                        sectionsRequired: [
                            'Policy categories and definitions',
                            'Clear vs. borderline examples for each',
                            'Decision flowchart for ambiguous cases',
                            'Context consideration rules',
                            'Cultural sensitivity guidelines',
                            'Quality control procedures',
                            'Appeal and escalation process',
                            'Training materials and quiz'
                        ],
                        stakeholders: ['Legal team', 'Community managers', 'AI engineers', 'Moderators']
                    },
                    correctAnswer: 'guidelines_produced',
                    explanation: 'Professional guideline creation requires: comprehensive coverage, clear examples, decision support tools, consideration of all stakeholders, and built-in quality mechanisms. Good guidelines enable consistent decisions at scale.',
                    hint: 'Guidelines should answer 95% of cases without escalation.'
                },
                {
                    id: 'm5q4',
                    type: 'multi-select',
                    points: 4,
                    question: 'Which elements are CRITICAL for annotation team management? (Select all that apply)',
                    options: [
                        'Regular calibration sessions',
                        'Individual performance dashboards',
                        'Anonymous error reporting system',
                        'Guideline version control',
                        'Cross-training on multiple projects',
                        'Burnout prevention measures',
                        'Competitive rankings with prizes',
                        'Continuous guideline improvement process'
                    ],
                    correctAnswers: [0, 1, 2, 3, 4, 5, 7],
                    explanation: 'Effective annotation team management requires: calibration (maintains consistency), performance tracking (identifies needs), psychological safety (encourages error reporting), version control (ensures guideline consistency), cross-training (builds skills), burnout prevention (maintains quality), and continuous improvement (evolves with needs).',
                    hint: 'Consider both quality systems and human factors.'
                },
                {
                    id: 'm5q5',
                    type: 'scenario',
                    points: 4,
                    question: 'You need to improve annotation throughput while maintaining quality. What approach works BEST?',
                    scenario: 'Project deadline approaching, current rate won\'t meet timeline. Team of 10 annotators.',
                    options: [
                        'Increase daily quotas and offer bonuses for speed',
                        'Implement tool shortcuts and batch processing',
                        'Reduce quality checks to save time',
                        'Add more annotators without proper training',
                        'Analyze bottlenecks, optimize workflow, provide efficiency training, maintain QA sampling'
                    ],
                    correctAnswer: 4,
                    explanation: 'Professional throughput improvement involves: bottleneck analysis, workflow optimization, efficiency training, and maintained quality checks. Speed bonuses incentivize errors, reduced QA risks quality, untrained annotators create inconsistency.',
                    hint: 'Sustainable improvement addresses root causes.'
                },
                {
                    id: 'm5q6',
                    type: 'experimental-request',
                    points: 10,
                    question: 'FINAL PRACTICE: Full annotation audit and improvement plan',
                    scenario: 'Audit completed project, identify quality issues, root causes, and create improvement plan.',
                    experimentalData: {
                        auditFindings: [
                            'IAA dropped from 0.85 to 0.72 in week 3',
                            'Certain edge cases have 40% disagreement rate',
                            'New annotators performing 15% below experienced',
                            'Specific guideline section cited as confusing'
                        ],
                        deliverables: [
                            'Root cause analysis',
                            'Immediate corrective actions',
                            'Guideline revision plan',
                            'Training enhancement proposal',
                            'QA process improvements',
                            'Success metrics for improvements'
                        ]
                    },
                    correctAnswer: 'audit_completed',
                    explanation: 'Professional annotation management requires systematic auditing: identify issues, determine root causes, implement targeted improvements, and measure effectiveness. Continuous improvement cycle ensures long-term quality.',
                    hint: 'Treat annotation as a manufacturing process for data.'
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
