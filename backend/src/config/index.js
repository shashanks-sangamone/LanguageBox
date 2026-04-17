module.exports = {
  PORT: process.env.PORT || 5000,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_USER: process.env.DB_USER || 'root',
  DB_PASSWORD: process.env.DB_PASSWORD || 'root',
  DB_NAME: process.env.DB_NAME || 'language_box',
  JWT_SECRET: process.env.JWT_SECRET || 'languagebox_secret_key_2024',
  JWT_EXPIRY: '7d'
};
