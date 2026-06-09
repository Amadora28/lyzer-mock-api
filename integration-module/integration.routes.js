const express = require('express');
const { createFakeMagentoOrder } = require('../magento-store/fakeMagentoOrders');
const { buildLyzerPayload } = require('./payloadBuilder');
const router = express.Router();
router.post('/send-order-to-lyzer', async (req, res) => {
try {
console.log('====================================');
console.log('[INTEGRATION MODULE] Received request from fake Magento store');
    console.log('====================================');
    /**
     * 1. Simular que a loja Magento criou uma encomenda.
     */
    const magentoOrder = createFakeMagentoOrder(req.body);
    console.log('[MAGENTO STORE] Fake Magento order:');
    console.log(JSON.stringify(magentoOrder, null, 2));
    /**
     * 2. O módulo de integração transforma a encomenda num payload Lyzer.
     */
    const lyzerPayload = buildLyzerPayload(magentoOrder);
    console.log('[INTEGRATION MODULE] Payload built for Lyzer:');
    console.log(JSON.stringify(lyzerPayload, null, 2));
    /**
     * 3. O módulo de integração chama a Lyzer API simulada.
     */
const baseUrl = process.env.APP_BASE_URL || `http://127.0.0.1:${process.env.PORT || 3000}`;

const baseUrl = process.env.APP_BASE_URL || `http://127.0.0.1:${process.env.PORT || 3000}`;
const lyzerResponse = await fetch(`${baseUrl}/lyzer/orders`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer mock-token'
  },
  body: JSON.stringify(lyzerPayload)
});
    /**
     * 4. O módulo devolveria estes dados ao Magento.
     * Nesta simulação, devolvemos ao browser para mostrar no ecrã.
     */
    res.status(lyzerResponse.status).json({
      success: lyzerResponse.ok,
      architecture: {
        magento_store: 'created fake Magento order',
        integration_module: 'built Lyzer payload and called Lyzer API',
        lyzer_api: 'returned logistics response'
      },
      magento_order: magentoOrder,
      lyzer_payload: lyzerPayload,
      lyzer_response: lyzerData
    });
  } catch (error) {
    console.error('[INTEGRATION MODULE] Error:', error);
    res.status(500).json({
      success: false,
      error: 'Integration module failed',
      detail: error.message
    });
  }
});

module.exports = router;
