import { PRACTICE_QUESTIONS_BY_COURSE } from '../data/practiceQuestions.js';
import { MCQS_BY_COURSE } from '../data/mcqQuestions.js';
import { INTERVIEW_QUESTIONS_BY_COURSE } from '../data/interviewQuestions.js';

// Related course pools (used to cover empty courses like mtech/diploma/polytechnic
// and to gather exact-subject questions that live in sibling courses)
const RELATED_COURSES = {
  'bca': ['btech-cse', 'btech-it', 'mca'],
  'bca-ai': ['bca', 'btech-cse', 'mca', 'btech-it'],
  'bca-cyber': ['bca', 'btech-cse', 'btech-it', 'mca'],
  'mca': ['btech-cse', 'btech-it', 'bca', 'bca-ai'],
  'btech-cse': ['btech-it', 'mca', 'bca', 'bca-ai'],
  'btech-it': ['btech-cse', 'mca', 'bca', 'bca-cyber'],
  'btech-ece': ['btech-ee', 'btech-cse', 'btech-it'],
  'btech-mech': ['btech-civil', 'btech-ee'],
  'btech-civil': ['btech-mech'],
  'btech-ee': ['btech-ece', 'btech-mech'],
  'mtech': ['btech-cse', 'mca', 'bca-ai', 'btech-it', 'btech-ece'],
  'diploma': ['btech-cse', 'bca', 'btech-ece', 'btech-it'],
  'polytechnic': ['btech-cse', 'bca', 'btech-ece', 'btech-mech', 'btech-ee'],
  'bsc': ['bca', 'btech-cse', 'btech-ece'],
  'bcom': ['bba', 'mba'],
  'bba': ['mba', 'bcom'],
  'mba': ['bba', 'bcom'],
  'ba': ['bba', 'bcom'],
};

