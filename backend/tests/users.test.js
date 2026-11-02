const request = require('supertest');
const jwt = require('jsonwebtoken');
const createApp = require('../src/app');
const { User, Article } = require('../src/models');
const useTestDB = require('./helpers/db');

process.env.JWT_SECRET = 'test-secret';
useTestDB();

const app = createApp();

const createUsers = (counts) =>
  User.create(
    counts.map((articlesCount, i) => ({
      name: `User ${i}`,
      email: `user${i}@example.com`,
      password: 'secret123',
      articlesCount,
    })),
  );

describe('GET /api/users', () => {
  test('returns public profiles, most articles first, 20 per page by default', async () => {
    await createUsers([1, 7, 3]);

    const res = await request(app).get('/api/users');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ page: 1, perPage: 20, totalItems: 3, totalPages: 1, hasNextPage: false });
    expect(res.body.data.map((u) => u.articlesCount)).toEqual([7, 3, 1]);
    expect(Object.keys(res.body.data[0]).sort()).toEqual(['_id', 'articlesCount', 'avatarUrl', 'name']);
  });

  test('perPage=6 for Top Creators', async () => {
    await createUsers([1, 2, 3, 4, 5, 6, 7]);

    const res = await request(app).get('/api/users?perPage=6');

    expect(res.body).toMatchObject({ perPage: 6, totalItems: 7, totalPages: 2, hasNextPage: true });
    expect(res.body.data).toHaveLength(6);
  });

  test('no users → empty page', async () => {
    const res = await request(app).get('/api/users');

    expect(res.body).toEqual({ data: [], page: 1, perPage: 20, totalItems: 0, totalPages: 0, hasNextPage: false });
  });

  test('perPage over 50 → 400', async () => {
    const res = await request(app).get('/api/users?perPage=51');

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([expect.objectContaining({ field: 'perPage' })]);
  });
});

// Creates articles for the owner in the given order, each with the given date.
const createArticles = (owner, dates) =>
  Article.create(
    dates.map((date, i) => ({
      title: `Article ${i}`,
      text: 'a'.repeat(100),
      img: 'https://res.cloudinary.com/demo/a.png',
      date,
      owner: owner._id,
    })),
  );

describe('GET /api/users/:id', () => {
  test('returns the public profile only', async () => {
    const [user] = await createUsers([4]);

    const res = await request(app).get(`/api/users/${user._id}`);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ _id: String(user._id), name: 'User 0', avatarUrl: null, articlesCount: 4 });
  });

  test('unknown id → 404, invalid id → 400', async () => {
    expect((await request(app).get('/api/users/6717a1c2e4b0a1b2c3d4e5f6')).status).toBe(404);
    expect((await request(app).get('/api/users/abcdefghijkl')).body).toEqual({ message: 'Invalid id' });
  });
});

describe('GET /api/users/:id/articles', () => {
  test("returns only this author's articles, newest first, with pagination", async () => {
    const [author, other] = await createUsers([3, 1]);
    await createArticles(author, ['2026-10-01', '2026-10-03', '2026-10-02']);
    await createArticles(other, ['2026-10-04']);

    const res = await request(app).get(`/api/users/${author._id}/articles?perPage=2`);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ page: 1, perPage: 2, totalItems: 3, totalPages: 2, hasNextPage: true });
    expect(res.body.data.map((a) => a.date)).toEqual(['2026-10-03', '2026-10-02']);
    expect(res.body.data[0].owner).toEqual({ _id: String(author._id), name: 'User 0', avatarUrl: null });
  });

  test('author without articles → empty page', async () => {
    const [author] = await createUsers([0]);

    const res = await request(app).get(`/api/users/${author._id}/articles`);

    expect(res.body).toEqual({ data: [], page: 1, perPage: 12, totalItems: 0, totalPages: 0, hasNextPage: false });
  });

  test('unknown author → 404, invalid id → 400', async () => {
    expect((await request(app).get('/api/users/6717a1c2e4b0a1b2c3d4e5f6/articles')).status).toBe(404);
    expect((await request(app).get('/api/users/123/articles')).status).toBe(400);
  });
});

describe('bookmarks', () => {
  let reader;
  let author;
  let article;
  const cookie = () => `token=${jwt.sign({ id: reader._id }, 'test-secret')}`;
  const save = (id = article._id) => request(app).post(`/api/users/me/saved/${id}`).set('Cookie', cookie());
  const unsave = (id = article._id) => request(app).delete(`/api/users/me/saved/${id}`).set('Cookie', cookie());
  const bookmarksCount = async () => (await request(app).get(`/api/articles/${article._id}`)).body.bookmarksCount;

  beforeEach(async () => {
    [reader, author] = await createUsers([0, 1]);
    [article] = await createArticles(author, ['2026-10-26']);
  });

  test('saving twice keeps one bookmark and counts it once', async () => {
    const first = await save();
    const second = await save();

    expect(first.status).toBe(200);
    expect(first.body).toEqual({ savedArticles: [String(article._id)] });
    expect(second.body).toEqual({ savedArticles: [String(article._id)] });
    expect(await bookmarksCount()).toBe(1);
  });

  test('removing twice uncounts it once', async () => {
    await save();

    const first = await unsave();
    const second = await unsave();

    expect(first.status).toBe(200);
    expect(first.body).toEqual({ savedArticles: [] });
    expect(second.body).toEqual({ savedArticles: [] });
    expect(await bookmarksCount()).toBe(0);
  });

  test('saving an unknown article → 404, invalid id → 400', async () => {
    expect((await save('6717a1c2e4b0a1b2c3d4e5f6')).status).toBe(404);
    expect((await save('123')).body).toEqual({ message: 'Invalid id' });
    expect((await unsave('123')).status).toBe(400);
  });

  test('GET /me/saved returns saved articles with authors and pagination', async () => {
    const [older, newer] = await createArticles(author, ['2026-10-01', '2026-10-02']);
    await save(older._id);
    await save(newer._id);

    const res = await request(app).get('/api/users/me/saved?perPage=1').set('Cookie', cookie());

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ page: 1, perPage: 1, totalItems: 2, totalPages: 2, hasNextPage: true });
    expect(res.body.data.map((a) => a._id)).toEqual([String(newer._id)]);
    expect(res.body.data[0].owner).toEqual({ _id: String(author._id), name: 'User 1', avatarUrl: null });
  });

  test('nothing saved → empty page', async () => {
    const res = await request(app).get('/api/users/me/saved').set('Cookie', cookie());

    expect(res.body).toEqual({ data: [], page: 1, perPage: 12, totalItems: 0, totalPages: 0, hasNextPage: false });
  });

  test.each([
    ['GET', '/api/users/me/saved'],
    ['POST', '/api/users/me/saved/6717a1c2e4b0a1b2c3d4e5f6'],
    ['DELETE', '/api/users/me/saved/6717a1c2e4b0a1b2c3d4e5f6'],
  ])('%s %s without a cookie → 401', async (method, url) => {
    const res = await request(app)[method.toLowerCase()](url);

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: 'Not authorized' });
  });
});
