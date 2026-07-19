import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle, MessageCircle } from 'lucide-react';

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999';

const OrderSuccessPage = () => {
  const { state } = useLocation();
  if (!state?.order) return <Navigate to="/" />;

  const { order } = state;

  const itemsText = order.items
    .map((item) => `• ${item.name} (×${item.quantity}) — ₹${(item.price * item.quantity).toLocaleString()}`)
    .join('\n');

  const waMessage = encodeURIComponent(
    `Hello RidRip,\nI would like to confirm my order.\n\nOrder ID: ${order.orderId}\n\nName: ${order.shippingAddress.fullName}\n\nItems:\n${itemsText}\n\nTotal: ₹${order.totalAmount.toLocaleString()}`
  );

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center py-20">
        <CheckCircle size={56} className="mx-auto text-black mb-6" strokeWidth={1.5} />
        <h1 className="font-display text-4xl font-bold mb-3">Order Placed!</h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-2">
          Your order has been received. Please confirm on WhatsApp to complete your purchase.
        </p>
        <div className="bg-accent p-4 my-6 text-left rounded">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-1">Order ID</p>
          <p className="font-medium font-mono text-sm">{order.orderId}</p>
        </div>

        <div className="space-y-3">
          <a
            href={`https://wa.me/${WHATSAPP}?text=${waMessage}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <MessageCircle size={16} />
            Continue on WhatsApp
          </a>
          <Link to="/orders" className="btn-outline w-full block">
            View My Orders
          </Link>
          <Link to="/shop" className="block text-xs tracking-widest uppercase text-gray-400 hover:text-black mt-2 transition-colors">
            Continue Shopping
          </Link>
        </div>

        <p className="text-xs text-gray-400 mt-8 leading-relaxed">
          We'll confirm your order and share dispatch details via WhatsApp within 24 hours.
        </p>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
