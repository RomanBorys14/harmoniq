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

let owner;
beforeEach(async () => {
  jest.clearAllMocks();
  uploadImage.mockResolvedValue({ url: 'https://res.cloudinary.com/demo/new.png', publicId: 'harmoniq/new' });
  owner = await User.create({ name: 'Naomi', email: 'naomi@example.com', password: 'secret123' });
});

const cookieFor = (user) => `token=${jwt.sign({ id: user._id }, process.env.JWT_SECRET)}`;
const png = Buffer.from('89504e470d0a1a0a', 'hex');
const validArticle = { title: 'My first article', text: 'a'.repeat(100), date: '2026-10-28' };

// Sends multipart fields (and optionally an image) as `user`; no user → no cookie.
const send = (method, url, { user = owner, fields = {}, img } = {}) => {
  const req = request(app)[method](url);
  if (user) req.set('Cookie', cookieFor(user));
  Object.entries(fields).forEach(([key, value]) => req.field(key, value));
  if (img) req.attach('img', img, 'img.png');
  return req;
};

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

  test('type=general is the default newest-first feed', async () => {
    await createArticles([{ date: '2026-10-01' }, { date: '2026-10-03' }]);

    const res = await request(app).get('/api/articles?type=general');

    expect(res.status).toBe(200);
    expect(res.body.data.map((a) => a.date)).toEqual(['2026-10-03', '2026-10-01']);
  });

  test.each([
    ['date', 'asc', ['2026-10-01', '2026-10-02', '2026-10-03']],
    ['bookmarksCount', 'desc', ['2026-10-02', '2026-10-03', '2026-10-01']],
    ['bookmarksCount', 'asc', ['2026-10-01', '2026-10-03', '2026-10-02']],
  ])('sortBy=%s&sortOrder=%s', async (sortBy, sortOrder, dates) => {
    await createArticles([
      { date: '2026-10-01', bookmarksCount: 1 },
      { date: '2026-10-02', bookmarksCount: 9 },
      { date: '2026-10-03', bookmarksCount: 5 },
    ]);

    const res = await request(app).get(`/api/articles?sortBy=${sortBy}&sortOrder=${sortOrder}`);

    expect(res.body.data.map((a) => a.date)).toEqual(dates);
  });

  test('sortBy=title ignores letter case', async () => {
    const [a, b, c] = await createArticles([{ date: '2026-10-01' }, { date: '2026-10-02' }, { date: '2026-10-03' }]);
    await Promise.all([a.set({ title: 'zebra' }).save(), b.set({ title: 'Apple' }).save(), c.set({ title: 'banana' }).save()]);

    const asc = await request(app).get('/api/articles?sortBy=title&sortOrder=asc');
    const desc = await request(app).get('/api/articles?sortBy=title');

    expect(asc.body.data.map((x) => x.title)).toEqual(['Apple', 'banana', 'zebra']);
    expect(desc.body.data.map((x) => x.title)).toEqual(['zebra', 'banana', 'Apple']);
  });

  test('sortBy=title treats titles that differ only in case as equal (oldest id first when asc)', async () => {
    const [a, b] = await createArticles([{ date: '2026-10-01' }, { date: '2026-10-02' }]);
    await Promise.all([a.set({ title: 'Apple' }).save(), b.set({ title: 'apple' }).save()]);

    const res = await request(app).get('/api/articles?sortBy=title&sortOrder=asc');

    expect(res.body.data.map((x) => x.title)).toEqual(['Apple', 'apple']);
  });

  test('search is case-insensitive for Cyrillic', async () => {
    const [a] = await createArticles([{ date: '2026-10-01' }, { date: '2026-10-02' }]);
    await a.set({ title: 'Їжак у тумані' }).save();

    const res = await request(app).get(`/api/articles?search=${encodeURIComponent('їЖАК')}`);

    expect(res.body.data.map((x) => x.title)).toEqual(['Їжак у тумані']);
  });

  test('type=popular ignores sortBy and sortOrder', async () => {
    await createArticles([
      { date: '2026-10-01', bookmarksCount: 1 },
      { date: '2026-10-02', bookmarksCount: 9 },
    ]);

    const res = await request(app).get('/api/articles?type=popular&sortBy=date&sortOrder=asc');

    expect(res.body.data.map((a) => a.bookmarksCount)).toEqual([9, 1]);
  });

  test('search finds titles case-insensitively and counts only matches', async () => {
    const [a, b] = await createArticles([{ date: '2026-10-01' }, { date: '2026-10-02' }, { date: '2026-10-03' }]);
    await Promise.all([a.set({ title: 'Morning Jazz' }).save(), b.set({ title: 'jazz at night' }).save()]);

    const res = await request(app).get('/api/articles?search=%20JAZZ%20');

    expect(res.body.data.map((x) => x.title)).toEqual(['jazz at night', 'Morning Jazz']);
    expect(res.body.totalItems).toBe(2);
  });

  test('search treats regex characters literally', async () => {
    const [a] = await createArticles([{ date: '2026-10-01' }, { date: '2026-10-02' }]);
    await a.set({ title: 'C++ (beginners)' }).save();

    const plus = await request(app).get(`/api/articles?search=${encodeURIComponent('C++ (')}`);
    const dot = await request(app).get('/api/articles?search=.*');

    expect(plus.status).toBe(200);
    expect(plus.body.data.map((x) => x.title)).toEqual(['C++ (beginners)']);
    expect(dot.body.data).toEqual([]);
  });

  test('empty search returns everything', async () => {
    await createArticles([{ date: '2026-10-01' }, { date: '2026-10-02' }]);

    const res = await request(app).get('/api/articles?search=');

    expect(res.body.totalItems).toBe(2);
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
    ['type', 'type=all'],
    ['sortBy', 'sortBy=owner'],
    ['sortOrder', 'sortOrder=up'],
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

describe('POST /api/articles', () => {
  test('creates the article for the logged-in author, uploads the image and bumps articlesCount', async () => {
    const res = await send('post', '/api/articles', { fields: validArticle, img: png });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ ...validArticle, img: 'https://res.cloudinary.com/demo/new.png', bookmarksCount: 0 });
    expect(res.body.owner).toEqual({ _id: String(owner._id), name: 'Naomi', avatarUrl: null });
    expect(uploadImage).toHaveBeenCalledWith(png);
    expect((await request(app).get(`/api/articles/${res.body._id}`)).status).toBe(200);
    expect((await User.findById(owner._id)).articlesCount).toBe(1);
  });

  test('no cookie → 401, nothing uploaded', async () => {
    const res = await send('post', '/api/articles', { user: null, fields: validArticle, img: png });

    expect(res.status).toBe(401);
    expect(uploadImage).not.toHaveBeenCalled();
  });

  test('missing image → 400 on the img field, reported together with other field errors', async () => {
    const res = await send('post', '/api/articles', { fields: { ...validArticle, title: 'ab' } });

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([
      { field: 'title', message: expect.any(String) },
      { field: 'img', message: 'Image is required' },
    ]);
  });

  test('an img sent as a JSON field is ignored, not uploaded', async () => {
    const res = await request(app)
      .post('/api/articles')
      .set('Cookie', cookieFor(owner))
      .send({ ...validArticle, img: { buffer: 'not an image' } });

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([{ field: 'img', message: 'Image is required' }]);
    expect(uploadImage).not.toHaveBeenCalled();
  });

  test('image larger than 1 MB → 400 on the img field', async () => {
    const res = await send('post', '/api/articles', { fields: validArticle, img: Buffer.alloc(1024 * 1024 + 1) });

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([{ field: 'img', message: 'File must be at most 1 MB' }]);
  });

  test('text is stored as sanitized HTML: allowed tags stay, scripts, on* and non-http links go', async () => {
    const body = 'b'.repeat(100);
    const text =
      `<h2 onclick="x()">Title</h2><p style="color:red">${body} <strong>bold</strong> <img src=x onerror=alert(1)></p>` +
      '<script>alert(1)</script><a href="&#106;avascript:alert(1)">bad</a> <a href="/relative">rel</a> ' +
      '<a href="https://example.com" target="_blank">ok</a><div><u>under</u></div>';
    const res = await send('post', '/api/articles', { fields: { ...validArticle, text }, img: png });

    expect(res.status).toBe(201);
    expect(res.body.text).toBe(
      `<h2>Title</h2><p>${body} <strong>bold</strong> </p><a>bad</a> <a>rel</a> ` +
        '<a href="https://example.com">ok</a><u>under</u>',
    );
  });

  test('length limits count visible text, not markup', async () => {
    const tags = '<p><strong><em></em></strong></p>'.repeat(30);
    const post = (text) => send('post', '/api/articles', { fields: { ...validArticle, text }, img: png });
    const short = await post(`${tags}${'a'.repeat(99)}`);
    const long = await post(`<p>${'a'.repeat(3990)}</p>${tags}`);

    expect(short.status).toBe(400);
    expect(short.body.errors.map((e) => e.field)).toEqual(['text']);
    expect(long.status).toBe(201);
  });

  test('HTML that grows past 20 000 characters when escaped → 400, not 500', async () => {
    const text = `${'&'.repeat(3999)}<strong>x</strong>`; // each & is stored as &amp;
    const res = await send('post', '/api/articles', { fields: { ...validArticle, text }, img: png });

    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.field)).toEqual(['text']);
  });

  test('invalid fields → 400 with an error per field, nothing uploaded or created', async () => {
    const fields = { title: 'ab', text: 'short', date: '28.10.2026' };
    const res = await send('post', '/api/articles', { fields, img: png });

    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.field).sort()).toEqual(['date', 'text', 'title']);
    expect(uploadImage).not.toHaveBeenCalled();
    expect(await Article.countDocuments()).toBe(0);
  });
});