// Subject → high-precision keyword patterns for strict relevance matching
const SUBJECT_RULES = [
  { match: /programming in c\b|\bc programming\b/i, keywords: [/\bc programming\b/i, /\bin c\b/i, /\bc language\b/i, /\bpointer/i, /\bprintf\b/i, /\bscanf\b/i, /\bmalloc\b/i, /\bcalloc\b/i, /\bfree\(\)/i, /\bstdio\b/i, /\bsizeof\b/i, /\bstruct\b/i, /\bunion\b/i, /\bheader file/i, /\brecursion\b/i, /\bbitwise\b/i, /\bstack frame/i, /\bsegmentation fault/i, /\btypedef\b/i, /\blinked list\b/i, /\barray\b/i, /\bstring\b/i, /\bloop\b/i, /\bcompiler\b/i], exclude: [/\bcnn\b/i, /\boverfitting\b/i, /\bunderfitting\b/i, /\bneural network/i, /\bdeep learning/i, /\bgradient descent/i, /\bmachine learning\b/i, /\bbackpropagation\b/i, /\bnlp\b/i, /\breinforcement learning\b/i, /\btransformer\b/i, /\bk-means\b/i, /\brandom forest\b/i, /\bgenerative ai\b/i, /\bfeature engineering\b/i, /\btraining data\b/i, /\bdataset\b/i, /\bsupervised\b/i, /\bunsupervised\b/i, /\bregression\b/i, /\bclassification\b/i, /\bepoch\b/i, /\btokeniz/i, /\bhyperparameter/i] },
  { match: /data structures|advanced data structures/i, keywords: [/\bdata structure/i, /\blinked list/i, /\bstack\b/i, /\bqueue\b/i, /\bbinary tree/i, /\bbst\b/i, /\bheap\b/i, /\bgraph\b/i, /\bhash/i, /\barray\b/i, /\bbig[- ]?o\b/i, /\btime complexity/i, /\bsorting\b/i, /\bsearching\b/i, /\btraversal\b/i, /\bbfs\b/i, /\bdfs\b/i, /\bavl\b/i, /\btrie\b/i] },
  { match: /algorithm/i, keywords: [/\balgorithm/i, /\bdynamic programming/i, /\bgreedy\b/i, /\bdivide and conquer/i, /\bbacktracking\b/i, /\bbig[- ]?o\b/i, /\btime complexity/i, /\bdijkstra/i, /\bsorting\b/i, /\bbinary search/i, /\bmerge sort/i, /\bquick sort/i, /\bnp[- ]complete/i] },
  { match: /object oriented|oops?\b/i, keywords: [/\boop\b/i, /\bobject[- ]oriented/i, /\bencapsulation\b/i, /\binheritance\b/i, /\bpolymorphism\b/i, /\babstraction\b/i, /\bclass\b/i, /\bconstructor\b/i, /\binterface\b/i, /\boverloading\b/i, /\boverriding\b/i, /\bvirtual function/i] },
  { match: /database|dbms|sql/i, keywords: [/\bdatabase\b/i, /\bdbms\b/i, /\bsql\b/i, /\bnosql\b/i, /\bacid\b/i, /\bnormalization\b/i, /\bprimary key/i, /\bforeign key/i, /\bjoin\b/i, /\bindex(ing)?\b/i, /\btransaction\b/i, /\bbcnf\b/i, /\b1nf\b|\b2nf\b|\b3nf\b/i, /\bmongodb\b/i, /\bschema\b/i, /\ber diagram/i, /\bdeadlock\b/i, /\bconcurrency\b/i, /\bview\b/i, /\btrigger\b/i] },
  { match: /operating system|unix|linux/i, keywords: [/\boperating system/i, /\bprocess\b/i, /\bthread\b/i, /\bdeadlock\b/i, /\bsemaphore\b/i, /\bmutex\b/i, /\bpaging\b/i, /\bvirtual memory/i, /\bscheduling\b/i, /\bcpu\b/i, /\bkernel\b/i, /\bsystem call/i, /\bcontext switch/i, /\bfile system/i, /\blinux\b/i, /\bunix\b/i, /\bshell\b/i, /\bchmod\b/i, /\bgrep\b/i] },
  { match: /computer network|network fundamentals|wireless|communication system/i, keywords: [/\bnetwork\b/i, /\bosi\b/i, /\btcp\b/i, /\budp\b/i, /\bhttp\b/i, /\bdns\b/i, /\bip address/i, /\brouter\b/i, /\bswitch\b/i, /\bsubnet/i, /\bprotocol\b/i, /\bfirewall\b/i, /\bmac address/i, /\bbandwidth\b/i, /\bpacket\b/i, /\bssl\b|\btls\b/i, /\blan\b|\bwan\b/i, /\barp\b/i] },
  { match: /software engineering/i, keywords: [/\bsoftware engineering/i, /\bsdlc\b/i, /\bagile\b/i, /\bscrum\b/i, /\bwaterfall\b/i, /\btesting\b/i, /\bunit test/i, /\bregression\b/i, /\brequirement/i, /\buml\b/i, /\bdesign pattern/i, /\bversion control/i, /\bgit\b/i, /\bci\/cd\b/i, /\bdevops\b/i, /\bcohesion\b/i, /\bcoupling\b/i] },
  { match: /web tech|web dev|enterprise/i, keywords: [/\bhtml\b/i, /\bcss\b/i, /\bjavascript\b/i, /\breact\b/i, /\bnode\b/i, /\bexpress\b/i, /\brest\b/i, /\bapi\b/i, /\bdom\b/i, /\bhttp\b/i, /\bjson\b/i, /\bcors\b/i, /\bresponsive\b/i, /\bweb\b/i, /\bcookie\b/i, /\bsession\b/i, /\bjwt\b/i, /\bbrowser\b/i] },
  { match: /java programming|\bjava\b/i, keywords: [/\bjava\b/i, /\bjvm\b/i, /\bjdk\b/i, /\bjre\b/i, /\bspring\b/i, /\bgarbage collection/i, /\bexception/i, /\bmultithreading\b/i, /\binterface\b/i, /\bcollection\b/i, /\boop/i] },
  { match: /python/i, keywords: [/\bpython\b/i, /\bpep\b/i, /\blist comprehension/i, /\bdecorator\b/i, /\bgenerator\b/i, /\bdictionary\b/i, /\btuple\b/i, /\bnumpy\b/i, /\bpandas\b/i, /\bflask\b|\bdjango\b/i, /\bgil\b/i] },
  { match: /introduction to ai|artificial intelligence|ai ethics|generative ai|edge ai/i, keywords: [/\bartificial intelligence\b/i, /\bai\b/i, /\bexpert system/i, /\bheuristic\b/i, /\bsearch\b/i, /\bllm\b/i, /\bgenerative\b/i, /\bprompt\b/i, /\bethics\b/i, /\bbias\b/i, /\bedge ai\b/i, /\bagent\b/i, /\bturing\b/i, /\btransformer\b/i] },
  { match: /machine learning|data mining|reinforcement learning|big data|mlops/i, keywords: [/\bmachine learning\b/i, /\bml\b/i, /\bsupervised\b/i, /\bunsupervised\b/i, /\boverfitting\b/i, /\bunderfitting\b/i, /\bregression\b/i, /\bclassification\b/i, /\bclustering\b/i, /\bk-means\b/i, /\brandom forest\b/i, /\bdecision tree\b/i, /\bsvm\b/i, /\bgradient descent\b/i, /\bcross[- ]validation\b/i, /\breinforcement\b/i, /\bfeature\b/i, /\bdataset\b/i, /\bprecision\b|\brecall\b|\bf1\b/i, /\bbig data\b/i, /\bhadoop\b|\bspark\b/i, /\bmlops\b/i] },
  { match: /deep learning|neural|computer vision|nlp|natural language/i, keywords: [/\bdeep learning\b/i, /\bneural network/i, /\bcnn\b/i, /\brnn\b/i, /\blstm\b/i, /\bbackpropagation\b/i, /\bactivation\b/i, /\brelu\b/i, /\btransformer\b/i, /\battention\b/i, /\btoken/i, /\bnlp\b/i, /\bembedding\b/i, /\bcomputer vision\b/i, /\bconvolution\b/i, /\bpooling\b/i, /\bepoch\b/i, /\bdropout\b/i] },
  { match: /cyber|cryptography|ethical hacking|network security|web application security|forensics|incident response|malware|penetration|soc|cyber law/i, keywords: [/\bsecurity\b/i, /\bcyber\b/i, /\bencrypt/i, /\bdecrypt/i, /\bcrypto/i, /\bhash/i, /\brsa\b|\baes\b/i, /\bphishing\b/i, /\bmalware\b/i, /\bransomware\b/i, /\bsql injection\b/i, /\bxss\b/i, /\bcsrf\b/i, /\bfirewall\b/i, /\bddos\b/i, /\bpenetration\b/i, /\bvulnerability\b/i, /\bforensic/i, /\bincident\b/i, /\bzero[- ]trust\b/i, /\bauthentication\b/i, /\bauthorization\b/i, /\bhacking\b/i, /\bsoc\b/i, /\bhttps\b|\btls\b|\bssl\b/i] },
  { match: /cloud|devops/i, keywords: [/\bcloud\b/i, /\baws\b|\bazure\b|\bgcp\b/i, /\biaas\b|\bpaas\b|\bsaas\b/i, /\bdocker\b/i, /\bkubernetes\b/i, /\bcontainer\b/i, /\bci\/cd\b/i, /\bdevops\b/i, /\bmicroservice/i, /\bserverless\b/i, /\bload balanc/i, /\bvirtualization\b/i] },
  { match: /math|linear algebra|discrete|probability|statistics/i, keywords: [/\bmatrix\b|\bmatrices\b/i, /\bvector\b/i, /\beigen/i, /\bdeterminant/i, /\bprobability\b/i, /\bbayes/i, /\bvariance\b/i, /\bmean\b|\bmedian\b/i, /\bdistribution\b/i, /\bgraph theory/i, /\bset\b/i, /\bcalculus\b/i, /\bderivative\b/i, /\bintegral\b/i, /\bpermutation\b/i, /\bcombination\b/i, /\blogic\b/i, /\bequation\b/i, /\bprime\b/i, /\blinear algebra/i, /\bdiscrete\b/i, /\bstatistics\b/i] },
  { match: /digital electronics|digital logic|microprocessor|computer organization|vlsi|embedded/i, keywords: [/\bdigital\b/i, /\blogic gate/i, /\bboolean\b/i, /\bflip[- ]flop/i, /\bregister\b/i, /\bmultiplexer\b|\bmux\b/i, /\bk[- ]map\b/i, /\bbinary\b/i, /\bhexadecimal\b/i, /\bcpu\b/i, /\balu\b/i, /\bcache\b/i, /\bpipeline\b/i, /\bmicroprocessor\b/i, /\bvlsi\b/i, /\bembedded\b/i, /\bcircuit\b/i, /\bcmos\b/i, /\badc\b|\bdac\b/i] },
  { match: /theory of computation|compiler/i, keywords: [/\bautomata\b/i, /\bdfa\b|\bnfa\b/i, /\bregular expression/i, /\bturing\b/i, /\bgrammar\b/i, /\bcfg\b/i, /\bcompiler\b/i, /\blexical\b/i, /\bparser\b|\bparsing\b/i, /\bsyntax\b/i, /\bpushdown\b/i, /\bdecidable\b/i, /\bhalting\b/i] },
  { match: /blockchain/i, keywords: [/\bblockchain\b/i, /\bsmart contract/i, /\bconsensus\b/i, /\bproof of work/i, /\bproof of stake/i, /\bhash\b/i, /\bdecentralized\b/i, /\bledger\b/i, /\bweb3\b/i, /\bcrypto/i] },
  { match: /internet of things|\biot\b/i, keywords: [/\biot\b/i, /\bsensor\b/i, /\bactuator\b/i, /\bmqtt\b/i, /\barduino\b/i, /\braspberry\b/i, /\bedge\b/i, /\bembedded\b/i] },
  { match: /mobile/i, keywords: [/\bmobile\b/i, /\bandroid\b/i, /\bios\b/i, /\bflutter\b/i, /\breact native/i, /\bapk\b/i, /\bkotlin\b/i, /\bswift\b/i, /\bresponsive\b/i] },
  { match: /english|communication|seminar|environmental|project work|industrial training/i, keywords: [/\bcommunication\b/i, /\bwriting\b/i, /\bpresentation\b/i, /\bgrammar\b/i, /\bteam\b/i, /\bproject\b/i, /\bmanagement\b/i, /\benvironment\b/i, /\bdocumentation\b/i, /\bstakeholder\b/i, /\bdeadline\b/i] },
];

