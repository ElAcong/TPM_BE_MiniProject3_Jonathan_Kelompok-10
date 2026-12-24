const express = require('express');
const cors = require('cors');
const path = require('path');
const appConfig = require('./src/config/app.config');
const routes = require('./src/routes');
const authRoutes = require('./src/routes/authRoutes');
const { notFoundHandler, errorHandler } = require('./src/middlewares/errorHandler');

const app = express();


app.use(cors({ origin: appConfig.corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api/auth', authRoutes);
app.use('/api', routes);


app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;