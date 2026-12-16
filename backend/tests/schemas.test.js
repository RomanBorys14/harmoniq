const { registerSchema, loginSchema, createArticleSchema } = require('../src/schemas');

const errorFields = (schema, value) => [
  ...new Set((schema.validate(value, { abortEarly: false }).error?.details ?? []).map((d) => d.path[0])),
];

const user = { name: 'Naomi', email: 'naomi@example.com', password: 'secret123' };
const article = { title: 'Tips for wellbeing', text: 'a'.repeat(100), date: '2026-10-26', img: { buffer: Buffer.alloc(1) } };

describe('registerSchema', () => {
  test('accepts a valid user', () => {
    expect(errorFields(registerSchema, user)).toEqual([]);
  });

  test.each([
    ['name', 'N'],
    ['name', 'N'.repeat(33)],
    ['email', 'not-an-email'],
    ['email', `${'a'.repeat(55)}@example.com`],
    ['password', 'short12'],
    ['password', 'p'.repeat(65)],
  ])('rejects invalid %s %#', (field, value) => {
    expect(errorFields(registerSchema, { ...user, [field]: value })).toEqual([field]);
  });

  test('requires every field', () => {
    expect(errorFields(registerSchema, {}).sort()).toEqual(['email', 'name', 'password']);
  });
});

describe('loginSchema', () => {
  test('accepts email and password', () => {
    expect(errorFields(loginSchema, { email: user.email, password: user.password })).toEqual([]);
  });

  test('requires email and password', () => {
    expect(errorFields(loginSchema, {}).sort()).toEqual(['email', 'password']);
  });
});

describe('createArticleSchema', () => {
  test('accepts a valid article', () => {
    expect(errorFields(createArticleSchema, article)).toEqual([]);
  });

  test.each([
    ['title', 'ab'],
    ['title', 't'.repeat(49)],
    ['text', 'a'.repeat(99)],
    ['text', 'a'.repeat(4001)],
    ['text', `<p>${'a'.repeat(4001)}</p>`],
    ['text', `${' <br>'.repeat(4000)}${'a'.repeat(100)}`], // visible 100, raw over 20 000
    ['date', '26.10.2026'],
    ['date', '2026-02-30'],
    ['date', '+010000-01'],
    ['date', '2026-13-45'],
  ])('rejects invalid %s %#', (field, value) => {
    expect(errorFields(createArticleSchema, { ...article, [field]: value })).toEqual([field]);
  });

  test('counts an HTML entity as one visible character', () => {
    expect(errorFields(createArticleSchema, { ...article, text: '&amp;'.repeat(100) })).toEqual([]);
  });

  test('requires title, text, date and img', () => {
    expect(errorFields(createArticleSchema, {}).sort()).toEqual(['date', 'img', 'text', 'title']);
  });
});