export function normalizeDifficulty(diff) {
  const d = String(diff || 'medium').toLowerCase().trim();
  if (['easy', 'beginner', 'basic', 'low'].includes(d)) return 'easy';
  if (['hard', 'advanced', 'high', 'expert', 'difficult'].includes(d)) return 'hard';
  return 'medium';
}

/**
 * Returns true ONLY for actual programming/coding/implementation subjects.
 * Theory, math, communication, science, and law subjects return false so the
 * "Coding Practice" tab is hidden for them.
 */
export function isCodingSubject(subjectName) {
  const s = String(subjectName || '').trim();
  if (!s) return false;
  // Explicitly non-coding theory/math/management/law subjects
  if (/linear algebra|mathematics|probability|statistics|discrete math|english|communication|environmental|physics|chemistry|mechanics|thermodynamics|fluid|strength|surveying|concrete|structural|geotechnical|ethics|cyber law|seminar|industrial training|project work|economics|accounting|marketing|finance|history|psychology|sociology|literature|construction management|business management|drawing|graphics|workshop/i.test(s)) {
    return false;
  }
  return /programming|data structure|algorithm|object oriented|\boops?\b|\bjava\b|\bpython\b|web tech|web dev|mobile app|compiler|coding|c\+\+|javascript|full stack|devops|mlops|penetration testing|machine learning|deep learning|natural language|computer vision|reinforcement learning|data mining|big data|software engineering|database|dbms|unix|linux/i.test(s);
}

