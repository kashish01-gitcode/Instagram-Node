const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const { errorHandler, notFoundHandler } = require('./middleware/error.middleware');

/**
 * Initialize Express app
 */
const app = express();

/**
 * Middleware
 */

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP request logger
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Serve static files (for uploaded images)
app.use('/uploads', express.static('uploads'));

/**
 * API Routes
 */
app.use('/api', routes);

/**
 * Root route
 */
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Instagram Clone Backend API',
    version: '1.0.0',
    documentation: '/api',
  });
});

/**
 * Error handling middleware (must be last)
 */
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;

