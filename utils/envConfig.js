// utils/envConfig.js
require('dotenv').config();

const config = {
  env: process.env.TEST_ENV || 'qa',
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  username: process.env.TEST_USER,
  password: process.env.TEST_PASSWORD,
};

module.exports = { config };