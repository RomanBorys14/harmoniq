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

router.param('id', validateId);
router.param('articleId', validateId);

router.get('/', validateQuery(usersQuerySchema), async (req, res) => {
  res.json(await paginate(User.find().select(publicFields).sort({ articlesCount: -1, _id: -1 }), req.query));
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
  const user = await User.findById(req.params.id).select(publicFields);
  if (!user) throw httpError(404, 'Not found');
  res.json(user);
});

router.get('/:id/articles', validateQuery(pageQuerySchema), async (req, res) => {
  if (!(await User.exists({ _id: req.params.id }))) throw httpError(404, 'Not found');
  const query = Article.find({ owner: req.params.id }).sort(newestFirst).populate(withOwner);
  res.json(await paginate(query, req.query));
});

module.exports = router;
