import { getAuthToken } from '../utils/authStorage';
import React, { useState, useMemo, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, BookOpen, FileText, Lightbulb, MessageSquare,
  CheckCircle, XCircle, Clock, Target, ArrowRight, Play, Award, Code,
  Sparkles, Loader2
} from 'lucide-react';
import { COURSES } from '../data/courseData';
import BackButton from '../components/BackButton';
import BookmarkButton from '../components/BookmarkButton';
import { useBookmarks } from '../hooks/useBookmarks';
import { useAuth } from '../context/AuthContext';
import {
  getSubjectQuestions,
  getImportantQuestions,
  shuffleMcqOptions,
  normalizeDifficulty,
  isCodingSubject
} from '../utils/courseQuestionHelper';

const CODING_COURSES = ['bca', 'bca-ai', 'bca-cyber', 'mca', 'btech-cse', 'btech-it', 'diploma', 'polytechnic'];

const TABS_BASE = [
  { id: 'practice', label: 'Practice Questions', icon: Target },
  { id: 'important', label: 'Important Questions', icon: Award },
  { id: 'interview', label: 'Interview Questions', icon: MessageSquare },
  { id: 'mcqs', label: 'MCQs', icon: CheckCircle },
  { id: 'mock', label: 'Mock Tests', icon: Play },
];

const CODING_TAB = { id: 'coding', label: 'Coding Practice', icon: Code };

const difficultyColors = {
  easy: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  medium: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  hard: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20' },
};

