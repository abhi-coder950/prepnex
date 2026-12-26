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
 * 3. Unified Fresh Question Generator (Practice / Important / MCQs / Interview / Coding / Mock)
 */
async function generateQuestions({
  type = 'aptitude',
  topic = 'General',
  difficulty = 'medium',
  count = 5,
  excludeQuestions = []
} = {}) {
  const normalizedType = String(type || 'aptitude').toLowerCase();
  const safeCount = Math.max(1, Math.min(10, Number(count) || 5));
  const safeDifficulty = ['easy', 'medium', 'hard'].includes(String(difficulty).toLowerCase())
    ? String(difficulty).toLowerCase()
    : 'medium';
  const excludeList = Array.isArray(excludeQuestions)
    ? excludeQuestions.filter(Boolean).slice(0, 25).map(q => String(q).substring(0, 140))
    : [];
  const avoidClause = excludeList.length > 0
    ? `\nDo NOT repeat or closely paraphrase any of these already-shown questions:\n${excludeList.map(q => `- ${q}`).join('\n')}\n`
    : '';

  if (normalizedType === 'interview') {
    const prompt = `You are a Senior Technical Recruiter.
Generate ${safeCount} fresh, unique, ${safeDifficulty}-difficulty interview questions STRICTLY about "${topic}".
Do NOT include unrelated topics.${avoidClause}

Return ONLY a valid JSON array of objects matching this exact structure:
[
  {
    "id": 1,
    "type": "technical",
    "difficulty": "${safeDifficulty}",
    "question": "Question strictly about ${topic}",
    "evaluationCriteria": "What to look for in a great answer",
    "suggestedAnswer": "A strong, clear, technically accurate model answer"
  }
]`;

    const parsed = await callGeminiJSON(prompt);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw createAiError('Gemini API did not return a valid list of interview questions.', 502);
    }
    return parsed;
  }

  if (normalizedType === 'practice' || normalizedType === 'important') {
    const label = normalizedType === 'important'
      ? 'high-priority exam and placement (most important)'
      : 'conceptual and applied practice';
    const prompt = `You are a university professor and placement coach.
Generate ${safeCount} fresh, unique, ${safeDifficulty}-difficulty ${label} questions STRICTLY about "${topic}".
Every single question must be directly relevant to "${topic}" — do NOT include unrelated subjects.${avoidClause}

Return ONLY a valid JSON array of objects matching this exact structure:
[
  {
    "id": 1,
    "topic": "${topic}",
    "difficulty": "${safeDifficulty}",
    "question": "Clear question strictly about ${topic}",
    "answer": "Detailed, well-structured, technically accurate answer"
  }
]`;

    const parsed = await callGeminiJSON(prompt);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw createAiError(`Gemini API did not return a valid list of ${normalizedType} questions.`, 502);
    }
    return parsed;
  }

  if (normalizedType === 'coding') {
    const prompt = `You are a senior programming instructor designing coding practice problems.
Generate ${safeCount} fresh, original, ${safeDifficulty}-difficulty coding problems STRICTLY tailored to "${topic}".
For example, if the topic is "Programming in C", create C language problems (pointers, strings, loops, structs, recursion, memory). Do NOT return generic unrelated problems like Two Sum unless directly requested.${avoidClause}

Return ONLY a valid JSON array of objects matching this exact structure:
[
  {
    "id": 1,
    "title": "Problem Title",
    "difficulty": "${safeDifficulty}",
    "topic": "${topic}",
    "description": "Clear problem statement",
    "inputFormat": "Describe input format",
    "outputFormat": "Describe output format",
    "constraints": "Input size and value constraints",
    "sampleInput": "Example input",
    "sampleOutput": "Example output",
    "explanation": "Step-by-step optimal approach explanation",
    "testCases": [
      { "input": "Example input", "expectedOutput": "Example output", "isHidden": false }
    ],
    "starterCode": [
      { "language": "javascript", "template": "function solution() {\n  // Write your solution here\n}" },
      { "language": "python", "template": "def solution():\n    pass" },
      { "language": "c", "template": "#include <stdio.h>\nint main() {\n    return 0;\n}" }
    ]
  }
]`;

    const parsed = await callGeminiJSON(prompt);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw createAiError('Gemini API did not return a valid list of coding questions.', 502);
    }
    return parsed;
  }

  if (normalizedType === 'mock') {
    const prompt = `You are a campus placement exam designer.
Create 1 fresh, subject-specific mock test metadata object for "${topic}" at "${safeDifficulty}" difficulty.

Return ONLY a valid JSON array containing 3 distinct mock test definitions (easy, medium, hard) strictly for "${topic}":
[
  {
    "id": "ai-mock-1",
    "title": "Specific mock test title for ${topic}",
    "totalQuestions": 25,
    "duration": "45 min",
    "difficulty": "easy",
    "topics": ["Specific subtopic 1", "Specific subtopic 2", "Specific subtopic 3"]
  }
]`;

    const parsed = await callGeminiJSON(prompt);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw createAiError('Gemini API did not return valid mock tests.', 502);
    }
    return parsed;
  }

  // Default: aptitude / mcq
  const prompt = `You are a campus placement exam author.
Generate ${safeCount} fresh, unique, accurate ${safeDifficulty}-difficulty multiple-choice questions (MCQs) STRICTLY on the topic "${topic}".
Do NOT include unrelated topics.${avoidClause}

Return ONLY a valid JSON array of objects matching this exact structure:
[
  {
    "id": 1,
    "topic": "${topic}",
    "difficulty": "${safeDifficulty}",
    "question": "Clear question text strictly about ${topic}",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Exact text matching one of the 4 options",
    "explanation": "Clear step-by-step explanation of how to arrive at the answer"
  }
]

Rules:
- Each question must have exactly 4 distinct options.
- "correctAnswer" must match one of the strings in "options" verbatim.
- Vary which option is correct; double-check accuracy before returning.`;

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

