const express = require('express');
const healthRoutes = require('./health');

const router = express.Router();

const setupRoutes = (app) => {
    app.use('/health', healthRoutes);
};

module.exports = setupRoutes;