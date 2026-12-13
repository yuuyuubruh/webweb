function validateAndCalculateBmi(rawWeight, rawHeight) {
  const weight = Number(String(rawWeight ?? '').trim().replace(',', '.'));
  const height = Number(String(rawHeight ?? '').trim().replace(',', '.'));

  if (!Number.isFinite(weight) || weight <= 0) {
    return { ok: false, error: 'Weight must be a positive number greater than 0.' };
  }

  if (!Number.isFinite(height) || height <= 0) {
    return { ok: false, error: 'Height must be a positive number greater than 0 (in meters).' };
  }

  const bmi = Number((weight / (height * height)).toFixed(1));

  let category = 'Obese';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal weight';
  else if (bmi < 30) category = 'Overweight';

  return { ok: true, weight, height, bmi, category };
}

module.exports = { validateAndCalculateBmi };