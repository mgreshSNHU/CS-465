const mongoose = require('mongoose');

const host = process.env.DB_HOST || '127.0.0.1';
const dbName = process.env.DB_NAME || 'travlr';
const dbURI = `mongodb://${host}/${dbName}`;

mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

mongoose.connect(dbURI).catch((err) => {
  console.error('Initial MongoDB connection failed:', err);
});

require('./travlr');
require('./user');

module.exports = mongoose;