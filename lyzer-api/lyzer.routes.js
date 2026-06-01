const express = require('express');
const { createLyzerOrder } = require('./lyzerSimulationService');
const router = express.Router();
router.post('/orders', (req, res) => {
try {
console.log('====================================');
console.log('[LYZER API] Order received from integration module');
console.log('====================================');
console.log(JSON.stringify(req.body, null, 2));
const response = createLyzerOrder(req.body);
console.log('[LYZER API] Response created:');
console.log(JSON.stringify(response, null, 2));
res.status(201).json(response);
} catch (error) {
console.error('[LYZER API] Error:', error.message);
res.status(error.statusCode || 500).json({
success: false,
error: error.message
});
}
});
router.get('/tracking/:lyzerOrderId', (req, res) => {
const lyzerOrderId = req.params.lyzerOrderId;
res.send(`
<!DOCTYPE html>
<html lang="pt">
<head>
<title>Lyzer Mock Tracking</title>
  <meta charset="UTF-8" />
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f9fafb;
      padding: 40px;
      color: #111827;
    }
    .card {
      max-width: 700px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      padding: 30px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    }
    .status {
      display: inline-block;
      background: #dcfce7;
      color: #166534;
      padding: 8px 12px;
      border-radius: 999px;
      font-weight: bold;
    }
    a {
      color: #2563eb;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Lyzer Mock Tracking</h1>
    <p><strong>Order:</strong> ${lyzerOrderId}</p>
    <p><strong>Status:</strong> <span class="status">created</span></p>
    <p>Esta página pertence ao lado da Lyzer simulada.</p>
    <p><a href="/">Voltar à simulação</a></p>
  </div>
</body>
</html>
`);
});
module.exports = router;