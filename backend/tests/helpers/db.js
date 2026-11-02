const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

// Registers hooks that give the test file its own in-memory MongoDB, emptied after each test.
const useTestDB = () => {
  let mongo;

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    await mongoose.connect(mongo.getUri());
  }, 60_000);

  afterEach(async () => {
    await Promise.all(Object.values(mongoose.connection.collections).map((c) => c.deleteMany({})));
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
  });
};

module.exports = useTestDB;
