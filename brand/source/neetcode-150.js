// What the banner says and shows. Code, test results and counts are read from the repository when the banner is built.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '../..');
const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

const solved = (topic) => {
  const files = fs.readdirSync(path.join(root, topic)).filter((f) => f.endsWith('.py') && f !== '__init__.py');
  return words[files.length] || String(files.length);
};

// The same interpreter as the local test check, so a result shown here is one the check would give.
const unittest = (args) => {
  const uv = ['run', '--managed-python', '--no-project', '--python', '3.9', 'python', '-m', 'unittest', ...args];
  const run = spawnSync('uv', uv, { cwd: root, encoding: 'utf8', env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } });
  const ran = /^Ran (\d+) tests?/m.exec(run.stderr || '');
  if (run.status !== 0 || !ran || ran[1] === '0') {
    throw new Error(`unittest ${args.join(' ')} did not pass, so no banner is drawn\n${run.stderr || run.error}`);
  }
  return Number(ran[1]);
};

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// The window shows the solution itself: no comments, imports of the test framework or test class.
const solution = (file) =>
  fs
    .readFileSync(path.join(root, file), 'utf8')
    .split('\nclass Test(')[0]
    .split('\n')
    .filter((line) => !/^\s*#/.test(line) && line !== 'import unittest')
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const highlight = (code) =>
  escape(code).replace(
    /("[^"]*"|'[^']*')|\b(from|import|def|class|return|for|in|if|elif|else|while|not|and|or|continue|None|True|False|self)\b|\b(\d+)\b/g,
    (match, string, keyword) => `<span class="${string ? 's' : keyword ? 'k' : 'n'}">${match}</span>`,
  );

const item = (label, name, caption) => {
  const file = `${label}/${name}`;
  return { label, file, caption: caption.replace('#', solved(label)) };
};

const items = [
  item('Arrays & Hashing', 'two_sum.py', '# solved, starting with Two Sum'),
  item('Two Pointers', 'valid_palindrome.py', '# solved, from Valid Palindrome to Rain Water'),
  item('Sliding Window', 'best_time_to_buy_and_sell_stock.py', '# solved, from Best Time to Buy to Window Maximum'),
  item('Stack', 'valid_parentheses.py', '# solved, from Valid Parentheses to Histogram'),
  item('Binary Search', 'binary_search.py', '# solved, including Koko Eating Bananas'),
  item('Linked Lists', 'reverse_linked_list.py', '# solved, from Reverse to Reorder List'),
];

module.exports = () => {
  // The banner and README speak for every solution, so every test has to pass.
  console.log(`all solutions: ${unittest(['discover', '-s', '.', '-p', '*.py'])} tests passed`);
  return {
    name: 'NeetCode 150',
    size: 54,
    sub: 'Solutions in Python, each with its own test',
    items: items.map(({ label, file, caption }) => {
      const passed = unittest([file]);
      console.log(`${file}: ${passed} passed`);
      const result = `${passed} ${passed === 1 ? 'test' : 'tests'} passed`;
      return {
        label,
        caption,
        bar: `<b>›</b> ${escape(file)}<span class="r">${result}</span>`,
        code: highlight(solution(file)),
      };
    }),
  };
};
