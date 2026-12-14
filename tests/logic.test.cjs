// Run: node --test tests/logic.test.cjs (no dependencies).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../assets/js/custom.js'), 'utf8');
// Execute the real pure functions without needing browser DOM objects.
const context = vm.createContext({});
for (const name of ['calculateProgress', 'fieldError', 'formatLithuanianPhone']) {
  const declaration = source.match(new RegExp('function ' + name + '\\([^]*?\\n\\}'));
  assert.ok(declaration, name + ' exists');
  vm.runInContext(declaration[0], context);
}

test('XP boundaries, exact within-level progress and decreasing XP', () => {
  const cases = [
    [0, 1, 0],
    [49, 1, 98],
    [50, 2, 0],
    [100, 2, 50],
    [149, 2, 99],
    [150, 3, 0],
    [225, 3, 50],
    [299, 3, (149 / 150) * 100],
    [300, 4, 100],
    [400, 4, 100],
    [150, 3, 0],
    [50, 2, 0],
    [0, 1, 0],
  ];
  for (const [xp, level, percent] of cases) {
    const result = context.calculateProgress([{ status: 'done', xp }]);
    assert.equal(result.xp, xp);
    assert.equal(result.level, level);
    assert.ok(Math.abs(result.progress - percent) < 0.00001);
  }
});

test('Only completed skills count, including after reverting completion', () => {
  const skills = [
    { status: 'planned', xp: 80 },
    { status: 'learning', xp: 70 },
    { status: 'done', xp: 40 },
  ];
  let result = context.calculateProgress(skills);
  assert.equal(result.xp, 40);
  assert.equal(result.done, 1);
  assert.equal(result.count, 3);
  assert.equal(result.percent, 33);
  skills[2].status = 'learning';
  result = context.calculateProgress(skills);
  assert.equal(result.xp, 0);
  assert.equal(result.done, 0);
  assert.equal(result.percent, 0);
});

test('Phone accepts national/international input, strips letters and limits digits', () => {
  for (const input of ['61234567', '+370 612 34567', '37061234567', '061234567', 'abc61234567']) {
    assert.equal(context.formatLithuanianPhone(input), '+370 612 34567');
  }
  assert.equal(context.formatLithuanianPhone('612345678999'), '+370 612 34567');
  assert.equal(context.formatLithuanianPhone('letters'), '');
  assert.equal(context.formatLithuanianPhone('+370 '), '');
  assert.equal(context.formatLithuanianPhone('6'), '+370 6');
});

function field(name, value, type = 'text') {
  return { name, value, type, validity: { typeMismatch: false } };
}
test('Names support Lithuanian letters but reject digits and punctuation', () => {
  assert.equal(context.fieldError(field('firstName', 'Ąžuolas')), '');
  assert.equal(context.fieldError(field('lastName', 'Šablovski')), '');
  for (const value of ['123', 'Jonas2', '<script>', 'Jonas-Jonas', ' ']) {
    assert.notEqual(context.fieldError(field('firstName', value)), '');
  }
});
test('All fields required, email format, Lithuanian mobile format and rating limits', () => {
  for (const name of [
    'firstName',
    'lastName',
    'email',
    'phone',
    'address',
    'clarity',
    'design',
    'usability',
  ]) {
    assert.notEqual(context.fieldError(field(name, '')), '');
  }
  assert.equal(context.fieldError(field('email', 'test@example.com', 'email')), '');
  for (const email of ['test', 'test@', 'a b@example.com', 'a@b']) {
    assert.notEqual(context.fieldError(field('email', email, 'email')), '');
  }
  assert.equal(context.fieldError(field('phone', '+370 612 34567', 'tel')), '');
  assert.notEqual(context.fieldError(field('phone', '+370 512 34567', 'tel')), '');
  for (const rating of ['0', '11', '1.5', 'NaN']) {
    assert.notEqual(context.fieldError(field('clarity', rating, 'number')), '');
  }
  for (const rating of ['1', '10'])
    assert.equal(context.fieldError(field('clarity', rating, 'number')), '');
});
