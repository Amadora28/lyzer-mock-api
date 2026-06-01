function buildLyzerPayload(magentoOrder) {
  return {
    source: 'magento2-standalone-simulation',
    magento_order_id: magentoOrder.entity_id,
    magento_increment_id: magentoOrder.increment_id,
    magento_state: magentoOrder.state,
    magento_status: magentoOrder.status,
    currency: magentoOrder.currency,
    customer: {
      name: magentoOrder.customer.name,
      email: magentoOrder.customer.email
    },
    shipping_address: {
      firstname: magentoOrder.shipping_address.firstname,
      street: magentoOrder.shipping_address.street,
      city: magentoOrder.shipping_address.city,
      postcode: magentoOrder.shipping_address.postcode,
      country_id: magentoOrder.shipping_address.country_id,
      telephone: magentoOrder.shipping_address.telephone
    },
    billing_address: {
      firstname: magentoOrder.billing_address.firstname,
      street: magentoOrder.billing_address.street,
      city: magentoOrder.billing_address.city,
      postcode: magentoOrder.billing_address.postcode,
      country_id: magentoOrder.billing_address.country_id,
      telephone: magentoOrder.billing_address.telephone
    },
    items: magentoOrder.items.map((item) => {
      return {
        sku: item.sku,
        name: item.name,
        qty: item.qty_ordered,
        price: item.price
      };
    }),
    payment: {
      method: magentoOrder.payment.method,
      title: magentoOrder.payment.title
    },
    requested_at: new Date().toISOString()
  };
}
module.exports = {
  buildLyzerPayload
};