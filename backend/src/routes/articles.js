const { Router } = require('express');
const { Types } = require('mongoose');
const { Article } = require('../models');
const httpError = require('../httpError');
const { validateQuery } = require('../middlewares/validate');
const { articlesQuerySchema } = require('../schemas');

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

router.get('/:id', async (req, res) => {
  const article = await Article.findById(req.params.id).populate(withOwner);
  if (!article) throw httpError(404, 'Not found');
  res.json(article);
});

router.get('/:id/recommendations', async (req, res) => {
  const _id = new Types.ObjectId(req.params.id);
  if (!(await Article.exists({ _id }))) throw httpError(404, 'Not found');
  const articles = await Article.aggregate([{ $match: { _id: { $ne: _id } } }, { $sample: { size: 3 } }]);
  res.json(await Article.populate(articles, withOwner));
});

module.exports = router;
