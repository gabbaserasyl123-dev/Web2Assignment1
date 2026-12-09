const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h1>BMI Calculator</h1>
        <form method="POST" action="/calculate-bmi">
            <input type="number" name="weight" placeholder="Weight (kg)" step="0.01" required>
            <input type="number" name="height" placeholder="Height (m)" step="0.01" required>
            <button type="submit">Calculate</button>
        </form>
    `);
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        return res.status(400).send(`
            <h1>Error</h1>
            <p>Weight and height must be numbers greater than zero.</p>
            <a href="/">Back</a>
        `);
    }

    const bmi = weight / (height * height);

    let category;
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    res.send(`
        <h1>Result</h1>
        <p>Your BMI: ${bmi.toFixed(1)}</p>
        <p>Category: ${category}</p>
        <a href="/">Back</a>
    `);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});