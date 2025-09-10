const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');  



// Load environment variables
dotenv.config();

// Initialize app
const app = express();

app.use(bodyParser.json());

// Middleware
app.use(cors());
app.use(express.json()); // for parsing application/json

// Database connection
mongoose 
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
const adminAuthRoutes = require('./routes/AdminRoute');
const studentAuthRoutes = require('./routes/StudentRoute');
const testSeriesRoutes = require('./routes/TestSeriesRoute');
const questionRoutes = require('./routes/QuestionRoute'); 
const studentTestRoutes = require('./routes/StudentTestRoute');

// Use Routes 
app.use('/api/admin', adminAuthRoutes);
app.use('/api/student', studentAuthRoutes);
app.use('/api/test-series', testSeriesRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/student-tests', studentTestRoutes);
// Health check
app.get('/', (req, res) => {
  res.send('🚀 Test Series API is running');
});  

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🌐 Server running on http://localhost:${PORT}`));