// Deterministic FNV-1a string hash for repeatable shuffling
function hashString(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Deterministic Fisher-Yates shuffle that preserves the exact correct answer index
export function shuffleMcqOptions(mcq) {
  if (!mcq || !Array.isArray(mcq.options) || mcq.options.length < 2) {
    return { ...mcq, difficulty: normalizeDifficulty(mcq?.difficulty) };
  }

  const options = [...mcq.options];
  const origAnswerIdx = typeof mcq.answer === 'number' && mcq.answer >= 0 && mcq.answer < options.length
    ? mcq.answer
    : 0;
  const correctValue = options[origAnswerIdx];

  // Seeded PRNG (mulberry32) based on question ID + text
  let seed = hashString(`${mcq.id || ''}|${mcq.question || ''}`);
  const rand = () => {
    seed += 0x6D2B79F5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }

  const newAnswerIdx = options.indexOf(correctValue);
  return {
    ...mcq,
    options,
    answer: newAnswerIdx >= 0 ? newAnswerIdx : 0,
    difficulty: normalizeDifficulty(mcq.difficulty),
  };
}

function getSourceMap(type) {
  if (type === 'mcqs') return MCQS_BY_COURSE;
  if (type === 'interview') return INTERVIEW_QUESTIONS_BY_COURSE;
  return PRACTICE_QUESTIONS_BY_COURSE;
}

function getSubjectRule(subjectName) {
  const s = String(subjectName || '').trim();
  const found = SUBJECT_RULES.find(r => r.match.test(s));
  if (found) return found;

  // Fallback: extract meaningful words (>3 chars) from the subject name itself
  const stopWords = new Set(['with', 'from', 'into', 'basics', 'basic', 'fundamentals', 'introduction', 'advanced', 'theory', 'design', 'systems', 'system', 'engineering', 'applications', 'application', 'management', 'part', 'work']);
  const tokens = s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 3 && !stopWords.has(w));

  return {
    keywords: tokens.map(t => new RegExp(`\\b${t}`, 'i')),
    exclude: [],
  };
}

