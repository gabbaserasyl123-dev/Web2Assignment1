const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'HTML', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        return res.status(400).sendFile(path.join(__dirname, 'HTML', 'error.html'));
    }

    const bmi = weight / (height * height);

    let category;
    let cssClass;
    if (bmi < 18.5) {
        category = 'Underweight';
        cssClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        cssClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        cssClass = 'overweight';
    } else {
        category = 'Obese';
        cssClass = 'obese';
    }

    let html = fs.readFileSync(path.join(__dirname, 'HTML', 'results.html'), 'utf8');
    html = html.replace('{{bmi}}', bmi.toFixed(1));
    html = html.replace('{{category}}', category);
    html = html.replace('{{cssClass}}', cssClass);

    res.send(html);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});