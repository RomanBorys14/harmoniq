const mongoose = require('mongoose');
const sanitizeHtml = require('sanitize-html');
const connectDB = require('./db');
const { Article } = require('./models');
const { sanitizeOptions } = require('./schemas');

// One-off for #36: articles saved before sanitizing could hold any HTML. Rerunnable: clean texts are left alone.
const sanitizeArticles = async () => {
  const articles = await Article.find({}, 'text').lean();
  const updates = articles.flatMap(({ _id, text }) => {
    const clean = sanitizeHtml(text, sanitizeOptions).trim();
    // Matching on the old text too, so an edit made meanwhile is not overwritten.
    return clean === text ? [] : [{ updateOne: { filter: { _id, text }, update: { text: clean } } }];
  });
  if (updates.length) await Article.bulkWrite(updates);
  return { checked: articles.length, cleaned: updates.length };
};

module.exports = sanitizeArticles;

if (require.main === module) {
  connectDB(process.env.MONGODB_URL)
    .then(sanitizeArticles)
    .then(({ checked, cleaned }) => console.log(`Checked ${checked} articles, sanitized ${cleaned}.`))
    .catch((err) => {
      console.error(err.message);
      process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
}
