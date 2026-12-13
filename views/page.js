function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderPage({ values = {}, result = null, error = null } = {}) {
  const weight = escapeHtml(values.weight ?? '');
  const height = escapeHtml(values.height ?? '');

  const errorHtml = error
    ? `<div class="alert error">${escapeHtml(error)}</div>`
    : '';

  const resultHtml = result
    ? `
      <div class="result">
        <h2>BMI: ${escapeHtml(result.bmi)}</h2>
        <p>Category: <strong>${escapeHtml(result.category)}</strong></p>
        <p>Weight: ${escapeHtml(result.weight)} kg | Height: ${escapeHtml(result.height)} m</p>
      </div>
    `
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    ${errorHtml}
    <form action="/calculate-bmi" method="POST">
      <label for="weight">Weight (kg)</label>
      <input id="weight" name="weight" type="number" step="any" value="${weight}" required />

      <label for="height">Height (m)</label>
      <input id="height" name="height" type="number" step="any" value="${height}" required />

      <button type="submit">Calculate BMI</button>
    </form>
    ${resultHtml}
  </main>
</body>
</html>`;
}

module.exports = { renderPage };