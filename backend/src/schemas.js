const Joi = require('joi');
const sanitizeHtml = require('sanitize-html');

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

const sanitizeOptions = {
  allowedTags: ['p', 'br', 'strong', 'em', 'u', 'h2', 'h3', 'ul', 'ol', 'li', 'a', 'blockquote'],
  allowedAttributes: { a: ['href'] },
  // Only absolute http(s) links keep href: javascript:, mailto: and relative ones lose it.
  transformTags: { a: (tagName, { href }) => ({ tagName, attribs: /^https?:\/\//i.test(href) ? { href } : {} }) },
};

// Article text is HTML: sanitized here, length limits apply to the visible text. Plain text stays valid (<, >, & get escaped).
const articleText = Joi.string()
  .trim()
  .max(20000)
  .custom((value, helpers) => {
    const clean = sanitizeHtml(value, sanitizeOptions).trim();
    // Escaping can grow the HTML (& → &amp;), so the stored result is checked too.
    if (clean.length > 20000) return helpers.error('string.max', { limit: 20000 });
    // sanitize-html escapes these in text; each is one visible character.
    const visibleLength = sanitizeHtml(clean, { allowedTags: [] }).replace(/&(amp|lt|gt);/g, '&').trim().length;
    if (visibleLength < 100) return helpers.error('string.min', { limit: 100 });
    if (visibleLength > 4000) return helpers.error('string.max', { limit: 4000 });
    return clean;
  });

const createArticleSchema = Joi.object({
  title: Joi.string().trim().min(3).max(48).required(),
  text: articleText.required(),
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
  sanitizeOptions,
  registerSchema,
  loginSchema,
  updateUserSchema,
  createArticleSchema,
  updateArticleSchema,
  pageQuerySchema,
  articlesQuerySchema,
  usersQuerySchema,
};
