const express = require('express');
const app = express();
const port = 3000;

// Intentionally hardcoded secret to trigger Trivy's Secret Scanning
// We use a fake RSA private key pattern which Trivy reliably detects
const PRIVATE_KEY = `-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA3...fake...key...data...
-----END RSA PRIVATE KEY-----`;


app.get('/', (req, res) => {
  res.send('Trivy Showcase Application is running!');
  console.log(`Using AWS Key: ${AWS_ACCESS_KEY_ID}`);
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