describe('PATCH /api/articles/:id', () => {
  let article;
  let stranger;
  beforeEach(async () => {
    [article] = await createArticles([{ date: '2026-10-26' }]);
    stranger = await User.create({ name: 'Mark', email: 'mark@example.com', password: 'secret123' });
  });

  test('updates only the sent fields and keeps the image when no new one is sent', async () => {
    const res = await send('patch', `/api/articles/${article._id}`, { fields: { title: 'Renamed' } });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ title: 'Renamed', text: article.text, date: '2026-10-26', img: article.img });
    expect(res.body.owner).toEqual({ _id: String(owner._id), name: 'Naomi', avatarUrl: null });
    expect(uploadImage).not.toHaveBeenCalled();
    expect((await request(app).get(`/api/articles/${article._id}`)).body.title).toBe('Renamed');
  });

  test('edited text is sanitized too', async () => {
    const text = `<p onmouseover="x()">${'c'.repeat(100)}</p><script>alert(1)</script>`;
    const res = await send('patch', `/api/articles/${article._id}`, { fields: { text } });

    expect(res.status).toBe(200);
    expect(res.body.text).toBe(`<p>${'c'.repeat(100)}</p>`);
  });

  test('a new image alone replaces the old one', async () => {
    const res = await send('patch', `/api/articles/${article._id}`, { img: png });

    expect(res.status).toBe(200);
    expect(res.body.img).toBe('https://res.cloudinary.com/demo/new.png');
  });

  test('no cookie → 401', async () => {
    const res = await send('patch', `/api/articles/${article._id}`, { user: null, fields: { title: 'Renamed' } });

    expect(res.status).toBe(401);
  });

  test("someone else's article → 403 even with invalid fields", async () => {
    const res = await send('patch', `/api/articles/${article._id}`, { user: stranger, fields: { title: 'ab' } });

    expect(res.status).toBe(403);
  });

  test("someone else's article → 403, nothing changed or uploaded", async () => {
    const res = await send('patch', `/api/articles/${article._id}`, { user: stranger, fields: { title: 'Hijacked' }, img: png });

    expect(res.status).toBe(403);
    expect(res.body).toEqual({ message: 'Forbidden' });
    expect(uploadImage).not.toHaveBeenCalled();
    expect((await request(app).get(`/api/articles/${article._id}`)).body.title).toBe('Article 0');
  });

  test('unknown id → 404, invalid id → 400', async () => {
    const fields = { title: 'Renamed' };
    expect((await send('patch', '/api/articles/6717a1c2e4b0a1b2c3d4e5f6', { fields })).status).toBe(404);
    expect((await send('patch', '/api/articles/123', { fields })).status).toBe(400);
  });

  test('invalid fields → 400 with an error per field', async () => {
    const res = await send('patch', `/api/articles/${article._id}`, { fields: { title: 'ab', date: '2026-02-30' } });

    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.field).sort()).toEqual(['date', 'title']);
  });

  test('nothing to update → 400', async () => {
    const res = await send('patch', `/api/articles/${article._id}`);

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: 'Nothing to update' });
  });
});

