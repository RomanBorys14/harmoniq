const { Schema, model } = require('mongoose');

const articleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3, maxlength: 48 },
    // Sanitized HTML; the 100–4000 visible-text limits are checked in schemas.js.
    text: { type: String, required: true, trim: true, minlength: 100, maxlength: 20000 },
    img: { type: String, required: true },
    imgPublicId: { type: String, default: null },
    date: {
      type: String,
      required: true,
      // YYYY-MM-DD that is also a real calendar day.
      validate: (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(value).toJSON()?.slice(0, 10) === value,
    },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    bookmarksCount: { type: Number, default: 0, min: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.imgPublicId;
        return ret;
      },
    },
  },
);

articleSchema.index({ owner: 1, date: -1 });
articleSchema.index({ bookmarksCount: -1, date: -1 });
articleSchema.index({ date: -1 });

module.exports = model('Article', articleSchema);
