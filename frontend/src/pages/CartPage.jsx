import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&q=80';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={48} className="mx-auto text-gray-200 mb-6" />
          <h2 className="font-display text-3xl font-bold mb-3">Your cart is empty</h2>
          <p className="text-gray-400 text-sm mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Your</p>
            <h1 className="font-display text-4xl font-bold">Cart ({cart.length})</h1>
          </div>
          <button onClick={clearCart} className="text-xs tracking-widest uppercase text-gray-400 hover:text-black transition-colors">
            Clear All
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item._id} className="flex gap-4 border-b border-gray-100 pb-6">
                <Link to={`/product/${item._id}`} className="flex-shrink-0">
                  <img
                    src={item.images?.[0]?.url || PLACEHOLDER}
                    alt={item.name}
                    className="w-24 h-32 object-cover bg-accent"
                    onError={(e) => { e.target.src = PLACEHOLDER; }}
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 tracking-widest uppercase">{item.brand}</p>
                  <h3 className="text-sm font-medium mt-1 truncate">{item.name}</h3>
                  {item.size && item.size !== 'N/A' && (
                    <p className="text-xs text-gray-400 mt-1">Size: {item.size}</p>
                  )}
                  <p className="text-sm font-medium mt-2">₹{item.price.toLocaleString()}</p>

                  <div className="flex items-center gap-3 mt-4">
                    <div className="flex items-center border border-gray-200">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 py-1 text-sm min-w-[2rem] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-gray-300 hover:text-red-400 transition-colors"
                      aria-label="Remove"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="border border-gray-100 p-6 sticky top-24">
              <h3 className="text-xs tracking-widest uppercase font-medium mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6">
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
                <p className="text-xs text-gray-400 mt-2">Shipping calculated at checkout</p>
              </div>
              <Link to="/checkout" className="btn-primary w-full text-center flex items-center justify-center gap-2">
                Checkout <ArrowRight size={14} />
              </Link>
              <Link to="/shop" className="block text-center text-xs tracking-widest uppercase text-gray-400 hover:text-black mt-4 transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
