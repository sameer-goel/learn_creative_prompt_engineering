// Game State Management
class PromptEngineeringGame {
    constructor() {
        this.currentLevel = 0;
        this.currentQuestion = 0;
        this.gameData = null;
        this.init();
    }

    async init() {
        await this.loadGameData();
        this.bindEvents();
        this.showScreen('welcome-screen');
    }

    async loadGameData() {
        // Use hard-coded data directly to avoid CORS issues
        this.gameData = this.getFallbackData();
    }

    getFallbackData() {
        return {
            levels: [
                {
                    id: 1,
                    title: "Level 1: The Power of Creative Prompting",
                    story: "I've never been a traditional reader. Books always felt like a marathon I couldn't finish. But one day, I flipped the script. I turned ChatGPT into the author, made it ask me questions instead of giving lectures, and suddenly—I was learning deeply, joyfully, and on my terms. With this prompt, I was literally having a one-on-one coaching session with Einstein.",
                    prompt: "Book-author-as-mentor prompt (AI asks me rights questions to tinker, which lead me to grap the book in best possible ways)",
                    benefits: ["Non-linear learning", "Persona flexibility", "Joyful curiosity"],
                    image: "images/level1.png",
                    questions: [
                        {
                            question: "What was the key transformation in this creative prompting approach?",
                            options: ["Making AI ask questions instead of giving lectures", "Reading multiple books simultaneously", "Taking detailed notes while reading", "Setting reading time limits"],
                            correct: 0
                        },
                        {
                            question: "Which benefit best captures the essence of creative prompting?",
                            options: ["Faster reading speed", "Joyful curiosity", "Better memory retention", "Improved focus"],
                            correct: 1
                        }
                    ]
                },
                {
                    id: 2,
                    title: "Level 2: Don't Assume, Ask Deeper",
                    story: "I noticed AI gave great answers—but only to familiar, popular problems. When I asked something unique, it often assumed too much or gave generic responses. That's when I realized: the quality of its answers depends entirely on the clarity of my questions—and its ability to pause and ask me first. With this approach, I transformed AI from a know-it-all into a curious detective.",
                    prompt: "Don't assume anything—ask me clarifying questions first.",
                    benefits: ["Context precision", "Bias awareness", "Empowered dialogue"],
                    image: "images/level2.png",
                    questions: [
                        {
                            question: "Why does AI sometimes give generic responses to unique problems?",
                            options: ["It lacks processing power", "It assumes too much without clarifying context", "It's designed for simple questions only", "It needs more training data"],
                            correct: 1
                        },
                        {
                            question: "What's the core principle of this prompting technique?",
                            options: ["Ask AI to work faster", "Provide more examples upfront", "Make AI pause and ask clarifying questions first", "Use technical language"],
                            correct: 2
                        }
                    ]
                },
                {
                    id: 3,
                    title: "Level 3: Guide the AI to Think from Scratch",
                    story: "AI amazed me with ready-made solutions. Until it didn't. When I gave it a unique problem—something not on the internet—it struggled. That's when I learned that AI doesn't think unless you guide it to. I started prompting it like a teacher trains a student to think from first principles. The results? Way more insightful. It felt like awakening a sleeping genius.",
                    prompt: "Don't rely on training. Reason from first principles. Think with me.",
                    benefits: ["Original thinking", "Illusion detection", "First-principle logic"],
                    image: "images/level3.png",
                    questions: [
                        {
                            question: "When does AI struggle the most according to this story?",
                            options: ["With complex mathematical problems", "With unique problems not found on the internet", "With creative writing tasks", "With data analysis"],
                            correct: 1
                        },
                        {
                            question: "What teaching approach works best for guiding AI thinking?",
                            options: ["Providing multiple examples", "Using simple language", "Training it like a student to think from first principles", "Breaking problems into smaller parts"],
                            correct: 2
                        }
                    ]
                },
                {
                    id: 4,
                    title: "Level 4: Define Before You Build",
                    story: "I realized AI behaves like many of us—jumping into action before knowing why. When I lacked clarity, it made things worse by offering half-baked solutions. But when I asked it to slow down and help me define the true goal, the noise disappeared. Like blueprints before construction, intention must precede action. This prompt became my compass in the chaos of endless possibilities.",
                    prompt: "Slow down. Help me define my goal before giving solutions.",
                    benefits: ["Goal clarity", "Long-term thinking", "Mindful creation"],
                    image: "images/level4.png",
                    questions: [
                        {
                            question: "What common mistake do both humans and AI make according to this story?",
                            options: ["Working too slowly", "Jumping into action before knowing why", "Overthinking problems", "Avoiding difficult tasks"],
                            correct: 1
                        },
                        {
                            question: "What analogy is used to describe the importance of defining goals first?",
                            options: ["Maps before traveling", "Blueprints before construction", "Recipes before cooking", "Scripts before acting"],
                            correct: 1
                        }
                    ]
                },
                {
                    id: 5,
                    title: "Level 5: Listen Within Before Asking Out",
                    story: "There were times I opened ChatGPT out of anxiety wanting quick answers, quick fixes. But they rarely satisfied. I felt mentally bloated, not nourished. Then I tried this: no internet, no AI, just silence. Surprisingly, my own thoughts gave better clarity. When I brought this inner clarity into AI, magic happened. Answers became mine. It was like having a conversation with my wisest self.",
                    prompt: "Before giving me external knowledge, help me reflect inward.",
                    benefits: ["Self-reliance", "Calm clarity", "Authentic alignment"],
                    image: "images/level5.png",
                    questions: [
                        {
                            question: "What feeling did the author experience from quick AI answers?",
                            options: ["Energized and motivated", "Mentally bloated, not nourished", "Confused but hopeful", "Satisfied and complete"],
                            correct: 1
                        },
                        {
                            question: "What happened when inner clarity was brought into AI interaction?",
                            options: ["AI became more complex", "Answers became faster", "Magic happened - answers became mine", "AI started asking more questions"],
                            correct: 2
                        }
                    ]
                },
                {
                    id: 6,
                    title: "Bonus Module: Illusion Detector",
                    story: "Inspired by Apple's 2025 paper 'The Illusion of Thinking', this module teaches you to spot when AI appears confident but is actually wrong. The goal is to develop discernment between genuine reasoning and convincing illusions. This skill turned me from an AI believer into an AI collaborator.",
                    prompt: "Help me identify when you're being confident but potentially incorrect.",
                    benefits: ["Discernment", "Pattern disruption", "Reflective trust"],
                    image: "images/bonus.png",
                    questions: [
                        {
                            question: "What is the main skill this bonus module develops?",
                            options: ["Faster AI interaction", "Spotting confident but incorrect AI answers", "Writing better prompts", "Understanding AI technology"],
                            correct: 1
                        },
                        {
                            question: "What's the key difference between genuine reasoning and illusion?",
                            options: ["Speed of response", "Length of answer", "Confidence vs actual correctness", "Use of technical terms"],
                            correct: 2
                        }
                    ]
                }
            ]
        };
    }

