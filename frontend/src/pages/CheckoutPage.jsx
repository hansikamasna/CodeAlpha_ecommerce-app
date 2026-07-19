import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999';

const CheckoutPage = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    whatsapp: user?.whatsapp || '',
    email: user?.email || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return toast.error('Your cart is empty');

    setLoading(true);
    try {
      const items = cart.map((item) => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.images?.[0]?.url || '',
        size: item.size,
      }));

      const { data } = await api.post('/orders', {
        items,
        shippingAddress: form,
        totalAmount: cartTotal,
      });

      clearCart();
      navigate('/order-success', { state: { order: data.order, form } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Almost There</p>
          <h1 className="font-display text-4xl font-bold">Checkout</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Form */}
            <div className="md:col-span-2 space-y-5">
              <h3 className="text-xs tracking-widest uppercase font-medium">Shipping Details</h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Full Name *</label>
                  <input name="fullName" value={form.fullName} onChange={onChange} required className="input-field" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">WhatsApp Number *</label>
                  <input name="whatsapp" value={form.whatsapp} onChange={onChange} required className="input-field" placeholder="10-digit number" />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Email *</label>
                <input name="email" type="email" value={form.email} onChange={onChange} required className="input-field" placeholder="your@email.com" />
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Address *</label>
                <input name="address" value={form.address} onChange={onChange} required className="input-field" placeholder="House no, Street, Area" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">City *</label>
                  <input name="city" value={form.city} onChange={onChange} required className="input-field" placeholder="City" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">State *</label>
                  <input name="state" value={form.state} onChange={onChange} required className="input-field" placeholder="State" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Pincode *</label>
                  <input name="pincode" value={form.pincode} onChange={onChange} required className="input-field" placeholder="500001" maxLength={6} />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="border border-gray-100 p-6 sticky top-24">
                <h3 className="text-xs tracking-widest uppercase font-medium mb-6">Order Summary</h3>
                <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item._id} className="flex justify-between text-sm">
                      <span className="text-gray-500 truncate pr-2">{item.name} ×{item.quantity}</span>
                      <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4 mb-6">
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">+ Shipping (confirmed via WhatsApp)</p>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full text-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>
                <p className="text-xs text-gray-400 text-center mt-3 leading-relaxed">
                  Your order will be confirmed via WhatsApp
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
