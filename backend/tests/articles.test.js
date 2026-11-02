const request = require('supertest');
const createApp = require('../src/app');
const { User, Article } = require('../src/models');
const useTestDB = require('./helpers/db');

useTestDB();

const app = createApp();

let owner;
beforeEach(async () => {
  owner = await User.create({ name: 'Naomi', email: 'naomi@example.com', password: 'secret123' });
});

// Creates articles in the given order; each gets a distinct title and the given date/bookmarksCount.
const createArticles = (list) =>
  Article.create(
    list.map(({ date, bookmarksCount = 0 }, i) => ({
      title: `Article ${i}`,
      text: 'a'.repeat(100),
      img: 'https://res.cloudinary.com/demo/a.png',
      date,
      bookmarksCount,
      owner: owner._id,
    })),
  );

describe('GET /api/articles', () => {
  test('returns the newest first with the author and pagination info', async () => {
    await createArticles([{ date: '2026-10-01' }, { date: '2026-10-03' }, { date: '2026-10-02' }]);

    const res = await request(app).get('/api/articles?perPage=2');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ page: 1, perPage: 2, totalItems: 3, totalPages: 2, hasNextPage: true });
    expect(res.body.data.map((a) => a.date)).toEqual(['2026-10-03', '2026-10-02']);
    expect(res.body.data[0].owner).toEqual({ _id: String(owner._id), name: 'Naomi', avatarUrl: null });
  });

  test('last page has no next page', async () => {
    await createArticles([{ date: '2026-10-01' }, { date: '2026-10-03' }, { date: '2026-10-02' }]);

    const res = await request(app).get('/api/articles?page=2&perPage=2');

    expect(res.body).toMatchObject({ page: 2, totalPages: 2, hasNextPage: false });
    expect(res.body.data.map((a) => a.date)).toEqual(['2026-10-01']);
  });

  test('type=popular sorts by bookmarks, then newest first', async () => {
    await createArticles([
      { date: '2026-10-01', bookmarksCount: 5 },
      { date: '2026-10-02', bookmarksCount: 9 },
      { date: '2026-10-03', bookmarksCount: 5 },
    ]);

    const res = await request(app).get('/api/articles?type=popular');

    expect(res.body.data.map((a) => [a.bookmarksCount, a.date])).toEqual([
      [9, '2026-10-02'],
      [5, '2026-10-03'],
      [5, '2026-10-01'],
    ]);
  });

  test('no articles → empty page', async () => {
    const res = await request(app).get('/api/articles');

    expect(res.body).toEqual({ data: [], page: 1, perPage: 12, totalItems: 0, totalPages: 0, hasNextPage: false });
  });

  test.each([
    ['page', 'page=0'],
    ['page', 'page=abc'],
    ['perPage', 'perPage=51'],
    ['perPage', 'perPage=1.5'],
    ['type', 'type=new'],
  ])('invalid %s (%s) → 400', async (field, query) => {
    const res = await request(app).get(`/api/articles?${query}`);

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([expect.objectContaining({ field })]);
  });
});

describe('GET /api/articles/:id', () => {
  test('returns the article with its author and publish date', async () => {
    const [article] = await createArticles([{ date: '2026-10-26' }]);

    const res = await request(app).get(`/api/articles/${article._id}`);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ _id: String(article._id), title: 'Article 0', date: '2026-10-26' });
    expect(res.body.owner).toEqual({ _id: String(owner._id), name: 'Naomi', avatarUrl: null });
  });

  test('unknown id → 404', async () => {
    const res = await request(app).get('/api/articles/6717a1c2e4b0a1b2c3d4e5f6');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'Not found' });
  });

  test.each(['123', 'zzzzzzzzzzzzzzzzzzzzzzzz', 'abcdefghijkl'])('invalid id %s → 400', async (id) => {
    const res = await request(app).get(`/api/articles/${id}`);

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: 'Invalid id' });
  });
});

describe('GET /api/articles/:id/recommendations', () => {
  test('returns 3 other articles with authors, never the current one', async () => {
    const articles = await createArticles(Array.from({ length: 6 }, () => ({ date: '2026-10-26' })));
    const current = String(articles[0]._id);

    for (let i = 0; i < 10; i += 1) {
      const res = await request(app).get(`/api/articles/${current}/recommendations`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(3);
      expect(new Set(res.body.map((a) => a._id)).size).toBe(3);
      expect(res.body.map((a) => a._id)).not.toContain(current);
      expect(res.body[0].owner).toEqual({ _id: String(owner._id), name: 'Naomi', avatarUrl: null });
    }
  });

  test('fewer than 3 other articles → returns what there is', async () => {
    const [current, other] = await createArticles([{ date: '2026-10-26' }, { date: '2026-10-27' }]);

    const res = await request(app).get(`/api/articles/${current._id}/recommendations`);

    expect(res.body.map((a) => a._id)).toEqual([String(other._id)]);
  });

  test('unknown id → 404, invalid id → 400', async () => {
    expect((await request(app).get('/api/articles/6717a1c2e4b0a1b2c3d4e5f6/recommendations')).status).toBe(404);
    expect((await request(app).get('/api/articles/123/recommendations')).status).toBe(400);
  });
});
