const bcrypt = require('bcryptjs');
const { User, Article } = require('../src/models');
const useTestDB = require('./helpers/db');

useTestDB();

const data = { name: 'Naomi', email: 'naomi@example.com', password: 'secret123' };

describe('User', () => {
  test('stores the password as a bcrypt hash', async () => {
    const user = await User.create(data);
    expect(user.password).not.toBe(data.password);
    expect(await bcrypt.compare(data.password, user.password)).toBe(true);
  });

  test('never includes the password in JSON', async () => {
    const user = await User.create(data);
    expect(user.toJSON()).not.toHaveProperty('password');
    expect(JSON.parse(JSON.stringify(user))).toMatchObject({
      name: 'Naomi',
      email: 'naomi@example.com',
      avatarUrl: null,
      articlesCount: 0,
      savedArticles: [],
      subscriptions: [],
      subscribersCount: 0,
    });
  });

  test('does not load the password unless asked for it', async () => {
    const { _id } = await User.create(data);
    expect(await User.findById(_id).lean()).not.toHaveProperty('password');
    expect(await User.findById(_id).select('+password').lean()).toHaveProperty('password');
  });

  test('rejects a duplicate email', async () => {
    await User.init(); // wait for the unique index to be built
    await User.create(data);
    await expect(User.create({ ...data, name: 'Other' })).rejects.toMatchObject({ code: 11000 });
  });

  test('rejects a name outside 2–32 characters', async () => {
    await expect(User.create({ ...data, name: 'N' })).rejects.toThrow(/name/);
  });
});

describe('Article', () => {
  const article = (owner) => ({
    title: 'Tips for wellbeing',
    text: 'a'.repeat(100),
    img: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
    date: '2026-10-26',
    owner,
  });

  test('creates an article with bookmarksCount 0', async () => {
    const owner = await User.create(data);
    const saved = await Article.create(article(owner._id));
    expect(saved.toJSON()).toMatchObject({ title: 'Tips for wellbeing', date: '2026-10-26', bookmarksCount: 0 });
    expect(saved.createdAt).toBeInstanceOf(Date);
  });

  test.each([
    ['title', 'ab'],
    ['text', 'a'.repeat(99)],
    ['date', '26.10.2026'],
    ['date', '2026-02-30'],
  ])('rejects invalid %s %#', async (field, value) => {
    const owner = await User.create(data);
    await expect(Article.create({ ...article(owner._id), [field]: value })).rejects.toThrow(field);
  });

  test('has indexes for owner, popular and all listings', async () => {
    await Article.init();
    const keys = (await Article.listIndexes()).map((i) => i.key);
    expect(keys).toEqual(
      expect.arrayContaining([
        { owner: 1, date: -1 },
        { bookmarksCount: -1, date: -1 },
        { date: -1 },
      ]),
    );
  });
});