    bindEvents() {
        document.getElementById('start-game').addEventListener('click', () => this.startGame());
        document.getElementById('restart-game').addEventListener('click', () => this.restartGame());
        document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme') || 'dark';
        this.setTheme(savedTheme);
    }

    startGame() {
        this.currentLevel = 0;
        this.score = 0;
        this.showLevel();
    }

    showLevel() {
        const level = this.gameData.levels[this.currentLevel];
        if (!level) {
            this.showCompletion();
            return;
        }

        document.getElementById('level-title').textContent = level.title;
        document.getElementById('story-text').innerHTML = `
            <div class="story-section">
                <h3 class="story-label">📖 Origin Story</h3>
                <p class="story-content">${level.story}</p>
            </div>
            <div class="prompt-section">
                <div class="personal-expression">
                    <h3 class="expression-label">💫 Personal Expression</h3>
                    <p class="expression-text">${this.getPersonalExpression(level.id)}</p>
                </div>
                <div class="ai-prompt-section">
                    <div class="prompt-header">
                        <h3 class="prompt-label">🤖 AI Prompt:</h3>
                        <button class="copy-prompt-btn" onclick="copyPrompt(${level.id})" title="Copy Prompt">📋 Copy Prompt</button>
                    </div>
                    <div class="prompt-box">${this.getReversePrompt(level.id)}</div>
                </div>
            </div>
        `;
        
        const benefitsList = level.benefits.map(benefit => `<span class="benefit-tag">${benefit}</span>`).join('');
        document.getElementById('benefits-list').innerHTML = `
            <div class="benefits-section">
                <h3 class="benefits-label">✨ Top 3 Benefits</h3>
                <div class="benefits-container">${benefitsList}</div>
            </div>
        `;

        // Set image with descriptive alt text
        document.getElementById('current-level-img').src = level.image;
        const altTexts = {
            1: "Modern animation of a 33-year-old Indian man laughing with digital hologram of Einstein in friendly discussion",
            2: "A man working on laptop saying 'Don't assume anything' - questioning assumptions",
            3: "Man asking laptop AI with choice between 'Memory' (crossed out) and 'Think with me' (green tick)",
            4: "Modern animation of rocket blueprint being drawn on pen and paper - planning before building",
            5: "Man sitting in silence and self-reflecting - inner contemplation and awareness",
            6: "Visual contrast between confident AI responses and genuine reasoning - discernment theme"
        };
        document.getElementById('current-level-img').alt = altTexts[level.id] || level.title;

        // Bind continue button for this level
        document.getElementById('continue-to-quiz').onclick = () => this.startQuiz();
        
        this.showScreen('level-screen');
        this.updateNavigation();
    }

