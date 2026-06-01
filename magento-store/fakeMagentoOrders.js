function createFakeMagentoOrder(formData) {
  return {
    entity_id: Number(formData.magento_order_id),
    increment_id: formData.magento_increment_id,
    state: 'processing',
    status: 'processing',
    currency: formData.currency || 'EUR',
    customer: {
      name: formData.customer_name,
      email: formData.customer_email
    },
    shipping_address: {
      firstname: formData.customer_name,
      street: 'Rua de Teste 123',
      city: 'Lisboa',
      postcode: '1000-001',
      country_id: formData.country_id,
      telephone: '+351 900 000 000'
    },
    billing_address: {
      firstname: formData.customer_name,
      street: 'Rua de Teste 123',
      city: 'Lisboa',
      postcode: '1000-001',
      country_id: formData.country_id,
      telephone: '+351 900 000 000'
    },
    items: [
      {
        sku: formData.sku,
        name: formData.product_name,
        qty_ordered: Number(formData.qty),
        price: Number(formData.price)
}
],
payment: {
method: 'checkmo',
title: 'Check / Money order'
},
created_at: new Date().toISOString()
};
}
module.exports = {
createFakeMagentoOrder
};