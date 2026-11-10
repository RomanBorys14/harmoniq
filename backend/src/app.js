const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const path = require('node:path');
const swaggerUi = require('swagger-ui-express');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const authRouter = require('./routes/auth');
const usersRouter = require('./routes/users');
const articlesRouter = require('./routes/articles');

const createApp = () => {
  const app = express();

  if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));
  app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
  app.use(express.json());
  app.use(cookieParser());

  app.get('/api-docs/openapi.yaml', (req, res) => res.sendFile(path.join(__dirname, '../openapi.yaml')));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(null, { swaggerUrl: 'openapi.yaml' }));
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  // Categories are feed sort modes (the `type` of GET /api/articles), not stored on articles.
  app.get('/api/categories', (req, res) =>
    res.json([
      { id: 'popular', name: 'Popular' },
      { id: 'general', name: 'All' },
    ]),
  );
  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/articles', articlesRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};

module.exports = createApp;