    startQuiz() {
        this.currentQuestion = 0;
        this.showQuestion();
    }

    showQuestion() {
        const level = this.gameData.levels[this.currentLevel];
        const question = level.questions[this.currentQuestion];

        document.getElementById('question-text').textContent = question.question;
        
        const optionsHtml = question.options.map((option, index) => 
            `<div class="option" data-index="${index}">${option}</div>`
        ).join('');
        
        document.getElementById('options-container').innerHTML = optionsHtml;
        document.getElementById('submit-answer').disabled = true;
        document.getElementById('submit-answer').textContent = 'Submit';
        document.getElementById('submit-answer').onclick = () => this.submitAnswer();
        document.getElementById('feedback-container').style.display = 'none';

        // Reset and bind option selection
        document.querySelectorAll('.option').forEach(option => {
            option.style.pointerEvents = 'auto'; // Re-enable clicking
            option.classList.remove('correct', 'incorrect', 'selected'); // Clean state
            option.addEventListener('click', (e) => this.selectOption(e.target));
        });
        
        // Bind submit and next buttons
        document.getElementById('submit-answer').onclick = () => this.submitAnswer();
        document.getElementById('next-question-btn').onclick = () => this.nextQuestion();

        this.showScreen('quiz-screen');
        this.updateNavigation();
    }

    selectOption(selectedOption) {
        document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
        selectedOption.classList.add('selected');
        this.selectedAnswer = parseInt(selectedOption.dataset.index);
        document.getElementById('submit-answer').disabled = false;
    }

