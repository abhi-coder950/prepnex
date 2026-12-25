const { GoogleGenAI } = require('@google/genai');

const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

function createAiError(message, status = 502) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function getGeminiClient() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey.includes('your_gemini')) {
    throw createAiError(
      'AI service is not configured. Missing GEMINI_API_KEY on the server.',
      503
    );
  }
  return new GoogleGenAI({ apiKey });
}

function parseJsonResponse(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  if (!cleaned) {
    throw createAiError('Gemini API returned an empty response.', 502);
  }

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error('Failed to parse Gemini JSON response:', err.message);
    throw createAiError('Gemini API returned invalid JSON. Please try again.', 502);
  }
}

async function callGeminiJSON(prompt) {
  const ai = getGeminiClient();
  try {
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });
    return parseJsonResponse(response.text);
  } catch (err) {
    if (err.status) throw err;
    console.error('Gemini API request failed:', err.message);
    const status = err.statusCode === 429 ? 429 : 502;
    throw createAiError(
      `Gemini AI request failed: ${err.message || 'Unknown error'}`,
      status
    );
  }
}

/**
 * 1. AI Resume Analyzer (ATS Score, Strengths, Missing Skills, Improvements)
 */
async function analyzeResumeWithAI(resumeText, fileName = 'resume') {
  const trimmedText = String(resumeText || '').trim();
  if (!trimmedText || trimmedText.length < 10) {
    throw createAiError(
      'Could not extract enough readable text from the uploaded resume. Please upload a text-based PDF, DOCX, or TXT file.',
      400
    );
  }

  const prompt = `You are an expert ATS (Applicant Tracking System) evaluator and Technical Recruiter.
Analyze the following resume ("${fileName}") carefully for campus placements and software engineering roles.

Resume Text:
"""
${trimmedText.substring(0, 12000)}
"""

Return ONLY a valid JSON object matching this exact structure:
{
  "score": 0,
  "keyStrengths": ["Specific strength 1", "Specific strength 2"],
  "missingSkills": ["Important missing skill 1", "Important missing skill 2"],
  "improvements": ["Actionable improvement suggestion 1", "Actionable improvement suggestion 2"],
  "rawFeedback": "A concise 3-4 sentence overall ATS evaluation summary."
}

Rules:
- "score" must be an integer from 0 to 100 based strictly on the actual resume content (skills, projects, impact metrics, formatting clues, links, education).
- Provide 3 to 6 specific items each for "keyStrengths", "missingSkills", and "improvements".
- Base every point strictly on the provided resume text. Do not invent facts.`;

  const parsed = await callGeminiJSON(prompt);

  const numericScore = Number(parsed.score);
  const score = Number.isFinite(numericScore)
    ? Math.max(0, Math.min(100, Math.round(numericScore)))
    : 0;

  return {
    score,
    keyStrengths: Array.isArray(parsed.keyStrengths) ? parsed.keyStrengths : [],
    improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
    missingSkills: Array.isArray(parsed.missingSkills) ? parsed.missingSkills : [],
    rawFeedback: typeof parsed.rawFeedback === 'string' && parsed.rawFeedback.trim()
      ? parsed.rawFeedback.trim()
      : 'AI resume analysis completed.'
  };
}

/**
 * 2. AI Interview Questions Generator
 */
async function generateInterviewQuestions(category = 'General', role = 'Software Developer', difficulty = 'medium', count = 5) {
  const safeCount = Math.max(1, Math.min(10, Number(count) || 5));
  const prompt = `You are a Senior Technical Recruiter at a top tech company.
Generate ${safeCount} fresh, realistic, ${difficulty}-difficulty interview questions for a candidate preparing for the role of "${role}" specializing in "${category}".

Return ONLY a valid JSON array of objects matching this exact structure:
[
  {
    "id": 1,
    "type": "technical",
    "difficulty": "${difficulty}",
    "question": "Question text here",
    "evaluationCriteria": "What to look for in a great answer",
    "suggestedAnswer": "A strong model answer with clear structure"
  }
]`;

  const parsed = await callGeminiJSON(prompt);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw createAiError('Gemini API did not return a valid list of interview questions.', 502);
  }
  return parsed;
}

/**
 * 3. Unified Fresh Question Generator (Aptitude MCQs / Interview / Coding)
 */