Evaluate based on Grammar, Clarity, Confidence, Technical Accuracy, and the STAR framework (Situation, Task, Action, Result).
Return ONLY a valid JSON object matching this exact structure:
{
  "score": 8,
  "grammar": 8,
  "clarity": 8,
  "confidence": 7,
  "technicalAccuracy": 8,
  "feedback": "Two-sentence constructive assessment.",
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Actionable improvement 1", "Actionable improvement 2"],
  "modelAnswer": "Polished, stronger, interview-ready version of this answer"
}

All numeric scores must be integers from 0 to 10.`;

  const parsed = await callGeminiJSON(prompt);
  const clamp = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, Math.min(10, Math.round(n))) : 0;
  };
  const overall = clamp(parsed.score);
  return {
    score: overall,
    grammar: parsed.grammar !== undefined ? clamp(parsed.grammar) : overall,
    clarity: parsed.clarity !== undefined ? clamp(parsed.clarity) : overall,
    confidence: parsed.confidence !== undefined ? clamp(parsed.confidence) : overall,
    technicalAccuracy: parsed.technicalAccuracy !== undefined ? clamp(parsed.technicalAccuracy) : overall,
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

/**
 * 7. AI Doubt Solver Chatbot (PrepNex Campus Placement Mentor)
 */
async function chatWithDoubtSolver(message, history = []) {
  const userMessage = String(message || '').trim();
  if (!userMessage) {
    throw createAiError('Please enter a question before sending.', 400);
  }
  if (userMessage.length > 2000) {
    throw createAiError('Message is too long. Please keep it under 2000 characters.', 400);
  }

  const ai = getGeminiClient();

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-10)
        .filter(m => m && typeof m.content === 'string' && m.content.trim())
        .map(m => `${m.role === 'assistant' ? 'Mentor' : 'Student'}: ${m.content.trim().slice(0, 1200)}`)
        .join('\n')
    : '';

  const systemInstruction = `You are PrepNex AI Doubt Solver — a friendly, concise, expert campus placement mentor for BCA, B.Tech, and MCA students.