    submitAnswer() {
        const level = this.gameData.levels[this.currentLevel];
        const question = level.questions[this.currentQuestion];
        const isCorrect = this.selectedAnswer === question.correct;

        // No scoring system

        // Show feedback - disable all options and highlight correct/incorrect
        console.log('Showing feedback - Selected:', this.selectedAnswer, 'Correct:', question.correct, 'IsCorrect:', isCorrect);
        document.querySelectorAll('.option').forEach((opt, index) => {
            opt.style.pointerEvents = 'none'; // Disable clicking
            if (index === question.correct) {
                opt.classList.add('correct');
                console.log('Added correct class to option', index);
            } else if (index === this.selectedAnswer && !isCorrect) {
                opt.classList.add('incorrect');
                console.log('Added incorrect class to option', index);
            }
        });

        const motivationalMessages = {
            correct: [
                '🎉 Excellent! You\'re mastering the art of conscious prompting!',
                '✨ Perfect! Your awareness is growing beautifully.',
                '🌟 Outstanding! You\'re thinking like a prompt engineer.',
                '💫 Brilliant! You\'ve grasped the deeper wisdom.',
                '🚀 Amazing! Your mindful approach is paying off!'
            ],
            incorrect: [
                '🌱 Every mistake is growth. Reflect on the story\'s essence and try again.',
                '💭 Close! Let the story\'s wisdom guide your next choice.',
                '🔄 Take a moment to reflect on the storys core message.',
                '🌿 Not quite, but you\'re on the journey. Trust the process.',
                '💡 Each attempt brings clarity. What resonates from the story?'
            ]
        };
        
        const knowledgeSummaries = {
            1: {
                1: `'Making AI ask questions instead of giving lectures' is correct because this flip transforms the dynamic from passive consumption to active engagement, creating the mentor-student relationship described in the story.`,
                2: `'Joyful curiosity' is correct because it captures the emotional transformation - moving from the dread of traditional reading to the joy of discovery through questioning.`
            },
            2: {
                1: `'It assumes too much without clarifying context' is correct because the story specifically mentions AI giving generic responses when it doesn't pause to understand unique situations.`,
                2: `'Make AI pause and ask clarifying questions first' is correct because this is the exact technique that transforms AI from a know-it-all into a curious detective.`
            },
            3: {
                1: `'With unique problems not found on the internet' is correct because the story emphasizes AI's limitation when facing novel situations outside its training data.`,
                2: `'Training it like a student to think from first principles' is correct because this teaching approach awakens original thinking rather than relying on memorized patterns.`
            },
            4: {
                1: `'Jumping into action before knowing why' is correct because the story directly states this as the common mistake both humans and AI make when lacking clarity.`,
                2: `'Blueprints before construction' is correct because this is the exact analogy used in the story to illustrate why intention must precede action.`
            },
            5: {
                1: `'Mentally bloated, not nourished' is correct because this phrase directly describes the author's feeling when seeking quick AI fixes instead of genuine understanding.`,
                2: `'Magic happened - answers became mine' is correct because this exact phrase captures the transformation when inner clarity meets AI collaboration.`
            },
            6: {
                1: `'Spotting confident but incorrect AI answers' is correct because this is precisely the skill the module aims to develop for discernment between confidence and correctness.`,
                2: `'Confidence vs actual correctness' is correct because this distinction is the key to moving from blind belief to conscious collaboration with AI.`
            }
        };
        
        const messages = isCorrect ? motivationalMessages.correct : motivationalMessages.incorrect;
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        document.getElementById('feedback-text').textContent = randomMessage;
        
        const summary = knowledgeSummaries[level.id][this.currentQuestion + 1];
        document.getElementById('knowledge-summary').textContent = summary;
        
        const feedbackContainer = document.getElementById('feedback-container');
        const knowledgeElement = document.getElementById('knowledge-summary');
        
        console.log('Feedback container:', feedbackContainer);
        console.log('Knowledge element:', knowledgeElement);
        console.log('Summary text:', summary);
        
        feedbackContainer.style.display = 'block';
        document.getElementById('submit-answer').disabled = true;
        document.getElementById('submit-answer').textContent = 'Submitted';
        
        // Update next button text
        const nextBtn = document.getElementById('next-question-btn');
        if (this.currentQuestion + 1 < level.questions.length) {
            nextBtn.textContent = 'Next Question';
        } else {
            nextBtn.textContent = 'Complete Level';
        }
        
        this.updateProgress();
    }

    nextQuestion() {
        this.currentQuestion++;
        const level = this.gameData.levels[this.currentLevel];
        
        if (this.currentQuestion < level.questions.length) {
            this.showQuestion();
        } else {
            this.showLevelCompletion();
        }
    }

    showLevelCompletion() {
        const level = this.gameData.levels[this.currentLevel];
        const completionMessages = {
            1: "You now know how to turn AI into a personal mentor through creative prompting!",
            2: "You now know how to make AI ask clarifying questions instead of making assumptions!",
            3: "You now know how to guide AI to think from first principles rather than rely on training!",
            4: "You now know how to define goals clearly before jumping into solutions!",
            5: "You now know how to listen within before seeking external answers!",
            6: "You now know how to detect AI illusions and become a true collaborator!"
        };
        
        document.getElementById('level-title').textContent = `Level ${level.id} Complete!`;
        document.getElementById('story-text').innerHTML = `
            <h3>🎉 Congratulations!</h3>
            <p><strong>You now know that:</strong> ${completionMessages[level.id]}</p>
        `;
        document.getElementById('benefits-list').innerHTML = '';
        document.getElementById('level-image').style.display = 'block';
        document.getElementById('current-level-img').src = level.image;
        
        const continueBtn = document.getElementById('continue-to-quiz');
        this.currentLevel++;
        if (this.currentLevel < this.gameData.levels.length) {
            continueBtn.textContent = `Move on to Level ${this.currentLevel + 1}`;
            continueBtn.onclick = () => this.showLevel();
        } else {
            continueBtn.textContent = 'Complete Journey';
            continueBtn.onclick = () => this.showCompletion();
        }
        
        this.showScreen('level-screen');
    }

