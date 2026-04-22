const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Mariam Ahmed Soude - Junior DevOps Engineer',
    liveUrl: process.env.WEBSITE_HOSTNAME || 'localhost:3000'
  });
});

app.get('/projects', (req, res) => {
  res.render('projects');
});

app.get('/skills', (req, res) => {
  res.render('skills');
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio live at http://localhost:${PORT}`);
  console.log(`🌐 Azure: http://${process.env.WEBSITE_HOSTNAME}`);
});
