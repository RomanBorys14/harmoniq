const { Router } = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const httpError = require('../httpError');
const uploadFile = require('../middlewares/upload');
const { validateBody } = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../schemas');
const { uploadImage } = require('../cloudinary');

const router = Router();

// Frontend (Vercel) and API (Render) are different sites, so production needs SameSite=None; Secure.
// Logout must clear with the same flags or the browser keeps the cookie.
const cookieOptions = () =>
  process.env.NODE_ENV === 'production'
    ? { httpOnly: true, sameSite: 'none', secure: true }
    : { httpOnly: true, sameSite: 'lax' };

const setTokenCookie = (res, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { ...cookieOptions(), maxAge: 7 * 24 * 60 * 60 * 1000 });
};

router.post('/register', uploadFile('avatar'), validateBody(registerSchema), async (req, res) => {
  // Checked before the upload so a taken email doesn't leave an orphan image in Cloudinary.
  if (await User.exists({ email: req.body.email })) throw httpError(409, 'Email in use');
  const avatar = req.file && (await uploadImage(req.file.buffer));
  const user = await User.create({ ...req.body, avatarUrl: avatar?.url, avatarPublicId: avatar?.publicId }).catch((err) => {
    throw err.code === 11000 ? httpError(409, 'Email in use') : err; // two signups racing past the check
  });
  setTokenCookie(res, user);
  res.status(201).json(user);
});

router.post('/login', validateBody(loginSchema), async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    throw httpError(401, 'Email or password is wrong');
  }
  setTokenCookie(res, user);
  res.json(user);
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', cookieOptions());
  res.sendStatus(204);
});

module.exports = router;
