const { Router } = require('express');
const { Types } = require('mongoose');
const { Article, User } = require('../models');
const httpError = require('../httpError');
const authenticate = require('../middlewares/authenticate');
const uploadFile = require('../middlewares/upload');
const { validateBody, validateQuery, validateId } = require('../middlewares/validate');
const { articlesQuerySchema, createArticleSchema, updateArticleSchema } = require('../schemas');
const { uploadImage, deleteImage } = require('../cloudinary');
const paginate = require('../paginate');

const router = Router();

const withOwner = { path: 'owner', select: 'name avatarUrl' };

router.param('id', validateId);

router.get('/', validateQuery(articlesQuerySchema), async (req, res) => {
  const { type, sortBy, sortOrder, search } = req.query;
  // Escaped so the search text is matched literally, never as a pattern.
  const filter = search ? { title: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } } : {};
  const order = sortOrder === 'asc' ? 1 : -1;
  // _id breaks ties so equal dates/counts don't shuffle between pages.
  const sort = type === 'popular' ? { bookmarksCount: -1, date: -1, _id: -1 } : { [sortBy]: order, _id: order };
  const query = Article.find(filter).sort(sort).populate(withOwner);
  // Strength 2 ignores case; uk orders Cyrillic and Latin. Dates and counts sort fine without it.
  if (type !== 'popular' && sortBy === 'title') query.collation({ locale: 'uk', strength: 2 });
  res.json(await paginate(query, req.query));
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
  const { url, publicId } = await uploadImage(req.body.img.buffer);
  const article = await Article.create({ ...req.body, img: url, imgPublicId: publicId, owner: req.user._id });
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
    const oldPublicId = req.article.imgPublicId;
    if (req.body.img) {
      const { url, publicId } = await uploadImage(req.body.img.buffer);
      Object.assign(req.body, { img: url, imgPublicId: publicId });
    }
    await req.article.set(req.body).save();
    if (req.body.img) deleteImage(oldPublicId);
    res.json(await req.article.populate(withOwner));
  },
);

router.delete('/:id', authenticate, ownArticle, async (req, res) => {
  const { article } = req;
  await article.deleteOne();
  deleteImage(article.imgPublicId);
  await Promise.all([
    User.updateOne({ _id: article.owner }, { $inc: { articlesCount: -1 } }),
    User.updateMany({ savedArticles: article._id }, { $pull: { savedArticles: article._id } }),
  ]);
  res.sendStatus(204);
});

router.get('/:id/recommendations', async (req, res) => {
  const _id = new Types.ObjectId(req.params.id);
  if (!(await Article.exists({ _id }))) throw httpError(404, 'Not found');
  const articles = await Article.aggregate([
    { $match: { _id: { $ne: _id } } },
    { $sample: { size: 3 } },
    { $unset: 'imgPublicId' }, // aggregation skips the model's toJSON
  ]);
  res.json(await Article.populate(articles, withOwner));
});

module.exports = router;
