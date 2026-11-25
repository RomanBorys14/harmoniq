const Joi = require('joi');

const email = Joi.string().trim().lowercase().email().max(64).required();
const password = Joi.string().min(8).max(64).required();
const name = Joi.string().trim().min(2).max(32);

// YYYY-MM-DD that is also a real calendar day (rejects 2026-02-30). One check, so a bad date gets one error.
const date = Joi.string()
  .custom((value, helpers) =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(value).toJSON()?.slice(0, 10) === value
      ? value
      : helpers.error('any.invalid'),
  )
  .required();

const registerSchema = Joi.object({
  name: name.required(),
  email,
  password,
});

const loginSchema = Joi.object({ email, password });

// Only the name; email or password in the body is an unknown key → 400. The avatar comes as a multer file.
const updateUserSchema = Joi.object({ name });

const createArticleSchema = Joi.object({
  title: Joi.string().trim().min(3).max(48).required(),
  text: Joi.string().trim().min(100).max(4000).required(),
  date,
  img: Joi.object().required().messages({ 'any.required': 'Image is required' }), // multer file, see imgToBody
});

// Same rules, every field optional; the route rejects a PATCH with nothing to update.
const updateArticleSchema = createArticleSchema.fork(['title', 'text', 'date', 'img'], (field) => field.optional());

const page = Joi.number().integer().min(1).default(1);
const perPage = (byDefault) => Joi.number().integer().min(1).max(50).default(byDefault);

const pageQuerySchema = Joi.object({ page, perPage: perPage(12) });

const articlesQuerySchema = pageQuerySchema.keys({
  type: Joi.string().valid('general', 'popular').default('general'),
  sortBy: Joi.string().valid('date', 'bookmarksCount', 'title').default('date'),
  sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
  search: Joi.string().trim().allow(''),
});

const usersQuerySchema = pageQuerySchema.keys({ perPage: perPage(20) });

module.exports = {
  registerSchema,
  loginSchema,
  updateUserSchema,
  createArticleSchema,
  updateArticleSchema,
  pageQuerySchema,
  articlesQuerySchema,
  usersQuerySchema,
};
