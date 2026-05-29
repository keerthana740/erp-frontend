import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { createPaymentIntent, confirmPayment, getPublishableKey } from '../services/paymentService';

const PaymentForm = ({ amount, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [storageWarning, setStorageWarning] = useState(null);

  // Check for storage access issues on mount
  useEffect(() => {
    const checkStorageAccess = () => {
      try {
        // Test if localStorage is accessible
        const testKey = '__storage_test__';
        localStorage.setItem(testKey, testKey);
        localStorage.removeItem(testKey);
        setStorageWarning(null);
      } catch (e) {
        // Storage is blocked (common with Tracking Prevention)
        setStorageWarning('Storage access is blocked. Please disable Tracking Prevention or allow storage for this site to save payment information.');
        console.warn('Storage access blocked:', e.message);
      }
    };

    checkStorageAccess();
  }, []);

  // Check if running on HTTPS in production
  useEffect(() => {
    const isProduction = import.meta.env.MODE === 'production';
    const isHttps = window.location.protocol === 'https:';
    
    if (isProduction && !isHttps) {
      console.warn('Warning: Stripe.js requires HTTPS in production. Live integrations must use HTTPS.');
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      setError('Payment system is not ready. Please refresh the page.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Create payment intent
      const { clientSecret } = await createPaymentIntent(amount);

      // Confirm payment
      const cardElement = elements.getElement(CardElement);
      
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (stripeError) {
        setError(stripeError.message);
        onError(stripeError.message);
      } else if (paymentIntent.status === 'succeeded') {
        // Confirm with backend
        await confirmPayment(paymentIntent.id);
        onSuccess(paymentIntent);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.msg || err.message || 'Payment failed';
      setError(errorMessage);
      onError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      {storageWarning && (
        <div style={styles.warning}>
          ⚠️ {storageWarning}
        </div>
      )}
      
      <div style={styles.cardElement}>
        <CardElement options={cardElementOptions} />
      </div>
      
      {error && <div style={styles.error}>{error}</div>}
      
      <button
        type="submit"
        disabled={!stripe || loading}
        style={{
          ...styles.button,
          opacity: loading ? 0.7 : 1,
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
      </button>
    </form>
  );
};

// Wrapper component that fetches Stripe publishable key from backend
const PaymentFormWithStripe = ({ ...props }) => {
  const [stripePromise, setStripePromise] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initStripe = async () => {
      try {
        // Fetch publishable key from backend
        const { publishableKey } = await getPublishableKey();
        
        if (!publishableKey) {
          throw new Error('No publishable key received from server');
        }
        
        // Initialize Stripe with the fetched key
        const stripe = loadStripe(publishableKey);
        setStripePromise(stripe);
      } catch (err) {
        console.error('Error initializing Stripe:', err);
        setError('Failed to initialize payment system. Please refresh the page.');
      } finally {
        setIsLoading(false);
      }
    };

    initStripe();
  }, []);

  if (isLoading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}></div>
        <p>Loading payment system...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.error}>
        {error}
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <PaymentForm {...props} />
    </Elements>
  );
};

const styles = {
  form: {
    width: '100%',
    maxWidth: '400px',
  },
  cardElement: {
    padding: '12px',
    border: '1px solid #e0e0e0',
    borderRadius: '4px',
    marginBottom: '16px',
    backgroundColor: '#fff',
  },
  error: {
    color: '#c62828',
    fontSize: '14px',
    marginBottom: '12px',
    padding: '10px',
    backgroundColor: '#ffebee',
    borderRadius: '4px',
  },
  warning: {
    color: '#f57c00',
    fontSize: '13px',
    marginBottom: '12px',
    padding: '10px',
    backgroundColor: '#fff3e0',
    borderRadius: '4px',
    border: '1px solid #ffb74d',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  spinner: {
    width: '40px',
    height: '40px',
    margin: '0 auto 16px',
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #4CAF50',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  button: {
    width: '100%',
    padding: '12px 24px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '600',
    transition: 'background-color 0.2s',
  },
};

export default PaymentFormWithStripe;
