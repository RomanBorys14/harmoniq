const { User, Article } = require('../src/models');
const seed = require('../src/seed');
const useTestDB = require('./helpers/db');

useTestDB();

describe('seed', () => {
  test('fills an empty database with ≥20 authors and ≥30 articles', async () => {
    await seed();
    expect(await User.countDocuments({ articlesCount: { $gte: 1 } })).toBeGreaterThanOrEqual(20);
    expect(await Article.countDocuments()).toBeGreaterThanOrEqual(30);
  });

  test('keeps articlesCount and bookmarksCount in sync with the data', async () => {
    await seed();
    const users = await User.find();
    const articles = await Article.find();

    for (const user of users) {
      expect(user.articlesCount).toBe(articles.filter((a) => a.owner.equals(user._id)).length);
    }
    for (const article of articles) {
      const savers = users.filter((u) => u.savedArticles.some((id) => id.equals(article._id)));
      expect(article.bookmarksCount).toBe(savers.length);
    }
    expect(articles.some((a) => a.bookmarksCount > 0)).toBe(true);
  });

  test('leaves the database empty when it fails halfway, so it can be rerun', async () => {
    jest.spyOn(Article, 'create').mockRejectedValueOnce(new Error('boom'));
    await expect(seed()).rejects.toThrow('boom');
    expect(await User.countDocuments()).toBe(0);
    expect(await Article.countDocuments()).toBe(0);
  });

  test('refuses to run on a database that already has users', async () => {
    await User.create({ name: 'Naomi', email: 'naomi@example.com', password: 'secret123' });
    await expect(seed()).rejects.toThrow(/not empty/);
    expect(await User.countDocuments()).toBe(1);
  });
});
