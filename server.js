const express = require('express');
const path = require('path');
const integrationRoutes = require('./integration-module/integration.routes');
const lyzerRoutes = require('./lyzer-api/lyzer.routes');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
/**
* Zona 1:
* Interface pública da simulação.
*
* Esta parte apenas serve ficheiros HTML, CSS e JavaScript.
*/
app.get('/health', (req, res) => {
res.json({
status: 'ok',
service: 'lyzer-separated-simulation',
architecture: 'magento-store + integration-module + lyzer-api'
});
});
/**
* Zona 2:
* Módulo de integração Magento ↔ Lyzer.
*/
app.use('/integration', integrationRoutes);
/**
* Zona 3:
* Lyzer API simulada.
*/
app.listen(port, '0.0.0.0', () => {
console.log('====================================');
console.log(`Simulation running on port ${port}`);
console.log('Architecture:');
console.log('1. Magento Store Fake -> /public + /magento-store');
console.log('2. Integration Module -> /integration');
console.log('3. Lyzer Mock API -> /lyzer');
console.log('====================================');
});