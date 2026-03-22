/**
 * Seed script — populates MongoDB with sample questions for the practice engine
 * Run: node services/seed.js
 */
const mongoose = require('mongoose');
require('dotenv').config();
const Question = require('../models/Question');

const sampleQuestions = [
  // ─── Quantum Physics (difficulty 1-5) ───
  {
    topic: 'Quantum Mechanics',
    subtopic: 'Wave Functions',
    difficulty: 2,
    questionText: 'In the context of the Schrödinger equation, what physical property does |ψ|² represent at a given point in space?',
    options: [
      { letter: 'A', text: 'The instantaneous momentum of the particle.' },
      { letter: 'B', text: 'The probability density of finding the particle at that location.' },
      { letter: 'C', text: 'The total energy eigenvalue of the stationary state.' },
      { letter: 'D', text: 'The curvature of spacetime induced by the mass of the observer.' },
    ],
    correctAnswer: 'B',
    explanation: '|ψ(x,t)|² gives the probability density — integrating over a region gives the probability of finding the particle there.',
    tags: ['quantum', 'wave-function', 'probability'],
  },
  {
    topic: 'Quantum Mechanics',
    subtopic: 'Uncertainty Principle',
    difficulty: 3,
    questionText: 'What does Heisenberg\'s uncertainty principle fundamentally limit?',
    options: [
      { letter: 'A', text: 'The speed of light in a vacuum.' },
      { letter: 'B', text: 'The simultaneous precision of conjugate variable measurements.' },
      { letter: 'C', text: 'The number of particles in a system.' },
      { letter: 'D', text: 'The temperature of an isolated system.' },
    ],
    correctAnswer: 'B',
    explanation: 'The uncertainty principle states that certain pairs of physical properties (conjugate variables, like position and momentum) cannot both be known to arbitrary precision.',
    tags: ['quantum', 'heisenberg', 'uncertainty'],
  },
  // ─── Neural Networks ───
  {
    topic: 'Neural Networks',
    subtopic: 'Backpropagation',
    difficulty: 2,
    questionText: 'What is the primary purpose of backpropagation in neural networks?',
    options: [
      { letter: 'A', text: 'To propagate input data forward through the network.' },
      { letter: 'B', text: 'To compute gradients for updating weights.' },
      { letter: 'C', text: 'To initialize the network weights randomly.' },
      { letter: 'D', text: 'To select the appropriate activation function.' },
    ],
    correctAnswer: 'B',
    explanation: 'Backpropagation computes the gradient of the loss function with respect to each weight, enabling gradient descent optimization.',
    tags: ['neural-networks', 'backpropagation', 'gradient'],
  },
  {
    topic: 'Neural Networks',
    subtopic: 'Activation Functions',
    difficulty: 1,
    questionText: 'Which activation function outputs values between 0 and 1?',
    options: [
      { letter: 'A', text: 'ReLU' },
      { letter: 'B', text: 'Sigmoid' },
      { letter: 'C', text: 'Tanh' },
      { letter: 'D', text: 'Leaky ReLU' },
    ],
    correctAnswer: 'B',
    explanation: 'The sigmoid function σ(x) = 1/(1+e^(-x)) maps any real number to the range (0, 1).',
    tags: ['neural-networks', 'activation-functions', 'sigmoid'],
  },
  {
    topic: 'Neural Networks',
    subtopic: 'RNN',
    difficulty: 3,
    questionText: 'What is the vanishing gradient problem in RNNs?',
    options: [
      { letter: 'A', text: 'Gradients become too large during training.' },
      { letter: 'B', text: 'Gradients approach zero as they propagate through many time steps.' },
      { letter: 'C', text: 'The network fails to converge due to random initialization.' },
      { letter: 'D', text: 'The learning rate is set too high.' },
    ],
    correctAnswer: 'B',
    explanation: 'In deep RNNs, gradients are repeatedly multiplied by small weights during backpropagation through time, causing them to shrink exponentially.',
    tags: ['rnn', 'vanishing-gradient', 'deep-learning'],
  },
  {
    topic: 'Neural Networks',
    subtopic: 'Transformers',
    difficulty: 4,
    questionText: 'What is the key innovation of the Transformer architecture over RNNs?',
    options: [
      { letter: 'A', text: 'Using convolutional layers instead of recurrent ones.' },
      { letter: 'B', text: 'Self-attention mechanism for parallel sequence processing.' },
      { letter: 'C', text: 'Removing all non-linear activation functions.' },
      { letter: 'D', text: 'Using fixed-length input sequences only.' },
    ],
    correctAnswer: 'B',
    explanation: 'Transformers use self-attention to process all positions in parallel, avoiding the sequential bottleneck of RNNs.',
    tags: ['transformers', 'attention', 'architecture'],
  },
  // ─── Algorithms ───
  {
    topic: 'Algorithms',
    subtopic: 'Complexity',
    difficulty: 2,
    questionText: 'What is the time complexity of binary search?',
    options: [
      { letter: 'A', text: 'O(n)' },
      { letter: 'B', text: 'O(log n)' },
      { letter: 'C', text: 'O(n²)' },
      { letter: 'D', text: 'O(1)' },
    ],
    correctAnswer: 'B',
    explanation: 'Binary search halves the search space with each comparison, resulting in O(log n) time complexity.',
    tags: ['algorithms', 'binary-search', 'complexity'],
  },
  {
    topic: 'Algorithms',
    subtopic: 'Graph Algorithms',
    difficulty: 3,
    questionText: 'Which algorithm finds the shortest path from a single source to all vertices in a weighted graph?',
    options: [
      { letter: 'A', text: 'Depth-First Search' },
      { letter: 'B', text: 'Dijkstra\'s Algorithm' },
      { letter: 'C', text: 'Bubble Sort' },
      { letter: 'D', text: 'KMP Algorithm' },
    ],
    correctAnswer: 'B',
    explanation: 'Dijkstra\'s algorithm uses a priority queue to greedily select the nearest unvisited vertex, finding shortest paths from a source.',
    tags: ['algorithms', 'dijkstra', 'graph'],
  },
  {
    topic: 'Algorithms',
    subtopic: 'Dynamic Programming',
    difficulty: 4,
    questionText: 'What are the two key properties a problem must have for dynamic programming to be applicable?',
    options: [
      { letter: 'A', text: 'Linearity and convexity.' },
      { letter: 'B', text: 'Optimal substructure and overlapping subproblems.' },
      { letter: 'C', text: 'Monotonicity and boundedness.' },
      { letter: 'D', text: 'Commutativity and associativity.' },
    ],
    correctAnswer: 'B',
    explanation: 'Dynamic programming requires optimal substructure (optimal solution contains optimal sub-solutions) and overlapping subproblems (same subproblems are solved repeatedly).',
    tags: ['algorithms', 'dynamic-programming'],
  },
  // ─── Organic Chemistry ───
  {
    topic: 'Organic Chemistry',
    subtopic: 'Reactions',
    difficulty: 3,
    questionText: 'In an SN2 reaction, what happens to the stereochemistry of the carbon center?',
    options: [
      { letter: 'A', text: 'It is retained — the configuration stays the same.' },
      { letter: 'B', text: 'It is inverted — the Walden inversion occurs.' },
      { letter: 'C', text: 'It is randomized — a racemic mixture forms.' },
      { letter: 'D', text: 'No change occurs because carbon is not a stereocenter.' },
    ],
    correctAnswer: 'B',
    explanation: 'SN2 is a concerted, backside attack mechanism that results in inversion of configuration at the carbon center (Walden inversion).',
    tags: ['organic-chemistry', 'sn2', 'stereochemistry'],
  },
  {
    topic: 'Organic Chemistry',
    subtopic: 'Reactions',
    difficulty: 2,
    questionText: 'What type of reaction is the addition of HBr to an alkene?',
    options: [
      { letter: 'A', text: 'Elimination' },
      { letter: 'B', text: 'Substitution' },
      { letter: 'C', text: 'Electrophilic Addition' },
      { letter: 'D', text: 'Free Radical' },
    ],
    correctAnswer: 'C',
    explanation: 'Addition of HBr to an alkene is an electrophilic addition reaction. The π bond acts as a nucleophile attacking the electrophilic H.',
    tags: ['organic-chemistry', 'electrophilic-addition'],
  },
  // ─── Linear Algebra ───
  {
    topic: 'Linear Algebra',
    subtopic: 'Eigenvalues',
    difficulty: 3,
    questionText: 'What does the determinant of a matrix being zero imply?',
    options: [
      { letter: 'A', text: 'The matrix is orthogonal.' },
      { letter: 'B', text: 'The matrix is singular (non-invertible).' },
      { letter: 'C', text: 'The matrix has all positive eigenvalues.' },
      { letter: 'D', text: 'The matrix is symmetric.' },
    ],
    correctAnswer: 'B',
    explanation: 'A zero determinant means the matrix is singular — it has no inverse, and its rows/columns are linearly dependent.',
    tags: ['linear-algebra', 'determinant', 'singular'],
  },
  {
    topic: 'Linear Algebra',
    subtopic: 'Eigenvalues',
    difficulty: 5,
    questionText: 'For a positive definite matrix A, which statement is always true?',
    options: [
      { letter: 'A', text: 'All eigenvalues are negative.' },
      { letter: 'B', text: 'All eigenvalues are positive.' },
      { letter: 'C', text: 'The trace is zero.' },
      { letter: 'D', text: 'A is always diagonal.' },
    ],
    correctAnswer: 'B',
    explanation: 'A positive definite matrix has all positive eigenvalues by definition. This is equivalent to xᵀAx > 0 for all non-zero x.',
    tags: ['linear-algebra', 'eigenvalues', 'positive-definite'],
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/neurolearn');
    console.log('📦 Connected to MongoDB for seeding');

    // Clear existing questions
    await Question.deleteMany({});
    console.log('🗑️  Cleared existing questions');

    // Insert sample questions
    const inserted = await Question.insertMany(sampleQuestions);
    console.log(`✅ Seeded ${inserted.length} questions`);

    await mongoose.disconnect();
    console.log('📦 Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
}

seed();
