const { Router } = require('express');
const { Types } = require('mongoose');
const { Article, User } = require('../models');
const httpError = require('../httpError');
const authenticate = require('../middlewares/authenticate');
const uploadFile = require('../middlewares/upload');
const { validateBody, validateQuery } = require('../middlewares/validate');
const { articlesQuerySchema, createArticleSchema, updateArticleSchema } = require('../schemas');
const { uploadImage } = require('../cloudinary');

const router = Router();

const withOwner = { path: 'owner', select: 'name avatarUrl' };

// Strict 24-hex check: mongoose's isValidObjectId also accepts any 12-character string.
router.param('id', (req, res, next, id) => next(/^[0-9a-f]{24}$/i.test(id) ? undefined : httpError(400, 'Invalid id')));

// _id breaks ties so equal dates/counts don't shuffle between pages.
const sorts = {
  all: { date: -1, _id: -1 },
  popular: { bookmarksCount: -1, date: -1, _id: -1 },
};

router.get('/', validateQuery(articlesQuerySchema), async (req, res) => {
  const { page, perPage, type } = req.query;
  const [data, totalItems] = await Promise.all([
    Article.find()
      .sort(sorts[type])
      .skip((page - 1) * perPage)
      .limit(perPage)
      .populate(withOwner),
    Article.countDocuments(),
  ]);
  const totalPages = Math.ceil(totalItems / perPage);
  res.json({ data, page, perPage, totalItems, totalPages, hasNextPage: page < totalPages });
});

// Loads req.article if it exists and belongs to the logged-in user. Runs before the body is parsed,
// so a stranger gets 403/404 (not 400) and their file is never read.
const ownArticle = async (req, res, next) => {
  req.article = await Article.findById(req.params.id);
  if (!req.article) throw httpError(404, 'Not found');
  if (!req.article.owner.equals(req.user._id)) throw httpError(403, 'Forbidden');
  next();
};

// Puts the checked upload into the body as `img` so Joi reports a missing image together with the other fields.
// Any client-sent `img` is dropped: only multer's file passed the image check.
const imgToBody = (req, res, next) => {
  const { img, ...body } = req.body ?? {};
  req.body = req.file ? { ...body, img: req.file } : body;
  next();
};

// authenticate runs first so anonymous requests never get their files parsed.
router.post('/', authenticate, uploadFile('img'), imgToBody, validateBody(createArticleSchema), async (req, res) => {
  const img = await uploadImage(req.body.img.buffer);
  const article = await Article.create({ ...req.body, img, owner: req.user._id });
  await User.updateOne({ _id: req.user._id }, { $inc: { articlesCount: 1 } });
  res.status(201).json(await article.populate(withOwner));
});

router.get('/:id', async (req, res) => {
  const article = await Article.findById(req.params.id).populate(withOwner);
  if (!article) throw httpError(404, 'Not found');
  res.json(article);
});

router.patch(
  '/:id',
  authenticate,
  ownArticle,
  uploadFile('img'),
  imgToBody,
  validateBody(updateArticleSchema),
  async (req, res) => {
    if (!Object.keys(req.body).length) throw httpError(400, 'Nothing to update');
    if (req.body.img) req.body.img = await uploadImage(req.body.img.buffer);
    await req.article.set(req.body).save();
    res.json(await req.article.populate(withOwner));
  },
);

router.delete('/:id', authenticate, ownArticle, async (req, res) => {
  const { article } = req;
  await article.deleteOne();
  await Promise.all([
    User.updateOne({ _id: article.owner }, { $inc: { articlesCount: -1 } }),
    User.updateMany({ savedArticles: article._id }, { $pull: { savedArticles: article._id } }),
  ]);
  res.sendStatus(204);
});

router.get('/:id/recommendations', async (req, res) => {
  const _id = new Types.ObjectId(req.params.id);
  if (!(await Article.exists({ _id }))) throw httpError(404, 'Not found');
  const articles = await Article.aggregate([{ $match: { _id: { $ne: _id } } }, { $sample: { size: 3 } }]);
  res.json(await Article.populate(articles, withOwner));
});

module.exports = router;
