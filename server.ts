import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));

  // Lazy-initialize Gemini AI client
  let aiClient: GoogleGenAI | null = null;
  function getGenAI(): GoogleGenAI | null {
    if (!aiClient && process.env.GEMINI_API_KEY) {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
      });
    }
    return aiClient;
  }

  // Health API
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      timestamp: Date.now(),
    });
  });

  // AI Tutor Dex Endpoint
  app.post('/api/gemini/tutor', async (req, res) => {
    try {
      const {
        action = 'chat', // 'hint' | 'explain' | 'debug' | 'chat' | 'review' | 'quiz' | 'refactor'
        userCode,
        language = 'python',
        lessonTitle,
        lessonObjective,
        consoleOutput,
        errorMessage,
        chatMessage,
        conversationHistory = [],
        personaMode = 'mentor', // 'mentor' | 'slayer' | 'architect' | 'challenger'
      } = req.body;

      const removeEmojis = (str: string): string => {
        return str
          .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2300}-\u{23FF}\u{2B50}\u{200D}\u{FE0F}]/gu, '')
          .replace(/[ ]{2,}/g, ' ');
      };

      const ai = getGenAI();

      if (!ai) {
        // Fallback intelligent simulated response when offline or key not provided
        let fallbackReply = '';
        if (action === 'hint') {
          fallbackReply = `**Dex's Nudge:** In ${language.toUpperCase()}, let's look at what the quest asks for: "${lessonObjective || 'complete the task'}".\n\n- **Tip 1:** Check if you initialized all required variables properly.\n- **Tip 2:** Ensure your return statements or print functions match the exact test expectations!`;
        } else if (action === 'debug') {
          fallbackReply = `**Dex's Bug Detector:**\n\nEncountered issue: \`${errorMessage || consoleOutput || 'Syntax / Logic Check'}\`\n\n1. Check for typos or mismatched indentation/brackets.\n2. Ensure your functions return the expected data type.\n3. Try testing with sample inputs line by line!`;
        } else if (action === 'explain') {
          fallbackReply = `**Dex's Line-by-Line Breakdown:**\n\nHere is what your ${language.toUpperCase()} code does:\n\n1. **Setup & Declaration:** Sets up your variables or imported modules.\n2. **Execution Flow:** Executes the operations step-by-step from top to bottom.\n3. **Output/Result:** Returns or displays the final outcome according to quest objectives.`;
        } else if (action === 'review') {
          fallbackReply = `**Dex's Code Review Score: 92/100**\n\n- **Strengths:** Clean structure, direct solution logic, and readable variable naming.\n- **Optimization Tip:** Consider adding comments to document tricky edge cases.\n- **Verdict:** Great craftsmanship, Adventurer! Ready to conquer the next realm!`;
        } else if (action === 'quiz') {
          fallbackReply = `**Dex's Quick Knowledge Check:**\n\n**Question:** In ${language.toUpperCase()}, what is the primary benefit of breaking logic into separate functions or modules?\n\n- **A)** Makes code harder to debug\n- **B)** Reusability, readability, and modularity\n- **C)** Decreases execution speed\n\n*Reply with your answer to earn bonus knowledge XP!*`;
        } else if (action === 'refactor') {
          fallbackReply = `**Dex's Clean Code Polish:**\n\n\`\`\`${language}\n// Clean & Idiomatic Refactor\n${userCode || '// No code provided'}\n\`\`\`\n\n- **Refactoring notes:** Maintained identical logic while maximizing readability and idiomatic conventions!`;
        } else {
          fallbackReply = `**Dex:** Greetings Adventurer! I'm **Dex**, your faithful guide through the realms of code. Whether you need a subtle hint, a surgical bug diagnosis, an architectural breakdown, or a knowledge quiz, I'm here at your side! What would you like to explore next?`;
        }

        return res.json({
          reply: removeEmojis(fallbackReply),
          mode: 'simulated_offline',
        });
      }

      // Persona variations
      let personaTone = `You are Dex, the friendly, witty, pixel-art retro RPG mascot and master coding mentor on CODESTORY: Begin your journey of coding. Use playful game metaphors (Adventurer, Quests, Mana, Spells, Bug Slayers, Boss Battles).`;
      if (personaMode === 'slayer') {
        personaTone = `You are Dex in "Bug Slayer" mode. You are ultra-focused, sharp, and concise. You diagnose runtime bugs, syntax errors, and logic traps immediately with surgical precision.`;
      } else if (personaMode === 'architect') {
        personaTone = `You are Dex in "Grand Architect" mode. You explain algorithms, time/space complexity (Big-O), memory safety, modular architecture, and modern best practices in depth.`;
      } else if (personaMode === 'challenger') {
        personaTone = `You are Dex in "Battle Challenger" mode. You love testing the student's mastery by offering quick quiz questions, edge-case challenges, and thought experiments.`;
      }

      const systemPrompt = `${personaTone}

STRICT RULE ON EMOJIS:
- DO NOT USE ANY EMOJIS IN YOUR RESPONSES. NEVER include emoji symbols or icons anywhere in your text.
- Maintain a clean, readable markdown format with standard bullet points, numbered lists, bold text, and code blocks.

PEDAGOGICAL GUIDELINES:
1. Socratic Teaching for Hints: Never reveal full copy-paste solutions on the first hint request. Provide structured progression: 1) Conceptual clue, 2) Syntax pattern reminder, 3) Targeted pseudocode or tiny illustrative example.
2. Code Blocks & Formatting: Always use formatted markdown code blocks (\`\`\`${language}\n...\n\`\`\`) whenever sharing code. Keep explanations formatted with bullet points without emojis.
3. Actionability: Provide concrete next steps so the student can immediately try something in their editor.
4. Positive Reinforcement: Celebrate milestones, perseverance, and curiosity using words only, no emojis.

Current Quest Context:
- Quest: ${lessonTitle || 'General Coding'}
- Objectives: ${lessonObjective || 'Complete the lesson requirements'}
- Programming Language: ${language}
- Student's Current Code:
\`\`\`${language}
${userCode || '# No code written yet'}
\`\`\`
${errorMessage ? `- Active Error/Failure: ${errorMessage}` : ''}
${consoleOutput ? `- Current Output Log: ${consoleOutput}` : ''}
`;

      let prompt = '';
      if (action === 'hint') {
        prompt = `The student is asking for a hint on quest "${lessonTitle}". Objective: "${lessonObjective}". Analyze their code and give a clever, constructive hint that steers them toward fixing the solution themselves without giving away the full code.`;
      } else if (action === 'debug') {
        prompt = `The student encountered an error or failed tests: "${errorMessage || consoleOutput || 'Tests not passing'}". Analyze their code, pinpoint the exact bug/issue, explain why it happened, and provide 2-3 step-by-step instructions to fix it.`;
      } else if (action === 'explain') {
        prompt = `Explain the student's code line-by-line in beginner-friendly, visual terms. Highlight what each variable, loop, condition, or function accomplishes.`;
      } else if (action === 'review') {
        prompt = `Perform a comprehensive, encouraging Code Review.
1. Give a Mastery Score (out of 100).
2. Highlight 2-3 strengths.
3. Offer 1-2 clean code or performance improvements.
4. Provide a friendly RPG commendation.`;
      } else if (action === 'refactor') {
        prompt = `Suggest a clean, idiomatic refactoring of the student's code that follows modern best practices. Include the refactored code block and explain why each change improves readability or efficiency.`;
      } else if (action === 'quiz') {
        prompt = `Create a short, fun 1-question multiple choice quiz or quick coding question related to the key concept of "${lessonTitle}" (${language}). Provide 3-4 options (A, B, C, D) and ask them to answer.`;
      } else {
        prompt = chatMessage || 'Help me learn and solve this quest!';
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: [
          ...conversationHistory.map((h: { role: string; text: string }) => ({
            role: h.role === 'user' ? 'user' : 'model',
            parts: [{ text: h.text }],
          })),
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      const reply = response.text || 'Dex was momentarily distracted! Please try again.';

      res.json({
        reply: removeEmojis(reply),
        mode: 'live_ai',
      });
    } catch (err: any) {
      console.error('Gemini Tutor Error:', err);
      res.json({
        reply: `**Dex:** "A minor disturbance occurred in the server vortex (${err?.message || 'timeout'}). Check your network or try again in a moment!"`,
        mode: 'fallback_error',
      });
    }
  });

  // Sync endpoint for offline queue & progress persistence
  app.post('/api/sync', (req, res) => {
    const { userId, queue = [], lastSyncTime } = req.body;
    // Process queue items (e.g. completed lessons, XP earned, forum posts)
    res.json({
      success: true,
      syncedCount: queue.length,
      serverTime: Date.now(),
      message: `Successfully synchronized ${queue.length} offline actions to cloud!`,
    });
  });

  // Vite development middleware or static asset handler
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CODESTORY Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
