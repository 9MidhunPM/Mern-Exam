const express = require('express');
const healthRoutes = require('./health');
const bookRoutes = require('./books');

const router = express.Router();

const setupRoutes = (app) => {
    app.use('/health', healthRoutes);
    app.use('/api/books', bookRoutes);
};

module.exports = setupRoutes;