function matchesRule(q, rule) {
  const text = `${q.question || ''} ${q.answer || ''} ${q.explanation || ''}`;
  if (rule.exclude && rule.exclude.some(re => re.test(text))) return false;
  if (!rule.keywords || rule.keywords.length === 0) return false;
  return rule.keywords.some(re => re.test(text));
}

function normalizeQuestionList(list, type) {
  return list.map(q =>
    type === 'mcqs'
      ? shuffleMcqOptions(q)
      : { ...q, difficulty: normalizeDifficulty(q.difficulty) }
  );
}

function dedupeQuestions(list) {
  const seen = new Set();
  return list.filter(q => {
    const key = String(q.question || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function rebalanceDifficulties(list) {
  if (!Array.isArray(list) || list.length === 0) return [];
  const hasEasy = list.some(q => q.difficulty === 'easy');
  const hasMedium = list.some(q => q.difficulty === 'medium');
  const hasHard = list.some(q => q.difficulty === 'hard');

  if (hasEasy && hasMedium && hasHard) return list;

  // Deterministic difficulty balancing based on question/answer length complexity
  // so every subject has real Easy, Medium, and Hard pools (when >= 3 items exist)
  const clone = list.map((q, idx) => ({ ...q, _idx: idx, _len: String(q.answer || q.explanation || q.question || '').length }));
  const byComplexity = [...clone].sort((a, b) => a._len - b._len || a._idx - b._idx);

  if (list.length >= 3) {
    if (!hasHard) {
      const hardCount = Math.max(1, Math.floor(list.length * 0.25));
      for (let i = byComplexity.length - hardCount; i < byComplexity.length; i++) {
        byComplexity[i].difficulty = 'hard';
      }
    }
    if (!hasEasy) {
      const easyCount = Math.max(1, Math.floor(list.length * 0.25));
      for (let i = 0; i < easyCount; i++) {
        if (byComplexity[i].difficulty !== 'hard') byComplexity[i].difficulty = 'easy';
      }
    }
    if (!hasMedium) {
      const midIdx = Math.floor(byComplexity.length / 2);
      byComplexity[midIdx].difficulty = 'medium';
    }
  }

  return clone.map(({ _idx, _len, ...rest }) => rest);
}

/**
 * Returns strictly subject-relevant, normalized, deduplicated questions for a
 * given (courseId, subjectName, type).
 * - MCQs are deterministically shuffled across A/B/C/D.
 * - Difficulties are normalized to 'easy' | 'medium' | 'hard' and balanced.
 * - Empty courses (mtech, diploma, polytechnic) pull from related course pools.
 */
export function getSubjectQuestions({ courseId, subjectName, type = 'practice' }) {
  const map = getSourceMap(type);
  const rule = getSubjectRule(subjectName);
  const primary = map[courseId] || [];
  const relatedIds = RELATED_COURSES[courseId] || ['btech-cse', 'bca'];

  // 1. Strict subject matches from the selected course first
  const primaryMatches = primary.filter(q => matchesRule(q, rule));

  // 2. Strict subject matches from related courses (never pulls unrelated subjects!)
  const siblingMatches = [];
  for (const rid of relatedIds) {
    const list = map[rid] || [];
    for (const q of list) {
      if (matchesRule(q, rule)) {
        siblingMatches.push(q);
      }
    }
  }

  const matched = rebalanceDifficulties(
    dedupeQuestions(
      normalizeQuestionList([...primaryMatches, ...siblingMatches], type)
    )
  );

  // If the subject is very niche (e.g. a non-CS elective with no matching keywords yet),
  // fall back to a deterministic subject-seeded slice of the course's OWN questions
  // so different subjects in the same course don't all show identical items!
  if (matched.length === 0) {
    const fallbackPool = primary.length > 0
      ? primary
      : relatedIds.flatMap(rid => map[rid] || []);
    const safeFallback = fallbackPool.filter(q => {
      if (!rule.exclude || rule.exclude.length === 0) return true;
      const text = `${q.question || ''} ${q.answer || ''} ${q.explanation || ''}`;
      return !rule.exclude.some(re => re.test(text));
    });
    const deduped = dedupeQuestions(normalizeQuestionList(safeFallback, type));
    const offset = deduped.length > 12 ? hashString(`${courseId}|${subjectName}|${type}`) % deduped.length : 0;
    const rotated = [...deduped.slice(offset), ...deduped.slice(0, offset)].slice(0, 15);
    return {
      questions: rebalanceDifficulties(rotated),
      isExactMatch: false,
    };
  }

  return {
    questions: matched,
    isExactMatch: true,
  };
}

/**
 * Returns Important Questions for a subject — prioritizing 'hard' questions,
 * never showing 0 when the subject has questions available.
 */
export function getImportantQuestions(practiceQuestions, selectedDifficulty = 'all') {
  if (!Array.isArray(practiceQuestions) || practiceQuestions.length === 0) return [];

  if (selectedDifficulty !== 'all') {
    const byDiff = practiceQuestions.filter(q => q.difficulty === selectedDifficulty);
    return byDiff;
  }

  const hard = practiceQuestions.filter(q => q.difficulty === 'hard');
  if (hard.length >= 3) return hard;

  // Fill up to 6 important items with medium/detailed questions so the tab is never empty
  const medium = practiceQuestions.filter(q => q.difficulty === 'medium');
  const easy = practiceQuestions.filter(q => q.difficulty === 'easy');
  return [...hard, ...medium, ...easy].slice(0, Math.max(hard.length, Math.min(6, practiceQuestions.length)));
}
