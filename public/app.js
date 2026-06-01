const form = document.getElementById('orderForm');
const result = document.getElementById('result');
const magentoOrderOutput = document.getElementById('magentoOrderOutput');
const payloadOutput = document.getElementById('payloadOutput');
const lyzerOutput = document.getElementById('lyzerOutput');
form.addEventListener('submit', async function (event) {
event.preventDefault();
result.style.display = 'none';
const data = new FormData(form);
const formPayload = {
magento_order_id: data.get('magento_order_id'),
    magento_increment_id: data.get('magento_increment_id'),
    customer_name: data.get('customer_name'),
    customer_email: data.get('customer_email'),
    sku: data.get('sku'),
    product_name: data.get('product_name'),
    qty: data.get('qty'),
    price: data.get('price'),
    country_id: data.get('country_id'),
    currency: data.get('currency')
  };
  const response = await fetch('/integration/send-order-to-lyzer', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formPayload)
  });
  const json = await response.json();
  magentoOrderOutput.textContent = JSON.stringify(json.magento_order || {}, null, 2);
  payloadOutput.textContent = JSON.stringify(json.lyzer_payload || {}, null, 2);
  lyzerOutput.textContent = JSON.stringify(json.lyzer_response || json, null, 2);
  result.style.display = 'block';
  if (response.ok) {
    const lyzer = json.lyzer_response;
    result.className = 'result success';
    result.innerHTML = `
      <strong>Simulação concluída com sucesso.</strong><br>
      A loja Magento falsa criou a encomenda.<br>
      O módulo de integração criou o payload e chamou a Lyzer.<br>
      A Lyzer simulada devolveu o tracking.<br><br>
      <strong>ID Lyzer:</strong> ${lyzer.lyzer_order_id}<br>
      <strong>Transportadora:</strong> ${lyzer.carrier}<br>
      <strong>Serviço:</strong> ${lyzer.service}<br>
      <strong>Tracking:</strong> ${lyzer.tracking_number}<br><br>
<a href="${lyzer.tracking_url}" target="_blank">Abrir tracking Lyzer</a>
`;
} else {
result.className = 'result error';
result.innerHTML = `
<strong>Erro na simulação.</strong><br>
A Lyzer simulada devolveu erro.
`;
}
});