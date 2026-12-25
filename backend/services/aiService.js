let GoogleGenerativeAI = null;
try {
  const genAi = require('@google/generative-ai');
  GoogleGenerativeAI = genAi.GoogleGenerativeAI;
} catch (e) {
  console.warn('Google Generative AI SDK not available. Using intelligent local fallbacks.');
}

function getGeminiModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !GoogleGenerativeAI || apiKey.trim() === '' || apiKey.includes('your_gemini')) {
    return null;
  }
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    return genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  } catch (err) {
    console.error('Failed to initialize Gemini model:', err.message);
    return null;
  }
}

/**
 * 1. AI Interview Questions Generator
 */
async function generateInterviewQuestions(category = 'General', role = 'Software Developer') {
  const model = getGeminiModel();
  if (model) {
    try {
      const prompt = `You are a Senior Technical Recruiter at a top tech company. Generate 5 realistic, high-impact interview questions for a candidate preparing for the role of "${role}" specializing in "${category}".
Return ONLY a valid raw JSON array of objects without markdown formatting or backticks:
[
  {
    "id": 1,
    "type": "technical",
    "question": "Question text here",
    "evaluationCriteria": "What to look for in a great answer",
    "suggestedAnswer": "A model answer using STAR or technical breakdown"
  }
]`;
      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {
      console.warn('Gemini interview generation fallback:', e.message);
    }
  }

  // Domain-specific intelligent fallback
  return [
    {
      id: 1,
      type: 'technical',
      question: `In ${category}, what are the core architectural tradeoffs you consider when building scalable systems?`,
      evaluationCriteria: 'Look for modularity, state management, latency considerations, and error handling.',
      suggestedAnswer: `Focus on decoupling components, caching frequent reads, normalizing vs denormalizing data based on access patterns, and ensuring idempotent API designs.`
    },
    {
      id: 2,
      type: 'technical',
      question: `How would you diagnose and resolve a severe performance bottleneck in a ${category} application?`,
      evaluationCriteria: 'Systematic debugging approach: monitoring, metrics, isolating hotspots, and testing solutions.',
      suggestedAnswer: `1. Reproduce under load. 2. Profile CPU and memory allocations. 3. Inspect database slow query logs and index usage. 4. Apply optimization and measure diff.`
    },
    {
      id: 3,
      type: 'behavioral',
      question: `Describe a situation where you had to learn a completely new framework or tool under tight deadlines.`,
      evaluationCriteria: 'Candidate shows agility, resourceful learning, reading documentation, and delivering MVP.',
      suggestedAnswer: `Use STAR format: Describe the project timeline, your learning roadmap (official docs, spike prototypes), how you handled roadblocks, and the delivered outcome.`
    }
  ];
}

/**
 * 2. AI Interview Answer Evaluator (STAR Framework)
 */
async function evaluateInterviewAnswer(question, answer, category = 'General') {
  if (!answer || answer.trim().length < 10) {
    return {
      score: 3,
      feedback: 'Answer is too brief. Provide more specific examples, methodologies, and context.',
      strengths: ['Addressed the topic'],
      improvements: ['Elaborate with concrete examples', 'Use the STAR method (Situation, Task, Action, Result)'],
      modelAnswer: 'A strong answer clearly details your technical role, actions taken, and measurable results achieved.'
    };
  }

  const model = getGeminiModel();
  if (model) {
    try {
      const prompt = `You are an expert HR and Engineering Manager. Evaluate this candidate's interview answer:
Question: "${question}"
Category: "${category}"
Candidate's Answer:
"""
${answer}
"""

Evaluate based on clarity, technical correctness, and the STAR framework (Situation, Task, Action, Result).
Return ONLY a valid JSON object without markdown formatting:
{
  "score": 8,
  "feedback": "Two-sentence constructive assessment.",
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Actionable improvement 1", "Actionable improvement 2"],
  "modelAnswer": "Polished, professional version of this answer"
}`;
      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
      return JSON.parse(text);
    } catch (e) {
      console.warn('Gemini answer evaluation fallback:', e.message);
    }
  }

  // Local structured rubric evaluator
  const words = answer.trim().split(/\s+/).length;
  let score = 5;
  const strengths = [];
  const improvements = [];

  if (words > 40) {
    score += 2;
    strengths.push('Good level of detail and elaboration');
  } else {
    improvements.push('Expand your answer to at least 3-4 sentences');
  }

  const hasKeywords = answer.toLowerCase().includes('result') || answer.toLowerCase().includes('project') || answer.toLowerCase().includes('learned') || answer.toLowerCase().includes('implemented');
  if (hasKeywords) {
    score += 2;
    strengths.push('Mentions concrete implementation details and outcomes');
  } else {
    improvements.push('Incorporate measurable results or lessons learned');
  }

  return {
    score: Math.min(10, score),
    feedback: `Your response shows good technical awareness. To reach top-tier interview standards, structure with clear actions and quantifiable results.`,
    strengths: strengths.length ? strengths : ['Clear communication'],
    improvements: improvements.length ? improvements : ['Maintain structured delivery'],
    modelAnswer: `Start by framing the business/technical context, explain your exact contribution using action verbs, and finish with the quantifiable outcome (e.g. improved speed by 25%).`
  };
}

/**
 * 3. AI Coding Explainer & Socratic Hint Generator
 */
async function generateCodingHint(title, description, code, errorLog = '') {
  const model = getGeminiModel();
  if (model) {
    try {
      const prompt = `You are a programming mentor. The student is solving: "${title}".
Description: ${description}
Student Code:
\`\`\`
${code}
\`\`\`
Error / Failed Output: ${errorLog || 'Code did not produce expected output.'}

Provide a helpful, Socratic hint that guides the student to fix their logic without revealing the complete solution.
Return ONLY raw JSON without markdown:
{
  "hint": "Key hint guiding their thinking",
  "edgeCase": "An edge case they might have missed",
  "timeComplexityTarget": "e.g., O(n) using Hash Map"
}`;
      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
      return JSON.parse(text);
    } catch (e) {
      console.warn('Gemini coding hint fallback:', e.message);
    }
  }

  return {
    hint: `Double-check boundary conditions (empty inputs, single elements, negative values) and verify that your function returns the value instead of just printing it.`,
    edgeCase: `Watch for duplicate values and array bounds.`,
    timeComplexityTarget: `Aim for linear O(n) time using an auxiliary Map or two pointers where applicable.`
  };
}

/**
 * 4. AI Aptitude Step-by-Step Solver & Speed Shortcuts
 */
async function explainAptitudeQuestion(question, options, studentAnswer, correctAnswer) {
  const model = getGeminiModel();
  if (model) {
    try {
      const prompt = `You are a competitive exam tutor for campus placements (Quantitative & Logical Aptitude).
Question: "${question}"
Options: ${JSON.stringify(options)}
Correct Answer: "${correctAnswer}"
Student Answer: "${studentAnswer}"

Provide a step-by-step mathematical explanation and a 30-second speed-math shortcut trick.
Return ONLY raw JSON:
{
  "stepByStep": "Detailed algebraic solution",
  "shortcutTrick": "Speed math shortcut formula or elimination trick",
  "keyFormula": "The core formula used"
}`;
      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
      return JSON.parse(text);
    } catch (e) {
      console.warn('Gemini aptitude explanation fallback:', e.message);
    }
  }

  return {
    stepByStep: `Identify the known variables and express the target quantity using the standard formula. Substitute the given values to solve step-by-step.`,
    shortcutTrick: `Use option elimination: test extreme values or check divisibility rules to quickly eliminate incorrect choices.`,
    keyFormula: `Speed = Distance / Time | Work = Rate × Time | CI = P(1 + r/100)^n - P`
  };
}

module.exports = {
  getGeminiModel,
  generateInterviewQuestions,
  evaluateInterviewAnswer,
  generateCodingHint,
  explainAptitudeQuestion
};
