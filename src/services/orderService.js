import { CONFIG } from '../constants/config';
import { STORAGE_KEYS, getStoredJson, setStoredJson } from '../storage/storage';
import { formatPrice, generateOrderNumber } from '../utils/format';
import { normalizeIndianMobile } from '../utils/validation';
import { supabaseRequest } from './api';

/**
 * Generate RFC-4122 v4 UUID in pure JavaScript (compatible with Hermes / RN).
 */
function generateUuid() {
  const hex = '0123456789abcdef';
  const variant = '89ab';
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, char => {
    if (char === 'x') {
      return hex[Math.floor(Math.random() * 16)];
    }
    return variant[Math.floor(Math.random() * 4)];
  });
}

/**
 * Build the exact WhatsApp booking message used by https://www.shriva.store/.
 */
export function buildWhatsAppBookingMessage({
  customer = {},
  lines = [],
  orderNumber = '',
}) {
  const safeCustomer = customer || {};
  const normalizedMobile =
    normalizeIndianMobile(safeCustomer.mobile) ||
    String(safeCustomer.mobile || '').trim();

  const customerLines = [
    `• Name: ${String(safeCustomer.name || '').trim()}`,
    `• Mobile: ${normalizedMobile}`,
    `• Email: ${String(safeCustomer.email || '').trim()}`,
  ];

  if (String(safeCustomer.address || '').trim()) {
    customerLines.push(`• Address: ${String(safeCustomer.address).trim()}`);
  }
  if (String(safeCustomer.city || '').trim()) {
    customerLines.push(`• City: ${String(safeCustomer.city).trim()}`);
  }
  if (String(safeCustomer.state || '').trim()) {
    customerLines.push(`• State: ${String(safeCustomer.state).trim()}`);
  }
  if (String(safeCustomer.pincode || '').trim()) {
    customerLines.push(`• PIN Code: ${String(safeCustomer.pincode).trim()}`);
  }
  const note = String(safeCustomer.message || safeCustomer.note || '').trim();
  if (note) {
    customerLines.push(`• Additional Message: ${note}`);
  }

  const productBlocks = (lines || []).map((line, index) => {
    const unitPrice = Number(line?.product?.price) || 0;
    const qty = line?.quantity ?? 1;
    const lineSubtotal = unitPrice * qty;
    return [
      `${index + 1}. ${line?.product?.name || 'Jewellery Item'}`,
      `   • Product Code: ${line?.product?.code || '—'}`,
      `   • Quantity: ${qty}`,
      `   • Unit Price: ${formatPrice(unitPrice)}`,
      `   • Line Subtotal: ${formatPrice(lineSubtotal)}`,
    ].join('\n');
  });

  const totalPieces = (lines || []).reduce(
    (sum, line) => sum + (line?.quantity ?? 1),
    0,
  );
  const grandTotal = (lines || []).reduce(
    (sum, line) => sum + (Number(line?.product?.price) || 0) * (line?.quantity ?? 1),
    0,
  );

  return [
    '*SHRIVA JEWELS — NEW BOOKING REQUEST*',
    ...(orderNumber ? [`*Order Number:* ${orderNumber}`] : []),
    '',
    '*Customer Details*',
    ...customerLines,
    '',
    '*Requested Products*',
    productBlocks.length > 0 ? productBlocks.join('\n\n') : 'No items selected.',
    '',
    `*Total Pieces:* ${totalPieces}`,
    `*Grand Total:* ${formatPrice(grandTotal)}`,
  ].join('\n');
}

export function buildWhatsAppUrl(message, phone = CONFIG.whatsappNumber) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Save a real pending WhatsApp booking request to Supabase `orders` + `order_items`,
 * then persist the created booking record locally for the user's My Orders screen.
 */
export async function createBookingOrder({ customer = {}, lines = [] }) {
  const orderId = generateUuid();
  const orderNumber = generateOrderNumber();
  const normalizedPhone =
    normalizeIndianMobile(customer.mobile) || String(customer.mobile || '').trim();
  const totalAmount = (lines || []).reduce(
    (sum, line) => sum + (Number(line?.product?.price) || 0) * (line?.quantity ?? 1),
    0,
  );

  const orderPayload = {
    id: orderId,
    order_number: orderNumber,
    customer_name: String(customer.name || '').trim(),
    phone: normalizedPhone,
    email: String(customer.email || '').trim() || null,
    address: String(customer.address || '').trim() || null,
    city: String(customer.city || '').trim() || null,
    state: String(customer.state || '').trim() || null,
    pincode: String(customer.pincode || '').trim() || null,
    total_amount: totalAmount,
    order_status: 'pending',
    payment_status: 'pending',
    payment_method: 'whatsapp',
    customer_note: String(customer.message || customer.note || '').trim() || null,
  };

  await supabaseRequest('orders', {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify(orderPayload),
  });

  const orderItemsPayload = (lines || []).map(line => {
    const qty = line?.quantity ?? 1;
    const unitPrice = Number(line?.product?.price) || 0;
    return {
      order_id: orderId,
      product_id: line?.product?._uuid || null,
      product_name: line?.product?.name || 'Jewellery Item',
      sku: line?.product?.sku || line?.product?.code || null,
      quantity: qty,
      unit_price: unitPrice,
      subtotal: qty * unitPrice,
    };
  });

  if (orderItemsPayload.length > 0) {
    await supabaseRequest('order_items', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify(orderItemsPayload),
    });
  }

  const whatsappMessage = buildWhatsAppBookingMessage({
    customer,
    lines,
    orderNumber,
  });
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const localOrderRecord = {
    id: orderId,
    orderNumber,
    createdAt: new Date().toISOString(),
    orderStatus: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'whatsapp',
    totalAmount,
    customer: {
      name: orderPayload.customer_name,
      mobile: normalizedPhone,
      email: orderPayload.email || '',
      address: orderPayload.address || '',
      city: orderPayload.city || '',
      state: orderPayload.state || '',
      pincode: orderPayload.pincode || '',
      message: orderPayload.customer_note || '',
    },
    items: (lines || []).map(line => ({
      id: line?.id || line?.product?.id,
      productId: line?.product?._uuid || null,
      name: line?.product?.name || 'Jewellery Item',
      code: line?.product?.code || '',
      image: line?.product?.thumbnail || line?.product?.image || '',
      quantity: line?.quantity ?? 1,
      unitPrice: Number(line?.product?.price) || 0,
      subtotal: (Number(line?.product?.price) || 0) * (line?.quantity ?? 1),
    })),
    whatsappMessage,
    whatsappUrl,
  };

  const existing = await getSavedOrders();
  await setStoredJson(STORAGE_KEYS.ORDERS, [localOrderRecord, ...existing]);

  return localOrderRecord;
}

export async function getSavedOrders() {
  const orders = await getStoredJson(STORAGE_KEYS.ORDERS, []);
  return Array.isArray(orders) ? orders : [];
}
