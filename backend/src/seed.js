const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const connectDB = require('./db');
const { User, Article } = require('./models');

const USERS = 20;
const ARTICLES = 36;
const PASSWORD = 'password123';

const seed = async () => {
  // Never touch a database with real data in it.
  if ((await User.exists({})) || (await Article.exists({}))) {
    throw new Error('Database is not empty: seed only runs on a clean database');
  }
  faker.seed(42);

  try {
    return await fill();
  } catch (err) {
    // The database was empty before, so undo everything to keep the seed rerunnable.
    await Promise.all([User.deleteMany({}), Article.deleteMany({})]);
    throw err;
  }
};

const fill = async () => {
  const users = await User.create(
    Array.from({ length: USERS }, (_, i) => ({
      name: faker.person.firstName(),
      email: `user${i + 1}@harmoniq.dev`,
      password: PASSWORD,
      avatarUrl: i % 4 === 3 ? null : faker.image.avatar(),
    })),
  );

  const articles = Array.from({ length: ARTICLES }, (_, i) => ({
    _id: new mongoose.Types.ObjectId(),
    title: faker.lorem.sentence({ min: 2, max: 5 }).slice(0, 48),
    text: faker.lorem.paragraphs({ min: 2, max: 6 }, '\n').slice(0, 4000),
    img: faker.image.urlPicsumPhotos({ width: 800, height: 600, blur: 0, grayscale: false }),
    date: faker.date.past({ years: 1 }).toISOString().slice(0, 10),
    // Every user gets one article, the rest go to random authors.
    owner: (users[i] ?? faker.helpers.arrayElement(users))._id,
    bookmarksCount: 0,
  }));

  const userUpdates = users.map((user) => {
    const saved = faker.helpers.arrayElements(
      articles.filter((a) => !a.owner.equals(user._id)),
      { min: 0, max: 8 },
    );
    saved.forEach((a) => (a.bookmarksCount += 1));
    return {
      updateOne: {
        filter: { _id: user._id },
        update: {
          articlesCount: articles.filter((a) => a.owner.equals(user._id)).length,
          savedArticles: saved.map((a) => a._id),
        },
      },
    };
  });

  await Article.create(articles);
  await User.bulkWrite(userUpdates);

  return { users: users.length, articles: articles.length };
};

module.exports = seed;

if (require.main === module) {
  connectDB(process.env.MONGODB_URL)
    .then(seed)
    .then(({ users, articles }) => {
      console.log(`Seeded ${users} users and ${articles} articles.`);
      console.log(`Log in as user1@harmoniq.dev … user${users}@harmoniq.dev, password: ${PASSWORD}`);
    })
    .catch((err) => {
      console.error(err.message);
      process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
}
