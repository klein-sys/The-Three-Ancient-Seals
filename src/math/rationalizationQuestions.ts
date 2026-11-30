export type RadicalExpression = string | readonly [numerator: string, denominator: string];

export interface RationalizationQuestion {
  name: string;
  expression: RadicalExpression;
  choices: readonly [RadicalExpression, RadicalExpression, RadicalExpression, RadicalExpression];
  answer: 0 | 1 | 2 | 3;
  hint: string;
  explanation: string;
  simplified?: true;
}

// Square roots are written with explicit parentheses for the equation renderer.
export const RATIONALIZATION_QUESTIONS: Readonly<Record<number, RationalizationQuestion>> = {
  1: {
    name: 'f(x)', expression: ['5', '√(x + 2)'],
    choices: [['5(x + 2)', '√(x + 2)'], ['5√(x + 2)', 'x + 2'], ['√(x + 2)', '5(x + 2)'], ['5', 'x + 2']],
    answer: 1,
    hint: 'Multiply both parts of the fraction by √(x + 2).',
    explanation: 'Squaring √(x + 2) gives the denominator x + 2. The original domain is x > −2.',
  },
  2: {
    name: 'g(x)', expression: ['4', '√(x − 1)'],
    choices: [['4√(x − 1)', 'x − 1'], ['4', 'x − 1'], ['√(x − 1)', '4(x − 1)'], ['4(x − 1)', '√(x − 1)']],
    answer: 0,
    hint: 'Use √(x − 1) as the multiplier above and below the fraction bar.',
    explanation: 'The numerator gains √(x − 1) and the denominator becomes x − 1. The original domain is x > 1.',
  },
  3: {
    name: 'h(x)', expression: ['7', '√(x)'],
    choices: [['7', 'x'], ['√(x)', '7x'], ['7√(x)', 'x'], '7√(x)'],
    answer: 2,
    hint: 'Multiply both numerator and denominator by √x.',
    explanation: 'The numerator becomes 7√x and the denominator becomes x. The original domain is x > 0.',
  },
  4: {
    name: 'p(x)', expression: ['9', '√(x + 5)'],
    choices: [['9', 'x + 5'], ['9(x + 5)', '√(x + 5)'], ['√(x + 5)', '9(x + 5)'], ['9√(x + 5)', 'x + 5']],
    answer: 3,
    hint: 'Multiply both parts of the fraction by √(x + 5).',
    explanation: 'The two √(x + 5) factors in the denominator give x + 5. The original domain is x > −5.',
  },
  5: {
    name: 'f(x)', expression: ['2', '√(3x)'],
    choices: [['2√(3x)', '3x'], ['2', '3x'], ['√(3x)', '6x'], ['6x', '√(3x)']],
    answer: 0,
    hint: 'The factor of 3 is part of the radicand. Multiply by the entire √(3x).',
    explanation: '√(3x) times itself is 3x, and the numerator becomes 2√(3x). The original domain is x > 0.',
  },
  6: {
    name: 'f(x)', expression: ['x + 3', '√(x + 3)'],
    choices: [['√(x + 3)', 'x + 3'], '√(x + 3)', '(x + 3)√(x + 3)', '1'],
    answer: 1, simplified: true,
    hint: 'Write x + 3 as two factors of √(x + 3).',
    explanation: 'Cancel one factor of √(x + 3). The original denominator requires x > −3.',
  },
  7: {
    name: 'g(x)', expression: ['10', '5√(x − 4)'],
    choices: [['10√(x − 4)', 'x − 4'], ['√(x − 4)', '2(x − 4)'], ['2√(x − 4)', 'x − 4'], '2√(x − 4)'],
    answer: 2,
    hint: 'Simplify 10 ÷ 5 first, then multiply by √(x − 4) over itself.',
    explanation: 'The numerator becomes 2√(x − 4) and the denominator becomes x − 4. The original domain is x > 4.',
  },
  8: {
    name: 'h(x)', expression: ['√(3)', '√(x − 2)'],
    choices: [['√(3x − 6)', 'x − 2'], ['3√(x − 2)', 'x − 2'], ['√(x + 1)', 'x − 2'], ['3', 'x − 2']],
    answer: 0,
    hint: 'Multiply both parts by √(x − 2), then combine the radicals in the numerator.',
    explanation: '√3 × √(x − 2) becomes √(3x − 6). The original domain is x > 2.',
  },
  9: {
    name: 'p(x)', expression: ['−4', '√(x + 1)'],
    choices: [['4√(x + 1)', 'x + 1'], ['−4', 'x + 1'], ['√(−4x − 4)', 'x + 1'], ['−4√(x + 1)', 'x + 1']],
    answer: 3,
    hint: 'Multiply by √(x + 1) over itself and keep the negative sign outside the radical.',
    explanation: 'The numerator stays negative, and the denominator becomes x + 1. The original domain is x > −1.',
  },
  10: {
    name: 'g(x)', expression: ['x − 7', '√(x − 7)'],
    choices: ['√(x − 7)', ['√(x − 7)', 'x − 7'], '(x − 7)√(x − 7)', '1'],
    answer: 0, simplified: true,
    hint: 'Factor x − 7 as √(x − 7) times itself.',
    explanation: 'Cancel one factor of √(x − 7). The original denominator requires x > 7.',
  },
  11: {
    name: 'q(x)', expression: ['4x', '√(x)'],
    choices: [['4√(x)', 'x'], '4x√(x)', '4√(x)', ['4', 'x']],
    answer: 2, simplified: true,
    hint: 'Replace x in the numerator with √x × √x.',
    explanation: 'Cancel one √x and keep the coefficient 4. The original denominator requires x > 0.',
  },
};