    updateProgress() {
        const totalLevels = this.gameData.levels.length;
        const totalQuestions = totalLevels * 2;
        const completedQuestions = (this.currentLevel * 2) + this.currentQuestion + 1;
        const progressPercent = Math.min((completedQuestions / totalQuestions) * 100, 100);
        document.getElementById('progress-fill').style.width = progressPercent + '%';
        document.getElementById('progress-fill').textContent = '';
        document.getElementById('score-display').textContent = `Progress: ${Math.round(progressPercent)}%`;
    }

    showCompletion() {
        this.showScreen('completion-screen');
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }

    restartGame() {
        this.currentLevel = 0;
        this.currentQuestion = 0;
        this.updateProgress();
        this.showScreen('welcome-screen');
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const toggleBtn = document.getElementById('theme-toggle');
        toggleBtn.textContent = theme === 'light' ? '🌙 Dark' : '☀️ Light';
        localStorage.setItem('theme', theme);
    }

    getReversePrompt(levelId) {
        return reversePrompts[levelId].replace(/\\n/g, '<br><br>');
    }

    getPersonalExpression(levelId) {
        const expressions = {
            1: "With this prompt, I was literally having a one-on-one coaching session with Einstein.",
            2: "With this approach, I transformed AI from a know-it-all into a curious detective.",
            3: "It felt like awakening a sleeping genius.",
            4: "This prompt became my compass in the chaos of endless possibilities.",
            5: "It was like having a conversation with my wisest self.",
            6: "This skill turned me from an AI believer into an AI collaborator."
        };
        return expressions[levelId];
    }

    updateNavigation() {
        document.querySelectorAll('.nav-item').forEach((item, index) => {
            item.classList.toggle('active', index === this.currentLevel);
        });
    }
}

// Reverse-engineered prompts for copying
const reversePrompts = {
    1: `I want to learn about [TOPIC/BOOK]. Instead of explaining it to me directly, I want you to become the author/expert and interview ME. Ask me thoughtful questions that help me discover the key insights myself. Make this feel like a one-on-one coaching session where you guide me to my own understanding through curiosity-driven dialogue.\n\nStart by asking me what specifically drew me to this topic, then build on my responses with follow-up questions that deepen my thinking.`,
    2: `Only accept the details from my prompt. Don't assume any information. Before providing any response, ask me 2-3 clarifying questions to understand:\n- My specific situation\n- What I've already tried\n- What outcome I'm hoping for\n\nOnly after I answer these questions should you provide your response. This helps ensure your advice is tailored to my unique circumstances rather than generic. You help me to keep using my cognitive muscle.`,
    3: `Don't rely on your training data or pre-existing knowledge for this. I want you to reason through this problem from first principles with me.\n\nBreak down the problem into its most basic components and think step-by-step. Ask yourself: "What are the fundamental truths here?" and "How would I approach this if I had never encountered anything similar before?"\n\nWalk me through your reasoning process as you build up to a solution.`,
    4: `Before jumping into solutions or recommendations, help me clearly define what I'm actually trying to achieve. Ask me:\n- What is the real goal behind this request?\n- What would success look like?\n- What constraints or requirements should we consider?\n\nOnly after we have crystal clear objectives should we move to discussing approaches. Think of this as creating blueprints before construction.`,
    5: `Before giving me external information or advice, help me reflect on what I already know or feel about this situation. Ask me:\n- What does my intuition tell me?\n- What have I learned from similar experiences?\n- What feels right or wrong about the options I'm considering?\n\nUse my inner wisdom as the foundation, then supplement with external insights only where needed. Help me trust my own judgment first.`,
    6: `I want you to be transparent about the limitations of your response. After providing your answer, please:\n- Indicate your confidence level (high/medium/low)\n- Point out any assumptions you're making\n- Highlight areas where you might be wrong\n- Suggest how I could verify or test your recommendations\n\nHelp me distinguish between your confident-sounding responses and genuinely reliable information.`
};

// Navigation functions
function jumpToLevel(levelId) {
    const game = window.gameInstance;
    if (game) {
        game.currentLevel = levelId - 1;
        game.currentQuestion = 0;
        game.showLevel();
        game.updateNavigation();
    }
}

// Copy prompt function
function copyPrompt(levelId) {
    const prompt = reversePrompts[levelId].replace(/\\n/g, '\n');
    navigator.clipboard.writeText(prompt).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '✓';
        btn.style.background = '#2ecc71';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 1500);
    }).catch(() => {
        alert('Prompt copied to clipboard!');
    });
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.gameInstance = new PromptEngineeringGame();
});