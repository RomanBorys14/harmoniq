const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const connectDB = require('../src/db');

describe('connectDB', () => {
  let mongo;

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
  }, 60_000); // first run downloads the mongod binary

  afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
  });

  test('connects to the given MongoDB URL', async () => {
    await connectDB(mongo.getUri());
    expect(mongoose.connection.readyState).toBe(mongoose.ConnectionStates.connected);
  });
});
