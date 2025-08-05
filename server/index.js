const express = require('express');
const path = require('path');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Correct way to serve static files from the 'client' directory
// The browser's root ('/') will now map directly to 'C:\Users\HP\Desktop\intern-dashboard\client'
app.use(express.static(path.join(__dirname, '../client')));

// The API routes
app.use('/api', apiRoutes);

// Optional: A catch-all route to serve a single entry point (e.g., dashboard.html)
// This is not needed if your links are correct, but can be useful
// to make sure your app works.
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/public/dashboard.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});