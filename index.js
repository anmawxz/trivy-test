const express = require('express');
const app = express();
const port = 3000;

// Intentionally hardcoded secret to trigger Trivy's Secret Scanning
const AWS_ACCESS_KEY_ID = "AKIAIOSFODNN7EXAMPLE";
const AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";

app.get('/', (req, res) => {
  res.send('Trivy Showcase Application is running!');
  console.log(`Using AWS Key: ${AWS_ACCESS_KEY_ID}`);
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
