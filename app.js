const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>BMI Calculator</h1>
        <form method="POST" action="/calculate-bmi">
            <input type="number" name="weight" placeholder="Weight (kg)" step="0.01" required>
            <input type="number" name="height" placeholder="Height (m or cm)" step="0.01" required>
            <button type="submit">Calculate</button>
        </form>
    `);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});