const CODING_QUESTIONS = [
  { id: 'code1', title: 'Two Sum', difficulty: 'easy', description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.', inputFormat: 'First line: array of integers separated by space\nSecond line: target integer', outputFormat: 'Return indices of the two numbers as space-separated integers.', constraints: '2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nExactly one valid answer exists.', sampleInput: '2 7 11 15\n9', sampleOutput: '0 1', explanation: 'Use a hash map to store each number\'s index. For each number, check if target - num exists in the hash map. This gives O(n) time complexity.', testCases: [{ input: '2 7 11 15\n9', expectedOutput: '0 1', isHidden: false }, { input: '3 2 4\n6', expectedOutput: '1 2', isHidden: false }, { input: '3 3\n6', expectedOutput: '0 1', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function twoSum(nums, target) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def twoSum(nums, target):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code2', title: 'Reverse a Linked List', difficulty: 'easy', description: 'Given the `head` of a singly linked list, reverse the list, and return the reversed list.\n\nImplement both iterative and recursive approaches.', inputFormat: 'A linked list of n nodes.\nFirst line: n (number of nodes)\nSecond line: n space-separated integers', outputFormat: 'The reversed linked list as space-separated integers.', constraints: '1 <= n <= 5 * 10^4\n-5000 <= Node.val <= 5000', sampleInput: '5\n1 2 3 4 5', sampleOutput: '5 4 3 2 1', explanation: 'Iterative approach: Use three pointers (prev, curr, next) to reverse links. Time O(n), Space O(1). Recursive approach: Recurse to end, then reverse links on way back.', testCases: [{ input: '5\n1 2 3 4 5', expectedOutput: '5 4 3 2 1', isHidden: false }, { input: '2\n1 2', expectedOutput: '2 1', isHidden: false }, { input: '1\n1', expectedOutput: '1', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function reverseList(head) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def reverseList(head):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: 'struct ListNode {\n    int val;\n    ListNode *next;\n    ListNode(int x) : val(x), next(nullptr) {}\n};\n\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class ListNode {\n    int val;\n    ListNode next;\n    ListNode(int val) { this.val = val; }\n}\n\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code3', title: 'Valid Parentheses', difficulty: 'easy', description: 'Given a string `s` containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.', inputFormat: 'A string s consisting of parentheses characters.', outputFormat: 'Return "true" if valid, "false" otherwise.', constraints: '1 <= s.length <= 10^4\ns consists of parentheses only.', sampleInput: '([])', sampleOutput: 'true', explanation: 'Use a stack. Push opening brackets. When encountering a closing bracket, check if the top of the stack is the matching opening bracket. The string is valid if the stack is empty at the end.', testCases: [{ input: '([])', expectedOutput: 'true', isHidden: false }, { input: '(]', expectedOutput: 'false', isHidden: false }, { input: '{[]}', expectedOutput: 'true', isHidden: false }, { input: '([)]', expectedOutput: 'false', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function isValid(s) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def isValid(s):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <stack>\n#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValid(string s) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public boolean isValid(String s) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code4', title: 'Merge Two Sorted Arrays', difficulty: 'easy', description: 'Given two sorted integer arrays `nums1` and `nums2`, merge them into a single sorted array and return it.\n\nDo not modify the original arrays. Create a new array.', inputFormat: 'First line: space-separated integers of nums1\nSecond line: space-separated integers of nums2', outputFormat: 'Return merged sorted array as space-separated integers.', constraints: '0 <= nums1.length, nums2.length <= 10^4\n1 <= nums1.length + nums2.length <= 10^4\n-10^9 <= nums1[i], nums2[i] <= 10^9', sampleInput: '1 3 5\n2 4 6', sampleOutput: '1 2 3 4 5 6', explanation: 'Use two pointers, one for each array. Compare elements and append the smaller one to the result. Time O(n+m), Space O(n+m).', testCases: [{ input: '1 3 5\n2 4 6', expectedOutput: '1 2 3 4 5 6', isHidden: false }, { input: '\n1 2 3', expectedOutput: '1 2 3', isHidden: false }, { input: '1\n', expectedOutput: '1', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function merge(nums1, nums2) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def merge(nums1, nums2):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> merge(vector<int>& nums1, vector<int>& nums2) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public int[] merge(int[] nums1, int[] nums2) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code5', title: 'Binary Search', difficulty: 'easy', description: 'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return -1.\n\nYou must write an algorithm with O(log n) runtime complexity.', inputFormat: 'First line: space-separated sorted integers\nSecond line: target integer', outputFormat: 'Return index of target, or -1 if not found.', constraints: '1 <= nums.length <= 10^4\n-10^4 < nums[i], target < 10^4\nAll integers in nums are unique.\nnums is sorted in ascending order.', sampleInput: '2 5 8 12 16 23 38 56 72 91\n23', sampleOutput: '5', explanation: 'Compare target with middle element. If target is smaller, search left half. If larger, search right half. Repeat until found or search space is empty. Time O(log n).', testCases: [{ input: '2 5 8 12 16 23 38 56 72 91\n23', expectedOutput: '5', isHidden: false }, { input: '1 3 5 7\n4', expectedOutput: '-1', isHidden: false }, { input: '10\n10', expectedOutput: '0', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function binarySearch(nums, target) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def binarySearch(nums, target):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int binarySearch(vector<int>& nums, int target) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public int binarySearch(int[] nums, int target) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code6', title: 'Maximum Subarray (Kadane\'s Algorithm)', difficulty: 'medium', description: 'Given an integer array `nums`, find the subarray with the largest sum, and return its sum.\n\nA subarray is a contiguous non-empty sequence of elements within an array.', inputFormat: 'First line: integer n (size of array)\nSecond line: n space-separated integers', outputFormat: 'Return the maximum subarray sum.', constraints: '1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4', sampleInput: '9\n-2 1 -3 4 -1 2 1 -5 4', sampleOutput: '6', explanation: 'Kadane\'s algorithm: Track current sum. If current sum becomes negative, reset to 0. At each step, update maximum. The maximum subarray is [4, -1, 2, 1] with sum 6.', testCases: [{ input: '9\n-2 1 -3 4 -1 2 1 -5 4', expectedOutput: '6', isHidden: false }, { input: '1\n1', expectedOutput: '1', isHidden: false }, { input: '5\n5 4 -1 7 8', expectedOutput: '23', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function maxSubArray(nums) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def maxSubArray(nums):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\n#include <algorithm>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public int maxSubArray(int[] nums) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code7', title: 'Level Order Traversal of Binary Tree', difficulty: 'medium', description: 'Given the `root` of a binary tree, return the level order traversal of its nodes\' values (i.e., from left to right, level by level).', inputFormat: 'Level order input of binary tree. Use -1 for null nodes.', outputFormat: 'Return 2D array where each inner array contains values at that level.', constraints: '0 <= number of nodes <= 2000\n-1000 <= Node.val <= 1000', sampleInput: '3 9 20 -1 -1 15 7', sampleOutput: '[[3],[9,20],[15,7]]', explanation: 'Use a queue for BFS. Enqueue root, then process level by level. For each level, record the number of nodes, dequeue that many, and enqueue their children.', testCases: [{ input: '3 9 20 -1 -1 15 7', expectedOutput: '[[3],[9,20],[15,7]]', isHidden: false }, { input: '1', expectedOutput: '[[1]]', isHidden: false }, { input: '', expectedOutput: '[]', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function levelOrder(root) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def levelOrder(root):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\n#include <queue>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left, *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nclass Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'import java.util.*;\n\nclass TreeNode {\n    int val;\n    TreeNode left, right;\n    TreeNode(int x) { val = x; }\n}\n\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code8', title: 'Detect Cycle in Linked List', difficulty: 'medium', description: 'Given `head`, the head of a linked list, determine if the linked list has a cycle in it.\n\nThere is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.', inputFormat: 'First line: n (number of nodes)\nSecond line: n space-separated integers\nThird line: position of node (0-indexed) where tail connects, -1 if no cycle', outputFormat: 'Return "true" if cycle exists, "false" otherwise.', constraints: '0 <= n <= 10^4\n-10^5 <= Node.val <= 10^5\npos is -1 or a valid index.', sampleInput: '3\n3 2 0\n-1', sampleOutput: 'false', explanation: 'Floyd\'s Tortoise and Hare: Use two pointers moving at different speeds. If they meet, there\'s a cycle. Time O(n), Space O(1).', testCases: [{ input: '3\n3 2 0\n-1', expectedOutput: 'false', isHidden: false }, { input: '3\n1 2 3\n1', expectedOutput: 'true', isHidden: false }, { input: '1\n1\n-1', expectedOutput: 'false', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function hasCycle(head) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def hasCycle(head):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: 'struct ListNode {\n    int val;\n    ListNode *next;\n    ListNode(int x) : val(x), next(nullptr) {}\n};\n\nclass Solution {\npublic:\n    bool hasCycle(ListNode *head) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class ListNode {\n    int val;\n    ListNode next;\n    ListNode(int x) { val = x; }\n}\n\nclass Solution {\n    public boolean hasCycle(ListNode head) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code9', title: 'Longest Common Subsequence', difficulty: 'medium', description: 'Given two strings `text1` and `text2`, return the length of their longest common subsequence. If there is no common subsequence, return 0.\n\nA subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.', inputFormat: 'First line: string text1\nSecond line: string text2', outputFormat: 'Return the length of the longest common subsequence.', constraints: '1 <= text1.length, text2.length <= 1000\ntext1 and text2 consist of only lowercase English characters.', sampleInput: 'abcde\nace', sampleOutput: '3', explanation: 'Use dynamic programming. Create a 2D table dp where dp[i][j] is the LCS length of text1[0..i-1] and text2[0..j-1]. If characters match, dp[i][j] = dp[i-1][j-1] + 1, else max of left and top.', testCases: [{ input: 'abcde\nace', expectedOutput: '3', isHidden: false }, { input: 'abc\nabc', expectedOutput: '3', isHidden: false }, { input: 'abc\ndef', expectedOutput: '0', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function longestCommonSubsequence(text1, text2) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def longestCommonSubsequence(text1, text2):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code10', title: 'Validate Binary Search Tree', difficulty: 'medium', description: 'Given the `root` of a binary tree, determine if it is a valid binary search tree (BST).\n\nA valid BST is defined as follows:\n- The left subtree of a node contains only nodes with keys less than the node\'s key.\n- The right subtree of a node contains only nodes with keys greater than the node\'s key.\n- Both the left and right subtrees must also be binary search trees.', inputFormat: 'Level order input of binary tree. Use -1 for null nodes.', outputFormat: 'Return "true" if valid BST, "false" otherwise.', constraints: '1 <= number of nodes <= 10^4\n-2^31 <= Node.val <= 2^31 - 1', sampleInput: '2 1 3', sampleOutput: 'true', explanation: 'Use recursion with valid range. For each node, check if its value falls within (min, max). Initially the range is (-infinity, infinity). Update range as you go left (max = node.val) or right (min = node.val).', testCases: [{ input: '2 1 3', expectedOutput: 'true', isHidden: false }, { input: '5 1 4 -1 -1 3 6', expectedOutput: 'false', isHidden: false }, { input: '1', expectedOutput: 'true', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function isValidBST(root) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def isValidBST(root):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: 'struct TreeNode {\n    int val;\n    TreeNode *left, *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nclass Solution {\npublic:\n    bool isValidBST(TreeNode* root) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class TreeNode {\n    int val;\n    TreeNode left, right;\n    TreeNode(int x) { val = x; }\n}\n\nclass Solution {\n    public boolean isValidBST(TreeNode root) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code11', title: 'Serialize and Deserialize Binary Tree', difficulty: 'hard', description: 'Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work.\n\nYou need to ensure a binary tree can be serialized to a string and this string can be deserialized to the original tree structure.', inputFormat: 'Level order input of binary tree. Use -1 for null nodes.', outputFormat: 'Return serialized string, then deserialize and output level order.', constraints: '0 <= number of nodes <= 10^4\n-1000 <= Node.val <= 1000', sampleInput: '1 2 3 -1 -1 4 5', sampleOutput: '1,2,3,null,null,4,5', explanation: 'Serialize using preorder traversal with null markers. Deserialize by reading tokens sequentially and reconstructing the tree using the same preorder logic.', testCases: [{ input: '1 2 3 -1 -1 4 5', expectedOutput: '1,2,3,null,null,4,5', isHidden: false }, { input: '', expectedOutput: '', isHidden: false }, { input: '1', expectedOutput: '1', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function serialize(root) {\n  // Encodes a tree to a single string.\n  \n}\n\nfunction deserialize(data) {\n  // Decodes your encoded data to tree.\n  \n}' }, { language: 'python', template: 'def serialize(root):\n    """Encodes a tree to a single string."""\n    pass\n\ndef deserialize(data):\n    """Decodes your encoded data to tree."""\n    pass' }, { language: 'cpp', template: 'struct TreeNode {\n    int val;\n    TreeNode *left, *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nclass Codec {\npublic:\n    string serialize(TreeNode* root) {\n        // Encode tree to string\n        \n    }\n\n    TreeNode* deserialize(string data) {\n        // Decode string to tree\n        \n    }\n};' }, { language: 'java', template: 'class TreeNode {\n    int val;\n    TreeNode left, right;\n    TreeNode(int x) { val = x; }\n}\n\npublic class Codec {\n    public String serialize(TreeNode root) {\n        // Encode tree to string\n        \n    }\n\n    public TreeNode deserialize(String data) {\n        // Decode string to tree\n        \n    }\n}' }] },
  { id: 'code12', title: 'Word Ladder', difficulty: 'hard', description: 'A transformation sequence from word `beginWord` to word `endWord` using a dictionary `wordList` is a sequence beginWord -> s1 -> s2 -> ... -> sk such that:\n\n- Every adjacent pair of words differs by a single letter.\n- Every si is in wordList. Note that beginWord does not need to be in wordList.\n- sk == endWord\n\nGiven two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence.', inputFormat: 'First line: beginWord\nSecond line: endWord\nThird line: space-separated wordList', outputFormat: 'Return the length of the shortest transformation sequence, or 0 if no such sequence.', constraints: '1 <= beginWord.length <= 10\n1 <= wordList.length <= 5000\nbeginWord.length == endWord.length', sampleInput: 'hit\ncog\nhot dot dog lot log cog', sampleOutput: '5', explanation: 'Use BFS. From each word, try changing each character to all 26 letters. If the new word is in the dictionary, add it to the queue. The first time we reach endWord gives the shortest path.', testCases: [{ input: 'hit\ncog\nhot dot dog lot log cog', expectedOutput: '5', isHidden: false }, { input: 'hit\ncog\nhot dog lot', expectedOutput: '0', isHidden: false }, { input: 'a\nc\na b c', expectedOutput: '2', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function ladderLength(beginWord, endWord, wordList) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def ladderLength(beginWord, endWord, wordList):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <string>\n#include <vector>\n#include <queue>\n#include <unordered_set>\nusing namespace std;\n\nclass Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'import java.util.*;\n\nclass Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code13', title: 'Median of Two Sorted Arrays', difficulty: 'hard', description: 'Given two sorted arrays `nums1` and `nums2` of size m and n respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be O(log (m+n)).', inputFormat: 'First line: space-separated integers of nums1\nSecond line: space-separated integers of nums2', outputFormat: 'Return the median as a floating-point number.', constraints: 'nums1.length == m\nnums2.length == n\n0 <= m <= 1000\n0 <= n <= 1000\n1 <= m + n <= 2000\n-10^6 <= nums1[i], nums2[i] <= 10^6', sampleInput: '1 3\n2', sampleOutput: '2.0', explanation: 'Binary search on the smaller array. Partition both arrays such that left half has (m+n+1)/2 elements. Ensure maxLeft1 <= minRight2 and maxLeft2 <= minRight1. O(log(min(m,n))) time.', testCases: [{ input: '1 3\n2', expectedOutput: '2.0', isHidden: false }, { input: '1 2\n3 4', expectedOutput: '2.5', isHidden: false }, { input: '\n1', expectedOutput: '1.0', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function findMedianSortedArrays(nums1, nums2) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def findMedianSortedArrays(nums1, nums2):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\n#include <algorithm>\nusing namespace std;\n\nclass Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code14', title: 'Trapping Rain Water', difficulty: 'hard', description: 'Given `n` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.', inputFormat: 'First line: integer n\nSecond line: n space-separated integers (heights)', outputFormat: 'Return the total units of water trapped.', constraints: 'n == height.length\n1 <= n <= 2 * 10^4\n0 <= height[i] <= 10^5', sampleInput: '12\n0 1 0 2 1 0 1 3 2 1 2 1', sampleOutput: '6', explanation: 'For each bar, water trapped = min(maxLeft, maxRight) - height. Use two arrays to precompute maxLeft and maxRight for each position, or optimize with two pointers.', testCases: [{ input: '12\n0 1 0 2 1 0 1 3 2 1 2 1', expectedOutput: '6', isHidden: false }, { input: '6\n4 2 0 3 2 5', expectedOutput: '9', isHidden: false }, { input: '1\n1', expectedOutput: '0', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function trap(height) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def trap(height):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\n#include <algorithm>\nusing namespace std;\n\nclass Solution {\npublic:\n    int trap(vector<int>& height) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public int trap(int[] height) {\n        // Write your solution here\n        \n    }\n}' }] },
  { id: 'code15', title: 'N-Queens', difficulty: 'hard', description: 'The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.\n\nGiven an integer n, return the number of distinct solutions to the n-queens puzzle.', inputFormat: 'A single integer n.', outputFormat: 'Return the number of distinct solutions.', constraints: '1 <= n <= 9', sampleInput: '4', sampleOutput: '2', explanation: 'Use backtracking. Place queens row by row. For each row, try each column. Check if placing a queen is safe (no conflicts in column, diagonal, anti-diagonal). If safe, recurse to next row.', testCases: [{ input: '4', expectedOutput: '2', isHidden: false }, { input: '1', expectedOutput: '1', isHidden: false }, { input: '8', expectedOutput: '92', isHidden: true }], starterCode: [{ language: 'javascript', template: 'function totalNQueens(n) {\n  // Write your solution here\n  \n}' }, { language: 'python', template: 'def totalNQueens(n):\n    # Write your solution here\n    pass' }, { language: 'cpp', template: '#include <vector>\n#include <set>\nusing namespace std;\n\nclass Solution {\npublic:\n    int totalNQueens(int n) {\n        // Write your solution here\n        \n    }\n};' }, { language: 'java', template: 'class Solution {\n    public int totalNQueens(int n) {\n        // Write your solution here\n        \n    }\n}' }] },
];

const SubjectDetail = () => {
  const { courseId, semester, subject } = useParams();
  const navigate = useNavigate();
  const { apiUrl } = useAuth();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [activeTab, setActiveTab] = useState('practice');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [mcqSelected, setMcqSelected] = useState({});
  const [mcqSubmitted, setMcqSubmitted] = useState({});
  const [aiQuestions, setAiQuestions] = useState({ practice: [], important: [], mcqs: [], interview: [], coding: [], mock: [] });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const course = COURSES.find(c => c.id === courseId);
  const subjectName = decodeURIComponent(subject);
  const isCodingCourse = CODING_COURSES.includes(courseId) && isCodingSubject(subjectName);
  const TABS = isCodingCourse ? [...TABS_BASE, CODING_TAB] : TABS_BASE;

  useEffect(() => {
    setSelectedDifficulty('all');
    setExpandedQuestion(null);
    setMcqSelected({});
    setMcqSubmitted({});
    setAiQuestions({ practice: [], important: [], mcqs: [], interview: [], coding: [], mock: [] });
    setAiError('');
    if (!isCodingCourse) {
      setActiveTab(prev => (prev === 'coding' ? 'practice' : prev));
    }
  }, [courseId, subjectName, isCodingCourse]);

  const basePractice = useMemo(
    () => getSubjectQuestions({ courseId, subjectName, type: 'practice' }).questions,
    [courseId, subjectName]
  );

  const baseMcqs = useMemo(
    () => getSubjectQuestions({ courseId, subjectName, type: 'mcqs' }).questions,
    [courseId, subjectName]
  );

  const baseInterview = useMemo(
    () => getSubjectQuestions({ courseId, subjectName, type: 'interview' }).questions,
    [courseId, subjectName]
  );

  const allSubjectPractice = useMemo(
    () => [...aiQuestions.practice, ...basePractice],
    [aiQuestions.practice, basePractice]
  );

  const practiceQuestions = useMemo(() => {
    if (selectedDifficulty === 'all') return allSubjectPractice;
    return allSubjectPractice.filter(q => q.difficulty === selectedDifficulty);
  }, [allSubjectPractice, selectedDifficulty]);

  const importantQuestions = useMemo(() => {
    const baseImp = getImportantQuestions(basePractice, selectedDifficulty);
    const aiImp = selectedDifficulty === 'all'
      ? aiQuestions.important
      : aiQuestions.important.filter(q => q.difficulty === selectedDifficulty);
    return [...aiImp, ...baseImp];
  }, [aiQuestions.important, basePractice, selectedDifficulty]);

  const mcqs = useMemo(() => {
    const combined = [...aiQuestions.mcqs, ...baseMcqs];
    if (selectedDifficulty === 'all') return combined;
    return combined.filter(q => q.difficulty === selectedDifficulty);
  }, [aiQuestions.mcqs, baseMcqs, selectedDifficulty]);

  const interviewQuestions = useMemo(
    () => [...aiQuestions.interview, ...baseInterview],
    [aiQuestions.interview, baseInterview]
  );

  const codingProblems = useMemo(
    () => [...aiQuestions.coding, ...CODING_QUESTIONS],
    [aiQuestions.coding]
  );

  const handleGenerateWithAI = async (targetTab = activeTab) => {
    const apiType = targetTab === 'mcqs' ? 'aptitude'
      : targetTab === 'interview' ? 'interview'
      : targetTab === 'coding' ? 'coding'
      : targetTab === 'important' ? 'important'
      : targetTab === 'mock' ? 'mock'
      : 'practice';
    const diffParam = selectedDifficulty === 'all'
      ? (targetTab === 'important' ? 'hard' : 'medium')
      : selectedDifficulty;
    const token = getAuthToken();

    // Pass already-shown questions so Gemini always returns fresh, unique items
    const existingList = targetTab === 'mcqs' ? mcqs
      : targetTab === 'interview' ? interviewQuestions
      : targetTab === 'important' ? importantQuestions
      : targetTab === 'coding' ? codingProblems
      : targetTab === 'mock' ? aiQuestions.mock
      : practiceQuestions;
    const excludeQuestions = existingList
      .slice(0, 20)
      .map(item => item.question || item.title)
      .filter(Boolean);

    setAiLoading(true);
    setAiError('');
    try {
      const res = await fetch(`${apiUrl}/ai/questions/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          type: apiType,
          topic: `${subjectName} (${course?.shortName || courseId})`,
          difficulty: diffParam,
          count: targetTab === 'mock' ? 3 : 5,
          excludeQuestions
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.questions)) {
        throw new Error(data.message || 'Could not generate AI questions right now.');
      }

      const stamp = Date.now();
      if (targetTab === 'mcqs') {
        const formatted = data.questions.map((q, idx) => {
          const opts = Array.isArray(q.options) && q.options.length > 0 ? q.options : ['Option A', 'Option B', 'Option C', 'Option D'];
          const answerIdx = Math.max(0, opts.indexOf(q.correctAnswer));
          return shuffleMcqOptions({
            id: `ai-mcq-${stamp}-${idx}`,
            question: q.question,
            options: opts,
            answer: answerIdx,
            explanation: q.explanation || 'AI-generated explanation.',
            difficulty: normalizeDifficulty(q.difficulty || diffParam)
          });
        });
        setAiQuestions(prev => ({ ...prev, mcqs: [...formatted, ...prev.mcqs] }));
      } else if (targetTab === 'interview') {
        const formatted = data.questions.map((q, idx) => ({
          id: `ai-int-${stamp}-${idx}`,
          question: q.question,
          answer: q.suggestedAnswer || q.evaluationCriteria || '',
          difficulty: normalizeDifficulty(q.difficulty || diffParam)
        }));
        setAiQuestions(prev => ({ ...prev, interview: [...formatted, ...prev.interview] }));
      } else if (targetTab === 'important') {
        const formatted = data.questions.map((q, idx) => ({
          id: `ai-imp-${stamp}-${idx}`,
          question: q.question,
          answer: q.answer || q.explanation || '',
          difficulty: normalizeDifficulty(q.difficulty || diffParam)
        }));
        setAiQuestions(prev => ({ ...prev, important: [...formatted, ...prev.important] }));
      } else if (targetTab === 'coding') {
        const formatted = data.questions.map((q, idx) => ({
          id: `ai-code-${stamp}-${idx}`,
          title: q.title || `Coding Problem ${idx + 1}`,
          difficulty: normalizeDifficulty(q.difficulty || diffParam),
          description: q.description || '',
          inputFormat: q.inputFormat || '',
          outputFormat: q.outputFormat || '',
          constraints: q.constraints || '',
          sampleInput: q.sampleInput || '',
          sampleOutput: q.sampleOutput || '',
          explanation: q.explanation || '',
          testCases: Array.isArray(q.testCases) && q.testCases.length > 0
            ? q.testCases
            : [{ input: String(q.sampleInput || ''), expectedOutput: String(q.sampleOutput || ''), isHidden: false }],
          starterCode: Array.isArray(q.starterCode) && q.starterCode.length > 0
            ? q.starterCode
            : [{ language: 'javascript', template: 'function solution() {\n  // Write your solution here\n}' }]
        }));
        setAiQuestions(prev => ({ ...prev, coding: [...formatted, ...prev.coding] }));
      } else if (targetTab === 'mock') {
        const formatted = data.questions.map((t, idx) => ({
          id: `ai-mock-${stamp}-${idx}`,
          title: t.title || `${subjectName} AI Mock Test ${idx + 1}`,
          totalQuestions: t.totalQuestions || 25,
          duration: t.duration || '45 min',
          difficulty: normalizeDifficulty(t.difficulty || diffParam),
          topics: Array.isArray(t.topics) && t.topics.length > 0 ? t.topics : [subjectName]
        }));
        setAiQuestions(prev => ({ ...prev, mock: [...formatted, ...prev.mock] }));
      } else {
        const formatted = data.questions.map((q, idx) => ({
          id: `ai-prac-${stamp}-${idx}`,
          question: q.question,
          answer: q.answer || (q.correctAnswer ? `${q.correctAnswer} — ${q.explanation || ''}` : (q.explanation || '')),
          difficulty: normalizeDifficulty(q.difficulty || diffParam)
        }));
        setAiQuestions(prev => ({ ...prev, practice: [...formatted, ...prev.practice] }));
      }
    } catch (err) {
      setAiError(err.message || 'AI generation failed. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  const MOCK_TESTS = [
    ...aiQuestions.mock,
    { id: 'mock-1', title: `${subjectName} Fundamentals Test`, totalQuestions: 25, duration: '45 min', difficulty: 'easy', topics: [`${subjectName} Basics`, 'Core Concepts', 'Definitions'] },
    { id: 'mock-2', title: `${subjectName} Intermediate Test`, totalQuestions: 30, duration: '60 min', difficulty: 'medium', topics: [`${subjectName} Applications`, 'Problem Solving', 'Analysis'] },
    { id: 'mock-3', title: `${subjectName} Advanced Test`, totalQuestions: 35, duration: '75 min', difficulty: 'hard', topics: [`Advanced ${subjectName}`, 'Edge Cases', 'Placement Level'] },
  ];

  if (!course) {
    return (
      <div className="min-h-screen bg-[#070A13] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-300 mb-2">Subject not found</h2>
          <Link to="/hub" className="text-indigo-400 text-sm hover:underline">Back to Course Library</Link>
        </div>
      </div>
    );
  }

  const renderQuestionCard = (q, index, isMcq = false) => {
    const diff = difficultyColors[q.difficulty] || difficultyColors.easy;
    const isExpanded = expandedQuestion === q.id;

    if (isMcq) {
      const selectedOpt = mcqSelected[q.id];
      const isSubmitted = mcqSubmitted[q.id];
      const isCorrect = isSubmitted && selectedOpt === q.answer;

      return (
        <motion.div
          key={q.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03 }}
          className="glass-card rounded-xl border border-white/5 p-4 hover:border-white/10 transition-all"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <p className="text-sm text-slate-200 font-medium flex-1">{q.question}</p>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${diff.bg} ${diff.text} border ${diff.border} font-medium`}>
                {q.difficulty}
              </span>
              <BookmarkButton
                active={isBookmarked(`${courseId}:${subjectName}:mcq:${q.id}`)}
                onClick={() => toggleBookmark({
                  itemKey: `${courseId}:${subjectName}:mcq:${q.id}`,
                  type: 'mcq',
                  question: q.question,
                  options: q.options || [],
                  correctIndex: typeof q.answer === 'number' ? q.answer : -1,
                  answer: Array.isArray(q.options) && q.options[q.answer] ? q.options[q.answer] : '',
                  explanation: q.explanation || '',
                  difficulty: q.difficulty,
                  source: `${course?.shortName || courseId} • ${subjectName}`
                })}
              />
            </div>
          </div>

          <div className="space-y-2 mb-3">
            {(q.options || []).map((opt, i) => {
              let optionStyle = 'bg-slate-900/30 border-white/5 text-slate-400';
              if (isSubmitted) {
                if (i === q.answer) {
                  optionStyle = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300';
                } else if (i === selectedOpt && !isCorrect) {
                  optionStyle = 'bg-red-500/10 border-red-500/20 text-red-300';
                }
              } else if (selectedOpt === i) {
                optionStyle = 'bg-indigo-600/10 border-indigo-500 text-indigo-200';
              }
              return (
                <button
                  key={i}
                  onClick={() => !isSubmitted && setMcqSelected(prev => ({ ...prev, [q.id]: i }))}
                  disabled={isSubmitted}
                  className={`w-full flex items-center gap-2 text-xs px-3 py-2 rounded-lg border transition-all ${optionStyle} ${!isSubmitted ? 'cursor-pointer hover:bg-slate-800/40' : 'cursor-default'}`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-medium shrink-0 ${
                    isSubmitted && i === q.answer
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : isSubmitted && i === selectedOpt && !isCorrect
                        ? 'bg-red-500/20 text-red-400'
                        : selectedOpt === i && !isSubmitted
                          ? 'bg-indigo-500 text-white'
                          : 'bg-slate-800 text-slate-500'
                  }`}>
                    {isSubmitted && i === q.answer ? <CheckCircle className="h-3 w-3" /> : String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {!isSubmitted ? (
            <button
              onClick={() => {
                if (selectedOpt !== undefined) {
                  setMcqSubmitted(prev => ({ ...prev, [q.id]: true }));
                }
              }}
              disabled={selectedOpt === undefined}
              className={`text-xs font-semibold px-4 py-2 rounded-lg transition-all ${
                selectedOpt !== undefined
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <div className="space-y-2">
              <div className={`flex items-center gap-2 text-xs font-semibold ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                {isCorrect ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                {isCorrect ? 'Correct!' : `Incorrect — Correct Answer: ${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}`}
              </div>
              <button
                onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                {isExpanded ? 'Hide Explanation' : 'Show Explanation'}
              </button>
            </div>
          )}

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-3 p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <span className="text-indigo-400 font-semibold">Explanation: </span>
                    {q.explanation}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      );
    }

    return (
      <motion.div
        key={q.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.03 }}
        className="glass-card rounded-xl border border-white/5 p-4 hover:border-white/10 transition-all"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <p className="text-sm text-slate-200 font-medium flex-1">{q.question}</p>
          <div className="flex items-center gap-2 shrink-0">
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${diff.bg} ${diff.text} border ${diff.border} font-medium`}>
              {q.difficulty}
            </span>
            <BookmarkButton
              active={isBookmarked(`${courseId}:${subjectName}:practice:${q.id}`)}
              onClick={() => toggleBookmark({
                itemKey: `${courseId}:${subjectName}:practice:${q.id}`,
                type: 'practice',
                question: q.question,
                answer: q.answer || '',
                difficulty: q.difficulty,
                source: `${course?.shortName || courseId} • ${subjectName}`
              })}
            />
          </div>
        </div>
        <button
          onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
          className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          {isExpanded ? 'Hide Answer' : 'Show Answer'}
        </button>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <span className="text-indigo-400 font-semibold">Answer: </span>
                  {q.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'practice':
        return (
          <div>
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-xs text-slate-500">Difficulty:</span>
              {['all', 'easy', 'medium', 'hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDifficulty(d)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                    selectedDifficulty === d
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-slate-900/40 text-slate-400 border border-white/5 hover:border-white/10'
                  }`}
                >
                  {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mb-4">{practiceQuestions.length} questions found</p>
            <div className="space-y-3">
              {practiceQuestions.map((q, i) => renderQuestionCard(q, i))}
            </div>
            {practiceQuestions.length === 0 && (
              <div className="text-center py-12">
                <Target className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-400">No practice questions available for this filter</p>
              </div>
            )}
          </div>
        );

      case 'important':
        return (
          <div>
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-xs text-slate-500">Difficulty:</span>
              {['all', 'easy', 'medium', 'hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDifficulty(d)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                    selectedDifficulty === d
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-slate-900/40 text-slate-400 border border-white/5 hover:border-white/10'
                  }`}
                >
                  {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mb-4">{importantQuestions.length} important questions</p>
            <div className="space-y-3">
              {importantQuestions.map((q, i) => renderQuestionCard(q, i))}
            </div>
            {importantQuestions.length === 0 && (
              <div className="text-center py-12">
                <Award className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-400">No important questions available for this filter</p>
              </div>
            )}
          </div>
        );

      case 'interview':
        return (
          <div className="space-y-3">
            {interviewQuestions.length > 0 ? interviewQuestions.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass-card rounded-xl border border-white/5 p-5 hover:border-white/10 transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center shrink-0">
                    <MessageSquare className="h-4 w-4 text-pink-400" />
                  </div>
                  <p className="text-sm text-slate-200 font-medium">{item.question}</p>
                </div>
                <div className="ml-11 p-3 rounded-lg bg-slate-900/40 border border-white/5">
                  <p className="text-xs text-slate-400 leading-relaxed">{item.answer}</p>
                </div>
                <div className="ml-11 mt-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    item.difficulty === 'easy' ? 'bg-emerald-500/10 text-emerald-400' :
                    item.difficulty === 'medium' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-red-500/10 text-red-400'
                  }`}>
                    {item.difficulty}
                  </span>
                </div>
              </motion.div>
            )) : (
              <div className="text-center py-12">
                <MessageSquare className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-400">Interview questions for this course will be available soon</p>
              </div>
            )}
          </div>
        );

      case 'mcqs':
        return (
          <div>
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-xs text-slate-500">Difficulty:</span>
              {['all', 'easy', 'medium', 'hard'].map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDifficulty(d)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                    selectedDifficulty === d
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      : 'bg-slate-900/40 text-slate-400 border border-white/5 hover:border-white/10'
                  }`}
                >
                  {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mb-4">{mcqs.length} MCQs found</p>
            <div className="space-y-3">
              {mcqs.map((q, i) => renderQuestionCard(q, i, true))}
            </div>
            {mcqs.length === 0 && (
              <div className="text-center py-12">
                <CheckCircle className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-400">No MCQs available for this filter</p>
              </div>
            )}
          </div>
        );

      case 'mock':
        return (
          <div className="space-y-3">
            {MOCK_TESTS.map((test, i) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl border border-white/5 p-5 hover:border-white/10 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white text-sm mb-1">{test.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 mb-3">
                      <span>{test.totalQuestions} Questions</span>
                      <span>{test.duration}</span>
                      <span className={`px-2 py-0.5 rounded-full ${
                        test.difficulty === 'easy' ? 'bg-emerald-500/10 text-emerald-400' :
                        test.difficulty === 'medium' ? 'bg-amber-500/10 text-amber-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {test.difficulty}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {test.topics.map((topic, j) => (
                        <span key={j} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/50 text-slate-400">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('/aptitude/quiz/quantitative')}
                    className="px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium hover:bg-indigo-500/20 transition-all"
                  >
                    Start Test
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        );

      case 'coding':
        return (
          <div className="space-y-3">
            {codingProblems.map((q, i) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="glass-card rounded-xl border border-white/5 p-5 hover:border-white/10 transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-semibold text-white text-sm">{q.title}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${difficultyColors[q.difficulty].bg} ${difficultyColors[q.difficulty].text} border ${difficultyColors[q.difficulty].border} font-medium shrink-0`}>
                    {q.difficulty}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3">{q.description.substring(0, 120)}...</p>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/50 text-slate-400">
                    Multiple Languages
                  </span>
                  <button
                    onClick={() => navigate('/coding/subject', { state: { question: q } })}
                    className="ml-auto px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium hover:bg-indigo-500/20 transition-all flex items-center gap-1.5"
                  >
                    <Code className="h-3.5 w-3.5" /> Solve Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#070A13] text-slate-100">
      {/* Header */}
      <div className="relative overflow-hidden border-b border-white/5">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <BackButton fallbackTo={`/hub/course/${courseId}`} label="Back" />
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Link to="/hub" className="hover:text-slate-300 transition-colors">Course Library</Link>
              <ChevronRight className="h-3 w-3" />
              <Link to={`/hub/course/${courseId}`} className="hover:text-slate-300 transition-colors">{course.shortName}</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-slate-300">{subjectName}</span>
            </div>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold mb-1">{subjectName}</h1>
          <p className="text-xs text-slate-500">
            {course.shortName} — {practiceQuestions.length + mcqs.length + interviewQuestions.length} Questions Available
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Tabs */}
          <div className="lg:w-56 shrink-0">
            <div className="lg:sticky lg:top-6 space-y-1">
              {TABS.map(tab => {
                const Icon = tab.icon;
                const count = tab.id === 'practice' ? practiceQuestions.length
                  : tab.id === 'important' ? importantQuestions.length
                  : tab.id === 'interview' ? interviewQuestions.length
                  : tab.id === 'mcqs' ? mcqs.length
                  : tab.id === 'mock' ? MOCK_TESTS.length
                  : tab.id === 'coding' ? codingProblems.length
                  : 0;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-indigo-600/15 text-white border border-indigo-500/20'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1 text-left">{tab.label}</span>
                    <span className="text-[10px] text-slate-500">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="mb-4 flex items-center justify-between gap-3 flex-wrap">
              <h2 className="text-sm font-semibold text-slate-300">
                {TABS.find(t => t.id === activeTab)?.label}
              </h2>
              {['practice', 'important', 'interview', 'mcqs', 'mock', 'coding'].includes(activeTab) && (
                <button
                  onClick={() => handleGenerateWithAI(activeTab)}
                  disabled={aiLoading}
                  className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium hover:bg-indigo-500/20 transition-all flex items-center gap-1.5 disabled:opacity-50"
                >
                  {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                  {aiLoading ? 'Generating...' : 'Generate Fresh with AI'}
                </button>
              )}
            </div>
            {aiError && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                {aiError}
              </div>
            )}
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectDetail;
