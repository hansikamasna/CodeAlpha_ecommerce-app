import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Package, ChevronRight } from 'lucide-react';

const statusColors = {
  Pending: 'bg-yellow-50 text-yellow-700',
  Confirmed: 'bg-blue-50 text-blue-700',
  Packed: 'bg-purple-50 text-purple-700',
  Shipped: 'bg-indigo-50 text-indigo-700',
  Delivered: 'bg-green-50 text-green-700',
  Cancelled: 'bg-red-50 text-red-700',
};

export const ProfilePage = () => {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({ fullName: user?.fullName || '', whatsapp: user?.whatsapp || '' });
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.put('/users/profile', form);
      toast.success('Profile updated!');
    } catch { toast.error('Update failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Account</p>
          <h1 className="font-display text-4xl font-bold">My Profile</h1>
        </div>

        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Full Name</label>
            <input
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Email</label>
            <input value={user?.email || ''} disabled className="input-field bg-gray-50 text-gray-400 cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">WhatsApp Number</label>
            <input
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="flex gap-4 pt-2">
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <Link to="/orders" className="btn-outline">My Orders</Link>
          </div>
        </form>

        <div className="border-t border-gray-100 mt-10 pt-8">
          <button onClick={logout} className="text-xs tracking-widest uppercase text-gray-400 hover:text-black transition-colors">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my')
      .then(({ data }) => setOrders(data.orders))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="pt-24 max-w-3xl mx-auto px-4 space-y-4">
      {[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-gray-100 animate-pulse rounded" />)}
    </div>
  );

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-1">Track</p>
          <h1 className="font-display text-4xl font-bold">My Orders</h1>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package size={48} className="mx-auto text-gray-200 mb-4" strokeWidth={1.5} />
            <p className="font-display text-2xl text-gray-300 mb-3">No orders yet</p>
            <Link to="/shop" className="btn-primary mt-4 inline-block">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="border border-gray-100 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-400 tracking-widest uppercase mb-1">Order ID</p>
                    <p className="font-mono text-sm font-medium">{order.orderId}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 font-medium tracking-widest uppercase ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  {order.items.slice(0, 3).map((item, i) => (
                    <div key={i} className="w-12 h-16 bg-accent overflow-hidden flex-shrink-0">
                      {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <span className="text-xs text-gray-400">+{order.items.length - 3} more</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">₹{order.totalAmount.toLocaleString()}</p>
                  <span className="text-xs text-gray-400">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