Help students with:
- DSA, coding problems, debugging, and time/space complexity
- Programming languages (C, C++, Java, Python, JavaScript)
- Quantitative, logical, and verbal aptitude (with quick shortcuts)
- Core CS subjects (DBMS, OS, CN, OOPs, AI/ML, Cyber Security)
- Interview preparation (HR + technical, STAR method) and resume advice

Formatting rules:
- Keep answers clear, concise, and easy to scan.
- Use bullet points for steps or key takeaways.
- Wrap code snippets in triple backticks with the language name (e.g., \`\`\`python).
- Use inline backticks for variable/function names and **bold** for key terms.`;

  const prompt = safeHistory
    ? `Recent conversation:\n${safeHistory}\n\nStudent: ${userMessage}\nMentor:`
    : `Student: ${userMessage}\nMentor:`;

  try {
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: {
        systemInstruction
      }
    });
    const reply = String(response.text || '').trim();
    if (!reply) {
      throw createAiError('AI returned an empty response. Please try again.', 502);
    }
    return reply;
  } catch (err) {
    if (err.status) throw err;
    console.error('Gemini chat request failed:', err.message);
    const status = err.statusCode === 429 ? 429 : 502;
    throw createAiError(
      `AI Doubt Solver request failed: ${err.message || 'Unknown error'}`,
      status
    );
  }
}

/**
 * 8. Resume-Based Personalized Interview Questions Generator (8-10 questions)
 */
async function generateQuestionsFromResume(resumeText, fileName = 'resume') {
  const cleaned = String(resumeText || '').trim();
  if (!cleaned || cleaned.length < 15) {
    throw createAiError(
      'Could not extract enough readable text from this resume. Please upload a text-based PDF, DOCX, or TXT file.',
      400
    );
  }

  const prompt = `You are a Senior Technical Recruiter and Engineering Manager conducting a real campus placement interview.
Read this candidate's resume ("${fileName}") carefully and generate 8 to 10 HIGHLY PERSONALIZED interview questions directly referencing their listed projects, programming languages, frameworks, internships/experience, and achievements.

Resume Text:
"""
${cleaned.substring(0, 12000)}
"""

Return ONLY a valid JSON array of 8 to 10 objects matching this exact structure:
[
  {
    "question": "Specific question tailored to something actually in this resume",
    "category": "Project",
    "tip": "Concise, practical preparation tip referencing what the interviewer wants to hear",
    "keyPoints": ["Key point 1", "Key point 2", "Key point 3"]
  }
]

Rules:
- "category" MUST be one of: "Project", "Tech Stack", "Experience/Internship", "Achievement", or "HR".
- Mix categories thoughtfully (e.g., 3 Project, 3 Tech Stack, 1-2 Experience/Internship or Achievement, 1-2 HR).
- Mention actual project names, tools, languages, or skills found in the resume — do NOT ask generic textbook questions unrelated to the resume.
- Keep "tip" concise (1-2 sentences) and "keyPoints" to 2-4 crisp bullet strings.`;

  const parsed = await callGeminiJSON(prompt);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw createAiError('Gemini API did not return a valid list of personalized interview questions.', 502);
  }

  const allowedCategories = ['Project', 'Tech Stack', 'Experience/Internship', 'Achievement', 'HR'];
  return parsed.slice(0, 10).map((item, idx) => ({
    id: `res-int-${Date.now()}-${idx}`,
    question: String(item.question || '').trim(),
    category: allowedCategories.includes(item.category) ? item.category : 'Tech Stack',
    tip: String(item.tip || 'Structure your response clearly using the STAR method.').trim(),
    keyPoints: Array.isArray(item.keyPoints)
      ? item.keyPoints.map(k => String(k).trim()).filter(Boolean).slice(0, 4)
      : []
  })).filter(q => q.question.length > 0);
}

module.exports = {
  analyzeResumeWithAI,
  generateInterviewQuestions,
  generateQuestions,
  evaluateInterviewAnswer,
  generateCodingHint,
  explainAptitudeQuestion,
  chatWithDoubtSolver,
  generateQuestionsFromResume
};