async function generateQuestions({
  type = 'aptitude',
  topic = 'General',
  difficulty = 'medium',
  count = 5
} = {}) {
  const normalizedType = String(type || 'aptitude').toLowerCase();
  const safeCount = Math.max(1, Math.min(10, Number(count) || 5));
  const safeDifficulty = ['easy', 'medium', 'hard'].includes(String(difficulty).toLowerCase())
    ? String(difficulty).toLowerCase()
    : 'medium';

  if (normalizedType === 'interview') {
    return generateInterviewQuestions(topic, 'Software Developer', safeDifficulty, safeCount);
  }

  if (normalizedType === 'coding') {
    const prompt = `You are a senior competitive programming mentor designing campus placement coding problems.
Generate ${safeCount} fresh, original ${safeDifficulty}-difficulty coding problems on the topic "${topic}".

Return ONLY a valid JSON array of objects matching this exact structure:
[
  {
    "id": 1,
    "title": "Problem Title",
    "difficulty": "${safeDifficulty}",
    "topic": "${topic}",
    "description": "Clear problem statement with input/output format",
    "constraints": "Input size and value constraints",
    "examples": [
      {
        "input": "Example input",
        "output": "Example output",
        "explanation": "Why this output is correct"
      }
    ],
    "solutionApproach": "Step-by-step optimal algorithm explanation",
    "timeComplexity": "e.g., O(n)",
    "spaceComplexity": "e.g., O(1)",
    "answer": "Clean reference solution in JavaScript"
  }
]`;

    const parsed = await callGeminiJSON(prompt);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw createAiError('Gemini API did not return a valid list of coding questions.', 502);
    }
    return parsed;
  }

  // Default: aptitude / mcq
  const prompt = `You are a campus placement aptitude exam author.
Generate ${safeCount} fresh, accurate ${safeDifficulty}-difficulty multiple-choice questions (MCQs) on the topic "${topic}".

Return ONLY a valid JSON array of objects matching this exact structure:
[
  {
    "id": 1,
    "topic": "${topic}",
    "difficulty": "${safeDifficulty}",
    "question": "Clear question text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Exact text matching one of the 4 options",
    "explanation": "Clear step-by-step explanation of how to arrive at the answer"
  }
]

Rules:
- Each question must have exactly 4 distinct options.
- "correctAnswer" must match one of the strings in "options" verbatim.
- Double-check all math and logic before returning.`;

  const parsed = await callGeminiJSON(prompt);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw createAiError('Gemini API did not return a valid list of MCQ questions.', 502);
  }
  return parsed;
}

/**
 * 4. AI Interview Answer Evaluator (STAR Framework)
 */
async function evaluateInterviewAnswer(question, answer, category = 'General') {
  if (!answer || answer.trim().length < 10) {
    throw createAiError('Answer is too brief. Please write at least a full sentence before evaluating.', 400);
  }

  const prompt = `You are an expert HR and Engineering Manager. Evaluate this candidate's interview answer:
Question: "${question}"
Category: "${category}"
Candidate's Answer:
"""
${answer}
"""

Evaluate based on clarity, technical correctness, and the STAR framework (Situation, Task, Action, Result).
Return ONLY a valid JSON object matching this exact structure:
{
  "score": 8,
  "feedback": "Two-sentence constructive assessment.",
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Actionable improvement 1", "Actionable improvement 2"],
  "modelAnswer": "Polished, professional version of this answer"
}`;

  const parsed = await callGeminiJSON(prompt);
  const numericScore = Number(parsed.score);
  return {
    score: Number.isFinite(numericScore) ? Math.max(0, Math.min(10, Math.round(numericScore))) : 0,
    feedback: parsed.feedback || 'Evaluation completed.',
    strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
    improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
    modelAnswer: parsed.modelAnswer || ''
  };
}

/**
 * 5. AI Coding Explainer & Socratic Hint Generator
 */
async function generateCodingHint(title, description, code, errorLog = '') {
  const prompt = `You are a programming mentor. The student is solving: "${title}".
Description: ${description}
Student Code:
\`\`\`
${code}
\`\`\`
Error / Failed Output: ${errorLog || 'Code did not produce expected output.'}

Provide a helpful, Socratic hint that guides the student to fix their logic without revealing the complete solution.
Return ONLY a valid JSON object matching this exact structure:
{
  "hint": "Key hint guiding their thinking",
  "edgeCase": "An edge case they might have missed",
  "timeComplexityTarget": "e.g., O(n) using Hash Map"
}`;

  return callGeminiJSON(prompt);
}

/**
 * 6. AI Aptitude Step-by-Step Solver & Speed Shortcuts
 */
async function explainAptitudeQuestion(question, options, studentAnswer, correctAnswer) {
  const prompt = `You are a competitive exam tutor for campus placements (Quantitative & Logical Aptitude).
Question: "${question}"
Options: ${JSON.stringify(options)}
Correct Answer: "${correctAnswer}"
Student Answer: "${studentAnswer}"

Provide a step-by-step mathematical explanation and a 30-second speed-math shortcut trick.
Return ONLY a valid JSON object matching this exact structure:
{
  "stepByStep": "Detailed algebraic solution",
  "shortcutTrick": "Speed math shortcut formula or elimination trick",
  "keyFormula": "The core formula used"
}`;

  return callGeminiJSON(prompt);
}

module.exports = {
  analyzeResumeWithAI,
  generateInterviewQuestions,
  generateQuestions,
  evaluateInterviewAnswer,
  generateCodingHint,
  explainAptitudeQuestion
};
