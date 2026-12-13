const path = require('path');
const express = require('express');
const { validateAndCalculateBmi } = require('./utils/bmi');
const { renderPage } = require('./views/page');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.status(200).send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body || {};
  const check = validateAndCalculateBmi(weight, height);

  if (!check.ok) {
    return res.status(400).send(renderPage({ values: { weight, height }, error: check.error }));
  }

  return res.status(200).send(renderPage({ values: { weight, height }, result: check }));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});