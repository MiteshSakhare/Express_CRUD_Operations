const express = require('express');
const path = require('path');
const connectDatabase = require('./config/database');
const productRoutes = require('./routes/productRoutes');

// Initialize Express App
const app = express();

// Configuration
const PORT = process.env.PORT || 3001;
const HOST = '127.0.0.1';

// Connect to Database
connectDatabase();

// Middleware Setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/', productRoutes);

// Home Route
app.get('/', (req, res) => {
  res.redirect('/products');
});

// 404 Handler
app.use((req, res) => {
  res.status(404).send('404 - Page Not Found');
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start Server
app.listen(PORT, HOST, () => {
  console.log(`\n🚀 Server is running on http://${HOST}:${PORT}`);
  console.log(`📝 View products at http://${HOST}:${PORT}/products\n`);
});

module.exports = app;
