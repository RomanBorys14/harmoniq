const request = require('supertest');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const createApp = require('../src/app');
const { uploadImage } = require('../src/cloudinary');
const useTestDB = require('./helpers/db');

jest.mock('../src/cloudinary');

process.env.JWT_SECRET = 'test-secret';
useTestDB();

const app = createApp();
const user = { name: 'Naomi', email: 'naomi@example.com', password: 'secret123' };
const png = Buffer.from('89504e470d0a1a0a', 'hex');

beforeEach(() => jest.clearAllMocks());

const register = (fields = user, agent = request(app)) => {
  const req = agent.post('/api/auth/register');
  Object.entries(fields).forEach(([key, value]) => req.field(key, value));
  return req;
};

describe('POST /api/auth/register', () => {
  test('creates the user, logs them in and never returns the password', async () => {
    const res = await register();

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Naomi', email: 'naomi@example.com', avatarUrl: null, savedArticles: [] });
    expect(res.body).not.toHaveProperty('password');
    expect(res.headers['set-cookie'][0]).toMatch(/^token=.+; .*HttpOnly/);
  });

  test.each([
    ['PNG', png],
    ['JPEG', Buffer.from('ffd8ffe000104a464946', 'hex')],
    ['WebP', Buffer.from('RIFF\x24\x00\x00\x00WEBPVP8 ', 'latin1')],
  ])('uploads a %s avatar to Cloudinary and stores its URL', async (_, file) => {
    uploadImage.mockResolvedValue({ url: 'https://res.cloudinary.com/demo/avatar.png', publicId: 'harmoniq/avatar' });

    const res = await register().attach('avatar', file, 'avatar');

    expect(res.status).toBe(201);
    expect(res.body.avatarUrl).toBe('https://res.cloudinary.com/demo/avatar.png');
    expect(uploadImage).toHaveBeenCalledWith(file);
  });

  test('duplicate email (any case) → 409, nothing uploaded', async () => {
    await register();

    const res = await register({ ...user, email: 'NAOMI@example.com' }).attach('avatar', png, 'a.png');

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ message: 'Email in use' });
    expect(uploadImage).not.toHaveBeenCalled();
  });

  test.each([
    ['larger than 1 MB', Buffer.alloc(1024 * 1024 + 1), 'big.png'],
    ['not an image', Buffer.from('hello'), 'notes.txt'],
    ['a non-image named .png', Buffer.from('hello'), 'fake.png'],
  ])('avatar %s → 400 on the avatar field', async (_, file, filename) => {
    const res = await register().attach('avatar', file, filename);

    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual([{ field: 'avatar', message: expect.any(String) }]);
    expect(uploadImage).not.toHaveBeenCalled();
  });

  test('invalid fields → 400 with an error per field, nothing uploaded', async () => {
    const res = await register({ name: 'N', email: 'nope', password: 'short' }).attach('avatar', png, 'a.png');

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Validation error');
    expect(res.body.errors.map((e) => e.field).sort()).toEqual(['email', 'name', 'password']);
    expect(uploadImage).not.toHaveBeenCalled();
  });
});

describe('POST /api/auth/login', () => {
  const login = (body) => request(app).post('/api/auth/login').send(body);

  test('valid credentials → 200 with the user and a token cookie', async () => {
    await register();

    const res = await login({ email: 'Naomi@Example.com', password: user.password });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ name: 'Naomi', email: 'naomi@example.com' });
    expect(res.body).not.toHaveProperty('password');
    expect(res.headers['set-cookie'][0]).toMatch(/^token=.+; .*HttpOnly/);
  });

  test.each([
    ['wrong password', { email: user.email, password: 'wrong-pass' }],
    ['unknown email', { email: 'who@example.com', password: user.password }],
  ])('%s → 401 without a cookie', async (_, body) => {
    await register();

    const res = await login(body);

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: 'Email or password is wrong' });
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  test('missing fields → 400', async () => {
    const res = await login({});

    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.field).sort()).toEqual(['email', 'password']);
  });
});

describe('GET /api/users/me', () => {
  test('returns the current user from the token cookie', async () => {
    const agent = request.agent(app);
    await register(user, agent);

    const res = await agent.get('/api/users/me');

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ name: 'Naomi', email: 'naomi@example.com', savedArticles: [] });
    expect(res.body).not.toHaveProperty('password');
  });

  test.each([
    ['no cookie', undefined],
    ['a garbage token', 'token=not-a-jwt'],
    ['a token signed with another secret', `token=${jwt.sign({ id: new mongoose.Types.ObjectId() }, 'other')}`],
    ['a token of a deleted user', `token=${jwt.sign({ id: new mongoose.Types.ObjectId() }, 'test-secret')}`],
  ])('%s → 401', async (_, cookie) => {
    const req = request(app).get('/api/users/me');
    if (cookie) req.set('Cookie', cookie);

    const res = await req;

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ message: 'Not authorized' });
  });
});

describe('POST /api/auth/logout', () => {
  test('clears the cookie so the session is gone', async () => {
    const agent = request.agent(app);
    await register(user, agent);

    const res = await agent.post('/api/auth/logout');

    expect(res.status).toBe(204);
    expect(res.headers['set-cookie'][0]).toMatch(/^token=;/);
    expect((await agent.get('/api/users/me')).status).toBe(401);
  });

  test('without a session still → 204', async () => {
    expect((await request(app).post('/api/auth/logout')).status).toBe(204);
  });
});

describe('token cookie in production', () => {
  beforeEach(() => (process.env.NODE_ENV = 'production'));
  afterEach(() => (process.env.NODE_ENV = 'test'));

  test('is SameSite=None; Secure so it crosses from Vercel to Render, and logout clears it the same way', async () => {
    const registered = await register();
    const logout = await request(app).post('/api/auth/logout');

    for (const res of [registered, logout]) {
      expect(res.headers['set-cookie'][0]).toMatch(/HttpOnly/);
      expect(res.headers['set-cookie'][0]).toMatch(/Secure/);
      expect(res.headers['set-cookie'][0]).toMatch(/SameSite=None/);
    }
  });
});
