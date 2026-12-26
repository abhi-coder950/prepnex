export const COMPANIES = [
  {
    id: 'tcs-nqt',
    name: 'TCS NQT',
    tagline: 'National Qualifier Test — Ninja, Digital & Prime',
    color: 'indigo',
    aptitude: [
      { id: 'tcs-a1', question: 'A train 180 m long crosses a platform 120 m long in 15 seconds. What is its speed in km/h?', options: ['72 km/h', '60 km/h', '54 km/h', '80 km/h'], answer: 0, difficulty: 'easy', explanation: 'Total distance = 180 + 120 = 300 m. Speed = 300 / 15 = 20 m/s = 20 × 18/5 = 72 km/h.' },
      { id: 'tcs-a2', question: 'If 20% of A = 30% of B = 1/6 of C, find A : B : C.', options: ['15 : 10 : 18', '10 : 15 : 18', '18 : 10 : 15', '12 : 10 : 15'], answer: 0, difficulty: 'medium', explanation: 'A/5 = 3B/10 = C/6 = k ⇒ A = 5k, B = 10k/3, C = 6k. Multiply by 3 ⇒ 15 : 10 : 18.' },
      { id: 'tcs-a3', question: 'Find the remainder when 7^100 is divided by 6.', options: ['1', '0', '5', '4'], answer: 0, difficulty: 'medium', explanation: '7 ≡ 1 (mod 6), so 7^100 ≡ 1^100 ≡ 1 (mod 6).' }
    ],
    coding: [
      { id: 'tcs-c1', title: 'Move All Zeros to End of Array', difficulty: 'easy', description: 'Given an integer array representing chocolate packets (0 = empty), push all empty packets to the end while preserving relative order.', sampleInput: '4 5 0 1 9 0 5 0', sampleOutput: '4 5 1 9 5 0 0 0', explanation: 'Use a write pointer to copy all non-zero elements forward, then fill remaining positions with 0. Time O(n), Space O(1).' },
      { id: 'tcs-c2', title: 'Count Pairs with Given Difference', difficulty: 'medium', description: 'Given an array of N distinct integers and integer K, count pairs (a, b) such that |a - b| = K.', sampleInput: '1 5 3 4 2\nK = 2', sampleOutput: '3', explanation: 'Store all elements in a HashSet; for each x check if x + K exists in the set. Time O(n).' }
    ],
    interview: [
      { id: 'tcs-i1', question: 'Explain the difference between C structures and unions, and when you would use each.', answer: 'A struct allocates separate memory for every member (size ≥ sum of members). A union shares the same memory location among all members (size = largest member), saving memory when only one member is active at a time.', difficulty: 'easy' },
      { id: 'tcs-i2', question: 'Why do you want to join TCS, and are you comfortable with relocation and shifts?', answer: 'Highlight TCS’s global scale, continuous learning programs (Xplore/Elevate), and diverse technology projects. Express genuine flexibility regarding project domain, location, and shift requirements as a fresher.', difficulty: 'easy' }
    ]
  },
  {
    id: 'infosys',
    name: 'Infosys',
    tagline: 'SE, DSE & Specialist Programmer Drives',
    color: 'cyan',
    aptitude: [
      { id: 'inf-a1', question: 'In a class of 60 students, 35 play cricket, 25 play football, and 10 play both. How many play neither?', options: ['10', '15', '20', '5'], answer: 0, difficulty: 'easy', explanation: 'Union = 35 + 25 - 10 = 50. Neither = 60 - 50 = 10.' },
      { id: 'inf-a2', question: 'A sum doubles itself in 5 years at simple interest. In how many years will it become 5 times itself?', options: ['20 years', '25 years', '15 years', '18 years'], answer: 0, difficulty: 'medium', explanation: 'SI = P in 5 yrs ⇒ R = 20%. To become 5P, SI = 4P ⇒ T = 4 × 5 = 20 years.' },
      { id: 'inf-a3', question: 'What is the probability of getting a sum of 9 when two fair dice are thrown together?', options: ['1/9', '1/6', '1/12', '2/9'], answer: 0, difficulty: 'easy', explanation: 'Favorable pairs: (3,6), (4,5), (5,4), (6,3) → 4/36 = 1/9.' }
    ],
    coding: [
      { id: 'inf-c1', title: 'Minimum Platforms Required', difficulty: 'medium', description: 'Given arrival and departure times of N trains, find the minimum number of platforms required so no train waits.', sampleInput: 'arr=[900,940,950], dep=[910,1200,1120]', sampleOutput: '2', explanation: 'Sort arrival and departure arrays and use two pointers to track max overlapping trains. Time O(n log n).' },
      { id: 'inf-c2', title: 'Longest Substring Without Repeating Characters', difficulty: 'medium', description: 'Given a string s, find the length of the longest substring containing all unique characters.', sampleInput: 'abcabcbb', sampleOutput: '3', explanation: 'Use a sliding window with a HashMap storing each character’s last seen index. Time O(n).' }
    ],
    interview: [
      { id: 'inf-i1', question: 'What are ACID properties in DBMS and give a real-life banking example?', answer: 'Atomicity (debit and credit both succeed or fail together), Consistency (total balance conserved), Isolation (concurrent transfers don’t corrupt data), Durability (committed transfer survives power failure).', difficulty: 'medium' },
      { id: 'inf-i2', question: 'Tell me about a time you resolved a disagreement in a team project.', answer: 'Use STAR: describe the context, listen objectively to both approaches, compare tradeoffs using data/time constraints, agree on a pragmatic solution, and share the successful result.', difficulty: 'easy' }
    ]
  },
  {
    id: 'wipro',
    name: 'Wipro',
    tagline: 'NLTH, Elite & Turbo Placement Drives',
    color: 'violet',
    aptitude: [
      { id: 'wip-a1', question: 'What is the next number in the series: 2, 6, 12, 20, 30, ?', options: ['42', '40', '44', '38'], answer: 0, difficulty: 'easy', explanation: 'Differences are +4, +6, +8, +10, so next is +12 → 30 + 12 = 42 (n(n+1)).' },
      { id: 'wip-a2', question: 'A pipe fills a tank in 6 hours and another empties it in 12 hours. If both are open, how long to fill the tank?', options: ['12 hours', '9 hours', '8 hours', '10 hours'], answer: 0, difficulty: 'easy', explanation: 'Net rate = 1/6 - 1/12 = 1/12 tank/hour ⇒ 12 hours.' },
      { id: 'wip-a3', question: 'If "CAT" is coded as 24, what is "DOG" coded as? (A=1..Z=26)', options: ['26', '24', '27', '25'], answer: 0, difficulty: 'easy', explanation: 'C(3)+A(1)+T(20)=24. D(4)+O(15)+G(7)=26.' }
    ],
    coding: [
      { id: 'wip-c1', title: 'Check Armstrong Number', difficulty: 'easy', description: 'Determine whether an N-digit integer equals the sum of its digits each raised to the power N.', sampleInput: '153', sampleOutput: 'true', explanation: '1^3 + 5^3 + 3^3 = 153. Count digits, sum Math.pow(digit, count), compare with original.' },
      { id: 'wip-c2', title: 'Sort Array of 0s, 1s and 2s', difficulty: 'medium', description: 'Sort an array containing only 0, 1, and 2 in a single pass without using built-in sort.', sampleInput: '2 0 2 1 1 0', sampleOutput: '0 0 1 1 2 2', explanation: 'Dutch National Flag algorithm with low, mid, and high pointers. Time O(n), Space O(1).' }
    ],
    interview: [
      { id: 'wip-i1', question: 'Explain the difference between method overloading and method overriding.', answer: 'Overloading happens within the same class with the same method name and different parameter lists (compile-time polymorphism). Overriding occurs in a subclass redefining a superclass method with the same signature (runtime polymorphism).', difficulty: 'easy' },
      { id: 'wip-i2', question: 'What is normalization in SQL and why is 3NF important?', answer: 'Normalization eliminates redundant data and update anomalies. 3NF ensures 2NF plus no transitive dependency of non-key attributes on the primary key.', difficulty: 'medium' }
    ]
  },
  {
    id: 'accenture',
    name: 'Accenture',
    tagline: 'ASE & Advanced ASE Campus Drives',
    color: 'emerald',
    aptitude: [
      { id: 'acc-a1', question: 'What will be the output of pseudo-code: x = 5; y = 3; x = x ^ y; y = x ^ y; x = x ^ y; print(x, y)', options: ['3 5', '5 3', '0 0', '8 2'], answer: 0, difficulty: 'easy', explanation: 'XOR swap exchanges x and y without a temp variable, so x=3 and y=5.' },
      { id: 'acc-a2', question: 'In TCP/IP, which layer handles end-to-end reliable delivery and flow control?', options: ['Transport Layer', 'Network Layer', 'Data Link Layer', 'Application Layer'], answer: 0, difficulty: 'easy', explanation: 'TCP operates at the Transport Layer ensuring reliable, ordered delivery.' },
      { id: 'acc-a3', question: 'A merchant buys goods at ₹500 and sells at 20% profit. What is the selling price?', options: ['₹600', '₹580', '₹620', '₹550'], answer: 0, difficulty: 'easy', explanation: 'SP = 500 × 1.20 = ₹600.' }
    ],
    coding: [
      { id: 'acc-c1', title: 'Rat Count House Problem', difficulty: 'easy', description: 'Given r rats, unit food per rat, and an array of house food amounts, return minimum number of houses needed to feed all rats.', sampleInput: 'r=7, unit=2, arr=[2,8,3,5,7,4,1,2]', sampleOutput: '4', explanation: 'Total food needed = r * unit = 14. Sum elements until running sum >= 14 (2+8+3+5 = 18 ⇒ 4 houses).' },
      { id: 'acc-c2', title: 'Password Checker Validator', difficulty: 'easy', description: 'Return 1 if a password has length ≥ 4, at least one digit, one uppercase letter, no space or slash, and does not start with a digit.', sampleInput: 'aA1_67', sampleOutput: '1', explanation: 'Iterate characters once tracking hasDigit, hasUpper, and invalid chars. Time O(n).' }
    ],
    interview: [
      { id: 'acc-i1', question: 'Explain your final-year or best academic project and the toughest bug you fixed in it.', answer: 'Give a crisp 60-second overview (problem, tech stack, your exact role, live impact). Then explain one real bug using: symptom → how you debugged → root cause → fix → what you learned.', difficulty: 'easy' },
      { id: 'acc-i2', question: 'What is the difference between HTTP GET and POST requests?', answer: 'GET retrieves data with parameters in the URL, is idempotent and cacheable. POST sends data in the request body to create/submit resources and is not idempotent.', difficulty: 'easy' }
    ]
  },
  {
    id: 'cognizant',
    name: 'Cognizant',
    tagline: 'GenC, GenC Elevate & GenC Next',
    color: 'blue',
    aptitude: [
      { id: 'cog-a1', question: 'Which SQL command removes all rows from a table quickly without logging individual row deletions?', options: ['TRUNCATE', 'DELETE', 'DROP', 'REMOVE'], answer: 0, difficulty: 'easy', explanation: 'TRUNCATE removes all rows while preserving table structure and is faster than DELETE.' },
      { id: 'cog-a2', question: 'An article sold for ₹450 incurs a 10% loss. At what price should it be sold to gain 10%?', options: ['₹550', '₹540', '₹525', '₹500'], answer: 0, difficulty: 'medium', explanation: 'CP = 450 / 0.9 = ₹500. For 10% gain, SP = 500 × 1.1 = ₹550.' },
      { id: 'cog-a3', question: 'What is the average time complexity of searching in a balanced Binary Search Tree?', options: ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'], answer: 0, difficulty: 'easy', explanation: 'Each comparison eliminates half the tree, giving O(log n) search time.' }
    ],
    coding: [
      { id: 'cog-c1', title: 'Generate Fuel Consumption Report', difficulty: 'easy', description: 'Given liters of fuel and distance in km, validate positive inputs and compute L/100km and miles/gallon.', sampleInput: 'liters=20, distance=150', sampleOutput: '13.33 L/100km', explanation: 'Check liters > 0 and distance > 0; formula = (liters / distance) * 100.' },
      { id: 'cog-c2', title: 'Find Missing Number in 1..N', difficulty: 'easy', description: 'Given an array of N-1 distinct integers from 1 to N, find the missing number in O(n) time and O(1) space.', sampleInput: '1 2 4 5', sampleOutput: '3', explanation: 'Use expected sum N*(N+1)/2 minus actual array sum (or XOR all indices and values).' }
    ],
    interview: [
      { id: 'cog-i1', question: 'Explain the difference between INNER JOIN, LEFT JOIN, and RIGHT JOIN in SQL.', answer: 'INNER JOIN returns matching rows from both tables. LEFT JOIN returns all rows from the left table with NULLs for unmatched right rows. RIGHT JOIN does the opposite.', difficulty: 'easy' },
      { id: 'cog-i2', question: 'How do you handle tight deadlines or sudden requirement changes?', answer: 'Stay calm, clarify priorities with the team/mentor, break the work into smallest shippable pieces, communicate risks early, and verify quality before delivery.', difficulty: 'easy' }
    ]
  }
];

export const POPULAR_COMPANIES = [
  { id: 'tcs-nqt', name: 'TCS NQT', hasLocalPack: true },
  { id: 'infosys', name: 'Infosys', hasLocalPack: true },
  { id: 'wipro', name: 'Wipro', hasLocalPack: true },
  { id: 'accenture', name: 'Accenture', hasLocalPack: true },
  { id: 'cognizant', name: 'Cognizant', hasLocalPack: true },
  { id: 'capgemini', name: 'Capgemini', hasLocalPack: false },
  { id: 'hcltech', name: 'HCLTech', hasLocalPack: false },
  { id: 'tech-mahindra', name: 'Tech Mahindra', hasLocalPack: false },
  { id: 'deloitte', name: 'Deloitte', hasLocalPack: false },
  { id: 'ibm', name: 'IBM', hasLocalPack: false },
  { id: 'ltimindtree', name: 'LTIMindtree', hasLocalPack: false },
  { id: 'oracle', name: 'Oracle', hasLocalPack: false },
  { id: 'zoho', name: 'Zoho', hasLocalPack: false },
  { id: 'amazon', name: 'Amazon', hasLocalPack: false },
  { id: 'microsoft', name: 'Microsoft', hasLocalPack: false },
  { id: 'google', name: 'Google', hasLocalPack: false },
  { id: 'flipkart', name: 'Flipkart', hasLocalPack: false },
  { id: 'persistent', name: 'Persistent', hasLocalPack: false },
  { id: 'hexaware', name: 'Hexaware', hasLocalPack: false },
  { id: 'mindtree', name: 'Mindtree', hasLocalPack: false }
];
