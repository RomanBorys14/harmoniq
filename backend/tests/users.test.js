const request = require('supertest');
const jwt = require('jsonwebtoken');
const createApp = require('../src/app');
const { User, Article } = require('../src/models');
const { uploadImage } = require('../src/cloudinary');
const useTestDB = require('./helpers/db');

jest.mock('../src/cloudinary');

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
    expect(res.body).toEqual({
      _id: String(user._id),
      name: 'User 0',
      avatarUrl: null,
      articlesCount: 4,
      subscribersCount: 0,
    });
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

describe('subscriptions', () => {
  let reader;
  let author;
  const cookie = () => `token=${jwt.sign({ id: reader._id }, 'test-secret')}`;
  const subscribe = (id = author._id) => request(app).post(`/api/users/${id}/subscribe`).set('Cookie', cookie());
  const unsubscribe = (id = author._id) => request(app).delete(`/api/users/${id}/subscribe`).set('Cookie', cookie());
  const subscribersCount = async () => (await request(app).get(`/api/users/${author._id}`)).body.subscribersCount;

  beforeEach(async () => {
    [reader, author] = await createUsers([0, 1]);
  });

  test('subscribing twice keeps one subscription and counts it once', async () => {
    const first = await subscribe();
    const second = await subscribe();

    expect(first.status).toBe(200);
    expect(first.body).toEqual({ subscriptions: [String(author._id)] });
    expect(second.body).toEqual({ subscriptions: [String(author._id)] });
    expect(await subscribersCount()).toBe(1);
    expect((await request(app).get('/api/users/me').set('Cookie', cookie())).body.subscriptions).toEqual([
      String(author._id),
    ]);
  });

  test('unsubscribing twice uncounts it once, never below zero', async () => {
    await subscribe();

    const first = await unsubscribe();
    const second = await unsubscribe();

    expect(first.status).toBe(200);
    expect(first.body).toEqual({ subscriptions: [] });
    expect(second.body).toEqual({ subscriptions: [] });
    expect(await subscribersCount()).toBe(0);
  });

  test('self → 400, unknown author → 404, invalid id → 400', async () => {
    const self = await subscribe(reader._id);
    expect(self.status).toBe(400);
    expect(self.body).toEqual({ message: 'Cannot subscribe to yourself' });
    expect((await subscribe('6717a1c2e4b0a1b2c3d4e5f6')).status).toBe(404);
    expect((await subscribe('123')).body).toEqual({ message: 'Invalid id' });
    expect((await unsubscribe('123')).status).toBe(400);
  });

  test('GET /me/subscriptions returns authors with pagination, most articles first', async () => {
    const big = await User.create({ name: 'Big', email: 'big@example.com', password: 'secret123', articlesCount: 9 });
    await subscribe();
    await subscribe(big._id);

    const res = await request(app).get('/api/users/me/subscriptions?perPage=1').set('Cookie', cookie());

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ page: 1, perPage: 1, totalItems: 2, totalPages: 2, hasNextPage: true });
    expect(res.body.data).toEqual([{ _id: String(big._id), name: 'Big', avatarUrl: null, articlesCount: 9 }]);
  });

  test('no subscriptions → empty page', async () => {
    const res = await request(app).get('/api/users/me/subscriptions').set('Cookie', cookie());

    expect(res.body).toEqual({ data: [], page: 1, perPage: 20, totalItems: 0, totalPages: 0, hasNextPage: false });
  });

  test.each([
    ['GET', '/api/users/me/subscriptions'],
    ['POST', '/api/users/6717a1c2e4b0a1b2c3d4e5f6/subscribe'],
    ['DELETE', '/api/users/6717a1c2e4b0a1b2c3d4e5f6/subscribe'],
  ])('%s %s without a cookie → 401', async (method, url) => {
    const res = await request(app)[method.toLowerCase()](url);

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: 'Not authorized' });
  });
});

describe('PATCH /api/users/me', () => {
  let me;
  beforeEach(async () => {
    jest.clearAllMocks();
    uploadImage.mockResolvedValue({ url: 'https://res.cloudinary.com/demo/avatar.png', publicId: 'harmoniq/avatar' });
    me = await User.create({ name: 'Naomi', email: 'naomi@example.com', password: 'secret123' });
  });

  const png = Buffer.from('89504e470d0a1a0a', 'hex');
  // Sends multipart fields (and optionally an avatar); cookie=false sends no cookie.
  const patchMe = ({ fields = {}, avatar, cookie = true } = {}) => {
    const req = request(app).patch('/api/users/me');
    if (cookie) req.set('Cookie', `token=${jwt.sign({ id: me._id }, 'test-secret')}`);
    Object.entries(fields).forEach(([key, value]) => req.field(key, value));
    if (avatar) req.attach('avatar', avatar, 'avatar.png');
    return req;
  };

  test('updates the name and keeps the avatar', async () => {
    const res = await patchMe({ fields: { name: '  Naomi K ' } });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ _id: String(me._id), name: 'Naomi K', email: 'naomi@example.com', avatarUrl: null });
    expect(res.body).not.toHaveProperty('password');
    expect(uploadImage).not.toHaveBeenCalled();
    expect((await request(app).get(`/api/users/${me._id}`)).body.name).toBe('Naomi K');
  });

  test('an avatar alone is uploaded and replaces avatarUrl', async () => {
    const res = await patchMe({ avatar: png });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ name: 'Naomi', avatarUrl: 'https://res.cloudinary.com/demo/avatar.png' });
    expect(uploadImage).toHaveBeenCalledWith(png);
  });

  test('neither name nor avatar → 400', async () => {
    const res = await patchMe();

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: 'Nothing to update' });
  });

  test('invalid name → 400 on the name field, nothing uploaded or saved', async () => {
    const res = await patchMe({ fields: { name: 'N' }, avatar: png });

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([{ field: 'name', message: expect.any(String) }]);
    expect(uploadImage).not.toHaveBeenCalled();
    expect((await User.findById(me._id)).name).toBe('Naomi');
  });

  test.each([
    ['not an image', Buffer.from('plain text'), 'Only JPEG, PNG or WebP images are allowed'],
    ['larger than 1 MB', Buffer.alloc(1024 * 1024 + 1), 'File must be at most 1 MB'],
  ])('avatar %s → 400 on the avatar field', async (_, avatar, message) => {
    const res = await patchMe({ avatar });

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([{ field: 'avatar', message }]);
    expect(uploadImage).not.toHaveBeenCalled();
  });

  test('email or password → 400, neither is changed', async () => {
    const res = await patchMe({ fields: { name: 'Naomi K', email: 'new@example.com', password: 'newsecret123' } });

    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.field).sort()).toEqual(['email', 'password']);
    const login = await request(app).post('/api/auth/login').send({ email: 'naomi@example.com', password: 'secret123' });
    expect(login.body).toMatchObject({ name: 'Naomi', email: 'naomi@example.com' });
  });

  test('no cookie → 401, nothing uploaded', async () => {
    const res = await patchMe({ fields: { name: 'Naomi K' }, avatar: png, cookie: false });

    expect(res.status).toBe(401);
    expect(uploadImage).not.toHaveBeenCalled();
  });
});
