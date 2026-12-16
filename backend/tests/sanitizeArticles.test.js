const { Types } = require('mongoose');
const { Article } = require('../src/models');
const sanitizeArticles = require('../src/sanitizeArticles');
const useTestDB = require('./helpers/db');

useTestDB();

const body = 'a'.repeat(100);
const create = (text) =>
  Article.create({ title: 'Old', text, img: 'https://x/a.png', date: '2026-10-01', owner: new Types.ObjectId() });

describe('sanitizeArticles', () => {
  test('sanitizes old unsafe HTML and leaves clean articles alone', async () => {
    const unsafe = await create(`<p onclick="x()">${body}</p><img src=x onerror=alert(1)><script>alert(1)</script>`);
    const plain = await create(`${body}\nsecond line`);

    expect(await sanitizeArticles()).toEqual({ checked: 2, cleaned: 1 });
    expect((await Article.findById(unsafe._id)).text).toBe(`<p>${body}</p>`);
    expect((await Article.findById(plain._id)).text).toBe(`${body}\nsecond line`);
  });

  test('a second run changes nothing', async () => {
    await create(`<div>${body}</div>`);
    await sanitizeArticles();

    expect(await sanitizeArticles()).toEqual({ checked: 1, cleaned: 0 });
  });
});
