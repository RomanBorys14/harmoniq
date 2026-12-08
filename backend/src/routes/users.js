const { Router } = require('express');
const { User, Article } = require('../models');
const httpError = require('../httpError');
const authenticate = require('../middlewares/authenticate');
const uploadFile = require('../middlewares/upload');
const { validateBody, validateQuery, validateId } = require('../middlewares/validate');
const { pageQuerySchema, usersQuerySchema, updateUserSchema } = require('../schemas');
const { uploadImage, deleteImage } = require('../cloudinary');
const paginate = require('../paginate');

const router = Router();

const publicFields = 'name avatarUrl articlesCount';
const withOwner = { path: 'owner', select: 'name avatarUrl' };
const newestFirst = { date: -1, _id: -1 };
const mostArticlesFirst = { articlesCount: -1, _id: -1 };

router.param('id', validateId);
router.param('articleId', validateId);

router.get('/', validateQuery(usersQuerySchema), async (req, res) => {
  res.json(await paginate(User.find().select(publicFields).sort(mostArticlesFirst), req.query));
});

router.get('/me', authenticate, (req, res) => res.json(req.user));

// authenticate runs first so anonymous requests never get their files parsed.
router.patch('/me', authenticate, uploadFile('avatar'), validateBody(updateUserSchema), async (req, res) => {
  if (!req.body.name && !req.file) throw httpError(400, 'Nothing to update');
  req.user.set(req.body);
  const oldPublicId = req.user.avatarPublicId;
  if (req.file) {
    const { url, publicId } = await uploadImage(req.file.buffer);
    req.user.set({ avatarUrl: url, avatarPublicId: publicId });
  }
  await req.user.save();
  if (req.file) deleteImage(oldPublicId);
  res.json(req.user);
});

router.get('/me/saved', authenticate, validateQuery(pageQuerySchema), async (req, res) => {
  const query = Article.find({ _id: { $in: req.user.savedArticles } }).sort(newestFirst).populate(withOwner);
  res.json(await paginate(query, req.query));
});

router.get('/me/subscriptions', authenticate, validateQuery(usersQuerySchema), async (req, res) => {
  const query = User.find({ _id: { $in: req.user.subscriptions } }).select(publicFields).sort(mostArticlesFirst);
  res.json(await paginate(query, req.query));
});

// The filter on savedArticles makes both writes idempotent: the counter moves only when the list actually changed.
router.post('/me/saved/:articleId', authenticate, async (req, res) => {
  const { articleId } = req.params;
  if (!(await Article.exists({ _id: articleId }))) throw httpError(404, 'Not found');
  const updated = await User.findOneAndUpdate(
    { _id: req.user._id, savedArticles: { $ne: articleId } },
    { $push: { savedArticles: articleId } },
    { returnDocument: 'after' },
  );
  if (updated) await Article.updateOne({ _id: articleId }, { $inc: { bookmarksCount: 1 } });
  res.json({ savedArticles: (updated ?? req.user).savedArticles });
});

router.delete('/me/saved/:articleId', authenticate, async (req, res) => {
  const { articleId } = req.params;
  const updated = await User.findOneAndUpdate(
    { _id: req.user._id, savedArticles: articleId },
    { $pull: { savedArticles: articleId } },
    { returnDocument: 'after' },
  );
  if (updated) await Article.updateOne({ _id: articleId, bookmarksCount: { $gt: 0 } }, { $inc: { bookmarksCount: -1 } });
  res.json({ savedArticles: (updated ?? req.user).savedArticles });
});

router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select(`${publicFields} subscribersCount`);
  if (!user) throw httpError(404, 'Not found');
  res.json(user);
});

// Same idempotent pattern as bookmarks: subscribersCount moves only when subscriptions actually changed.
router.post('/:id/subscribe', authenticate, async (req, res) => {
  const { id } = req.params;
  if (req.user._id.equals(id)) throw httpError(400, 'Cannot subscribe to yourself');
  if (!(await User.exists({ _id: id }))) throw httpError(404, 'Not found');
  const updated = await User.findOneAndUpdate(
    { _id: req.user._id, subscriptions: { $ne: id } },
    { $push: { subscriptions: id } },
    { returnDocument: 'after' },
  );
  if (updated) await User.updateOne({ _id: id }, { $inc: { subscribersCount: 1 } });
  res.json({ subscriptions: (updated ?? req.user).subscriptions });
});

router.delete('/:id/subscribe', authenticate, async (req, res) => {
  const { id } = req.params;
  const updated = await User.findOneAndUpdate(
    { _id: req.user._id, subscriptions: id },
    { $pull: { subscriptions: id } },
    { returnDocument: 'after' },
  );
  if (updated) await User.updateOne({ _id: id, subscribersCount: { $gt: 0 } }, { $inc: { subscribersCount: -1 } });
  res.json({ subscriptions: (updated ?? req.user).subscriptions });
});

router.get('/:id/articles', validateQuery(pageQuerySchema), async (req, res) => {
  if (!(await User.exists({ _id: req.params.id }))) throw httpError(404, 'Not found');
  const query = Article.find({ owner: req.params.id }).sort(newestFirst).populate(withOwner);
  res.json(await paginate(query, req.query));
});

module.exports = router;
