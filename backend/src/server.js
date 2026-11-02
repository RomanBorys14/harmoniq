const createApp = require('./app');
const connectDB = require('./db');

const { PORT = 3000, MONGODB_URL, FRONTEND_URL, JWT_SECRET } = process.env;

const start = async () => {
  if (!MONGODB_URL) throw new Error('MONGODB_URL is not set');
  if (!FRONTEND_URL) throw new Error('FRONTEND_URL is not set');
  if (!JWT_SECRET) throw new Error('JWT_SECRET is not set');
  await connectDB(MONGODB_URL);
  console.log('MongoDB connected');
  createApp().listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
