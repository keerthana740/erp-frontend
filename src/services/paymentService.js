import axios from './axios';

// Get Stripe publishable key
export const getPublishableKey = async () => {
  const response = await axios.get('/api/payment/publishable-key');
  return response.data;
};

// Create payment intent
export const createPaymentIntent = async (amount, currency = 'usd') => {
  const response = await axios.post('/api/payment/create-payment-intent', {
    amount,
    currency,
  });
  return response.data;
};

// Confirm payment
export const confirmPayment = async (paymentIntentId) => {
  const response = await axios.post('/api/payment/confirm-payment', {
    paymentIntentId,
  });
  return response.data;
};
