const { Schema, model } = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 32 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 64, unique: true },
    password: { type: String, required: true, select: false },
    avatarUrl: { type: String, default: null },
    avatarPublicId: { type: String, default: null },
    articlesCount: { type: Number, default: 0, min: 0 },
    savedArticles: [{ type: Schema.Types.ObjectId, ref: 'Article' }],
    subscriptions: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    subscribersCount: { type: Number, default: 0, min: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.avatarPublicId;
        return ret;
      },
    },
  },
);

userSchema.index({ articlesCount: -1 });

userSchema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 10);
});

module.exports = model('User', userSchema);
