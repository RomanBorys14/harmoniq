const request = require('supertest');
const jwt = require('jsonwebtoken');
const { v2: cloudinary } = require('cloudinary');
const createApp = require('../src/app');
const { User, Article } = require('../src/models');
const useTestDB = require('./helpers/db');

jest.mock('cloudinary', () => ({
  v2: { config: jest.fn(), uploader: { upload_stream: jest.fn(), destroy: jest.fn() } },
}));

process.env.JWT_SECRET = 'test-secret';
useTestDB();

const app = createApp();
const { upload_stream: uploadStream, destroy } = cloudinary.uploader;
const png = Buffer.from('89504e470d0a1a0a', 'hex');

let cookie;
beforeEach(() => {
  let uploads = 0;
  uploadStream.mockReset().mockImplementation((options, done) => ({
    end: () => {
      uploads += 1;
      done(null, { secure_url: `https://res.cloudinary.com/demo/${uploads}.png`, public_id: `harmoniq/${uploads}` });
    },
  }));
  destroy.mockReset().mockResolvedValue({ result: 'ok' });
});

afterEach(() => jest.restoreAllMocks());

// Registers the author through the API; their avatar (if any) is the first upload.
const register = async ({ avatar } = {}) => {
  const req = request(app).post('/api/auth/register');
  Object.entries({ name: 'Naomi', email: 'naomi@example.com', password: 'secret123' }).forEach(([k, v]) => req.field(k, v));
  if (avatar) req.attach('avatar', avatar, 'avatar.png');
  const res = await req;
  cookie = `token=${jwt.sign({ id: res.body._id }, process.env.JWT_SECRET)}`;
  return res;
};

const createArticle = () =>
  request(app)
    .post('/api/articles')
    .set('Cookie', cookie)
    .field({ title: 'My first article', text: 'a'.repeat(100), date: '2026-10-28' })
    .attach('img', png, 'img.png');

const patch = (url) => request(app).patch(url).set('Cookie', cookie);

describe('article image', () => {
  let url;
  beforeEach(async () => {
    await register();
    url = `/api/articles/${(await createArticle()).body._id}`;
  });

  test('replacing it deletes the previous image, each time', async () => {
    const first = await patch(url).attach('img', png, 'img.png');
    const second = await patch(url).attach('img', png, 'img.png');

    expect([first.status, second.status]).toEqual([200, 200]);
    expect(second.body.img).toBe('https://res.cloudinary.com/demo/3.png');
    expect(destroy.mock.calls).toEqual([['harmoniq/1'], ['harmoniq/2']]);
  });

  test('deleting the article deletes its image', async () => {
    const res = await request(app).delete(url).set('Cookie', cookie);

    expect(res.status).toBe(204);
    expect(destroy.mock.calls).toEqual([['harmoniq/1']]);
  });

  test('editing only the text keeps the image', async () => {
    const res = await patch(url).field('title', 'Renamed');

    expect(res.status).toBe(200);
    expect(destroy).not.toHaveBeenCalled();
  });

  test('a request that changes nothing (invalid, or the upload fails) keeps the image', async () => {
    expect((await patch(url).field('title', 'ab').attach('img', png, 'img.png')).status).toBe(400);
    uploadStream.mockImplementation((options, done) => ({ end: () => done(new Error('upload failed')) }));
    jest.spyOn(console, 'error').mockImplementationOnce(() => {});
    expect((await patch(url).attach('img', png, 'img.png')).status).toBe(500);

    expect(destroy).not.toHaveBeenCalled();
  });

  test('an image without public_id (seed, old data) is replaced and deleted without calling Cloudinary', async () => {
    // Straight to the driver: the field is absent, not null.
    await Article.collection.updateMany({}, { $unset: { imgPublicId: '' } });
    expect((await patch(url).attach('img', png, 'img.png')).status).toBe(200);
    await Article.collection.updateMany({}, { $unset: { imgPublicId: '' } });
    expect((await request(app).delete(url).set('Cookie', cookie)).status).toBe(204);

    expect(destroy).not.toHaveBeenCalled();
  });

  test.each([
    ['rejects', () => Promise.reject(new Error('Cloudinary is down'))],
    [
      'throws',
      () => {
        throw new Error('Cloudinary is down');
      },
    ],
  ])('when Cloudinary deletion %s, the error is only logged', async (_, fail) => {
    const log = jest.spyOn(console, 'error').mockImplementation(() => {});
    destroy.mockImplementation(fail);

    expect((await patch(url).attach('img', png, 'img.png')).status).toBe(200);
    expect((await request(app).delete(url).set('Cookie', cookie)).status).toBe(204);

    expect(log.mock.calls.map((args) => args[1])).toEqual(['harmoniq/1', 'harmoniq/2']);
  });

  test('public_id never appears in article responses', async () => {
    const other = await createArticle();
    const author = other.body.owner._id;
    const responses = await Promise.all([
      other,
      patch(url).field('title', 'Renamed'),
      ...[url, `${url}/recommendations`, '/api/articles', `/api/users/${author}/articles`].map((u) => request(app).get(u)),
    ]);

    responses.forEach((res) => {
      expect(res.text).toContain('"img":');
      expect(res.text).not.toContain('PublicId');
    });
  });
});

describe('avatar', () => {
  test('replacing it deletes the previous avatar', async () => {
    await register({ avatar: png });

    const res = await patch('/api/users/me').attach('avatar', png, 'avatar.png');

    expect(res.status).toBe(200);
    expect(res.body.avatarUrl).toBe('https://res.cloudinary.com/demo/2.png');
    expect(destroy.mock.calls).toEqual([['harmoniq/1']]);
  });

  test('the first avatar has nothing to delete, the second deletes the first', async () => {
    await register();

    await patch('/api/users/me').attach('avatar', png, 'avatar.png');
    expect(destroy).not.toHaveBeenCalled();
    await patch('/api/users/me').attach('avatar', png, 'avatar.png');
    expect(destroy.mock.calls).toEqual([['harmoniq/1']]);
  });

  test('changing only the name keeps the avatar', async () => {
    await register({ avatar: png });

    const res = await patch('/api/users/me').field('name', 'Naomi K');

    expect(res.status).toBe(200);
    expect(destroy).not.toHaveBeenCalled();
  });

  test('an avatar without public_id (seed, old data) is replaced without calling Cloudinary', async () => {
    await register({ avatar: png });
    await User.collection.updateMany({}, { $unset: { avatarPublicId: '' } });

    const res = await patch('/api/users/me').attach('avatar', png, 'avatar.png');

    expect(res.status).toBe(200);
    expect(destroy).not.toHaveBeenCalled();
  });

  test('public_id never appears in user responses', async () => {
    const registered = await register({ avatar: png });
    const responses = [
      registered,
      await request(app).post('/api/auth/login').send({ email: 'naomi@example.com', password: 'secret123' }),
      await patch('/api/users/me').field('name', 'Naomi K'),
      await request(app).get('/api/users/me').set('Cookie', cookie),
      await request(app).get('/api/users'),
      await request(app).get(`/api/users/${registered.body._id}`),
    ];

    responses.forEach((res) => {
      expect(res.text).toContain('"avatarUrl":"https');
      expect(res.text).not.toContain('PublicId');
    });
  });
});
