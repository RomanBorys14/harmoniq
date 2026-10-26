const { Router } = require('express');
const authenticate = require('../middlewares/authenticate');

const router = Router();

router.get('/me', authenticate, (req, res) => res.json(req.user));

module.exports = router;