describe('DELETE /api/articles/:id', () => {
  let article;
  let kept;
  let stranger;
  beforeEach(async () => {
    [article, kept] = await createArticles([{ date: '2026-10-26' }, { date: '2026-10-27' }]);
    await User.updateOne({ _id: owner._id }, { articlesCount: 2 });
    stranger = await User.create({
      name: 'Mark',
      email: 'mark@example.com',
      password: 'secret123',
      savedArticles: [article._id, kept._id],
    });
  });

  test('deletes the article, decrements articlesCount and removes it from bookmarks', async () => {
    const res = await send('delete', `/api/articles/${article._id}`);

    expect(res.status).toBe(204);
    expect((await request(app).get(`/api/articles/${article._id}`)).status).toBe(404);
    expect((await User.findById(owner._id)).articlesCount).toBe(1);
    const me = await send('get', '/api/users/me', { user: stranger });
    expect(me.body.savedArticles).toEqual([String(kept._id)]);
  });

  test('no cookie → 401', async () => {
    expect((await send('delete', `/api/articles/${article._id}`, { user: null })).status).toBe(401);
  });

  test("someone else's article → 403, article stays", async () => {
    const res = await send('delete', `/api/articles/${article._id}`, { user: stranger });

    expect(res.status).toBe(403);
    expect((await request(app).get(`/api/articles/${article._id}`)).status).toBe(200);
  });

  test('unknown id → 404, invalid id → 400', async () => {
    expect((await send('delete', '/api/articles/6717a1c2e4b0a1b2c3d4e5f6')).status).toBe(404);
    expect((await send('delete', '/api/articles/123')).status).toBe(400);
  });
});
