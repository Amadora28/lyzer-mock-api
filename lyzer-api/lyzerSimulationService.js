function chooseCarrier(country) {
if (country === 'PT') {
return {
carrier: 'CTT Expresso',
service: 'Entrega Nacional 24h',
cost: 4.95
};
}
  if (['ES', 'FR', 'DE', 'IT'].includes(country)) {
    return {
      carrier: 'DHL Parcel Europe',
      service: 'Entrega Europeia',
      cost: 9.95
    };
  }
  return {
    carrier: 'UPS Worldwide',
    service: 'International Standard',
    cost: 19.95
  };
}
function createLyzerOrder(payload) {
  const hasErrorSku = payload.items?.some((item) => item.sku === 'ERROR-SKU');
  if (hasErrorSku) {
    const error = new Error('Simulated Lyzer API error for ERROR-SKU');
    error.statusCode = 500;
    throw error;
  }
  const incrementId = payload.magento_increment_id || Date.now();
  const lyzerOrderId = `LYZ-${incrementId}`;
  const country = payload.shipping_address?.country_id || 'PT';
  const logistics = chooseCarrier(country);
  const baseUrl = process.env.APP_BASE_URL || `http://127.0.0.1:${process.env.PORT || 3000}`;
  tracking_url: `${baseUrl}/lyzer/tracking/${lyzerOrderId}`
  return {
    success: true,
    mode: 'simulation',
    lyzer_order_id: lyzerOrderId,
    status: 'created',
    carrier: logistics.carrier,
    service: logistics.service,
    tracking_number: `TRK-${incrementId}`,
    tracking_url: `${baseUrl}/lyzer/tracking/${lyzerOrderId}`,
    estimated_delivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10),
    cost: {
      currency: payload.currency || 'EUR',
      amount: logistics.cost
    },
    events: [
      {
        status: 'created',
        message: 'Pedido recebido pela Lyzer simulada',
        date: new Date().toISOString()
      },
      {
        status: 'label_generated',
        message: 'Etiqueta de transporte simulada criada',
        date: new Date().toISOString()
      }
    ],
received_payload: payload
};
}
module.exports = {
createLyzerOrder
};