import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from '../../services/axios';
import PaymentForm from '../../components/PaymentForm';
import { QRCodeSVG } from 'qrcode.react';
import { groceryProducts } from '../../data/groceryProducts';

const Billing = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState(groceryProducts);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/products');

      if (
        response.data &&
        Array.isArray(response.data) &&
        response.data.length > 5
      ) {
        const hasRequiredFields = response.data.every(
          (p) => p.name && typeof p.price === 'number' && (p.unit || p.category)
        );

        if (hasRequiredFields) {
          const enrichedProducts = response.data.map((p) => ({
            id: p._id || p.id,
            name: p.name,
            category: p.category || 'Groceries',
            price: typeof p.price === 'number' ? p.price : parseFloat(p.price),
            unit: p.unit || 'piece',
            stock: p.stock || 0,
            image: p.image || '📦',
          }));

          setProducts(enrichedProducts);
          return;
        }
      }

      setProducts(groceryProducts);
    } catch (error) {
      setProducts(groceryProducts);
    } finally {
      setLoading(false);
    }
  };

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category).filter(Boolean))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const term = searchTerm.toLowerCase();

    return products.filter((product) => {
      const name = (product?.name || '').toLowerCase();
      const matchesSearch = name.includes(term);
      const matchesCategory =
        selectedCategory === 'All' || product?.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(
      cartItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handleProceedToPayment = () => {
    if (cartItems.length === 0) {
      alert('Please add items to cart');
      return;
    }
    setShowPaymentModal(true);
  };

  const createOrder = async (payload) => {
    await axios.post('/api/orders', payload);
  };

  const handleCashPayment = async () => {
    if (cartItems.length === 0) {
      alert('Please add items to cart');
      return;
    }

    try {
      const orderItems = cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      await createOrder({
        items: orderItems,
        totalAmount: total,
        paymentMethod: 'cash',
        paymentStatus: 'paid',
      });

      alert('Order created successfully with Cash payment!');
      setCartItems([]);
    } catch (error) {
      alert('Error creating order: ' + (error.response?.data?.msg || 'Server error'));
    }
  };

  const handlePaymentSuccess = async (paymentIntent) => {
    try {
      const orderItems = cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      await createOrder({
        items: orderItems,
        totalAmount: total,
        paymentIntentId: paymentIntent.id,
        paymentMethod: 'card',
        paymentStatus: 'paid',
      });

      setShowPaymentModal(false);
      alert('Payment successful! Order created.');
      setCartItems([]);
    } catch (error) {
      alert('Error creating order: ' + (error.response?.data?.msg || 'Server error'));
    }
  };

  const handlePaymentError = (errorMessage) => {
    alert('Payment failed: ' + errorMessage);
  };

  const handleGooglePayPayment = () => {
    if (cartItems.length === 0) {
      alert('Please add items to cart');
      return;
    }
    setShowQRModal(true);
  };

  const confirmUPIPayment = async () => {
    try {
      const orderItems = cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      await createOrder({
        items: orderItems,
        totalAmount: total,
        paymentMethod: 'upi',
        paymentStatus: 'paid',
        upiId: 'keerthanasunil2004@okhdfcbank',
      });

      alert('Order created successfully with UPI payment!');
      setShowQRModal(false);
      setCartItems([]);
    } catch (error) {
      alert('Error creating order: ' + (error.response?.data?.msg || 'Server error'));
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 border-b border-green-100 bg-white shadow-sm">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 flex items-center gap-2">
          🛒 Start Billing
        </h1>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 lg:gap-6">
          {/* Products Section */}
          <div className="xl:col-span-3 space-y-4 sm:space-y-6">
            {/* Search */}
            <div>
              <input
                type="text"
                placeholder="🔍 Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-full border-2 border-green-100 focus:border-green-500 focus:outline-none text-sm sm:text-base bg-white shadow-sm transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-6 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-green-500 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 border-2 border-green-100 hover:border-green-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="flex items-center justify-center py-16 sm:py-24">
                <div className="text-center text-gray-500">
                  <div className="animate-spin inline-block w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full mb-4" />
                  <p className="text-sm sm:text-base">Loading products...</p>
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16 sm:py-24 bg-white rounded-2xl border-2 border-green-100">
                <p className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No products found</p>
                <p className="text-sm text-gray-500 mb-2">Total products loaded: {products.length}</p>
                <p className="text-sm text-gray-500 mb-2">Selected category: {selectedCategory}</p>
                <p className="text-sm text-gray-500">Search term: "{searchTerm}"</p>
              </div>
            ) : (
              <>
                <div className="text-xs text-gray-600 p-3 bg-gray-100 rounded-lg">
                  Showing {filteredProducts.length} of {products.length} products
                </div>

                {/* IMPORTANT: allow responsive grid, prevent card overflow */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
                  {filteredProducts.map((product) => (
                    <div
                      key={product._id ?? product.id ?? product.name}
                      className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-green-100 hover:border-green-300 cursor-pointer transform hover:scale-105"
                    >
                      <div className="text-2xl sm:text-3xl mb-2 text-center break-words">{product.image}</div>
                      <h3 className="font-semibold text-xs sm:text-sm text-gray-800 mb-2 line-clamp-2 min-h-[2rem]">
                        {product.name}
                      </h3>
                      <div className="text-sm sm:text-base font-bold text-green-600 mb-3">
                        ₹{product.price.toFixed(2)}/{product.unit}
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-3 rounded-full text-xs sm:text-sm transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Held Items Section */}
          <div className="xl:col-span-1 lg:col-span-1">
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border-2 border-green-100 lg:sticky lg:top-6 max-h-[70vh] lg:max-h-fit overflow-y-auto">
              {/* Hide emoji-only header/icons on small screens */}
              <div className="hidden sm:block" />
              <div className="flex items-center gap-2 text-lg sm:text-xl font-bold text-gray-800 mb-4 pb-4 border-b-2 border-green-100">
                <span>🛒</span> Held Items
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-12 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
                  <div className="text-3xl mb-2">📦</div>
                  <p className="text-gray-600 font-medium text-sm">No items added yet</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-48 sm:max-h-60 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg border border-green-200"
                      >
                        <div className="font-semibold text-sm text-gray-800 mb-2">{item.name}</div>
                        <div className="flex items-center gap-2 mb-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold hover:bg-green-600 transition-colors"
                          >
                            −
                          </button>
                          <span className="flex-1 text-center font-semibold text-gray-700 text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold hover:bg-green-600 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-green-600 text-sm">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 font-semibold text-xs"
                          >
                            ✕ Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-green-100 pt-4 mb-4 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal:</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Tax (5%):</span>
                      <span>₹{tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-gray-800 pt-2 border-t border-green-100">
                      <span>Total:</span>
                      <span className="text-green-600">₹{total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={() => setCartItems([])}
                      className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-full text-sm transition-all duration-200"
                    >
                      Clear Cart
                    </button>
                    <button
                      onClick={handleProceedToPayment}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-full text-sm transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      💳 Card
                    </button>
                    <button
                      onClick={handleCashPayment}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-full text-sm transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      💵 Cash
                    </button>
                    <button
                      onClick={handleGooglePayPayment}
                      className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-2 px-4 rounded-full text-sm transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <span className="font-bold">G</span> Pay / UPI
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">💳 Payment</h2>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6 p-4 bg-green-100 rounded-xl">
                <span className="font-semibold">Total Amount:</span>
                <span className="text-2xl font-bold text-green-600">₹{total.toFixed(2)}</span>
              </div>
              <PaymentForm amount={total} onSuccess={handlePaymentSuccess} onError={handlePaymentError} />
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">Scan to Pay</h2>
              <button
                onClick={() => setShowQRModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              >
                ✕
              </button>
            </div>
            <div className="p-6 flex flex-col items-center gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-lg">
                <QRCodeSVG
                  value={`upi://pay?pa=keerthanasunil2004@okhdfcbank&pn=Greenland%20Store&am=${total.toFixed(2)}&cu=INR&tn=Order%20Payment`}
                  size={200}
                />
              </div>
              <div className="w-full text-center">
                <p className="font-bold text-gray-800 mb-1">Total: ₹{total.toFixed(2)}</p>
                <p className="text-sm text-gray-600">UPI: keerthanasunil2004@okhdfcbank</p>
              </div>
              <div className="w-full bg-green-50 p-3 rounded-lg border border-green-200 text-xs text-green-700 text-center leading-relaxed">
                Scan using Google Pay or any UPI app
              </div>
              <button
                onClick={confirmUPIPayment}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-full text-sm transition-all duration-200"
              >
                ✅ Confirm after Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;

