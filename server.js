const dotenv = require('dotenv');
const result = dotenv.config();
if (!result || result.error) {
  console.warn('Warning: could not load .env:', result?.error?.message || 'unknown error');
}

const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

