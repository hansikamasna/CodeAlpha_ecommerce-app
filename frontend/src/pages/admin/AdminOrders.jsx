import { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const STATUSES = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];
const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Packed: 'bg-purple-100 text-purple-800',
  Shipped: 'bg-indigo-100 text-indigo-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [search, statusFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (statusFilter) params.set('status', statusFilter);
      const { data } = await api.get(`/admin/orders?${params}`);
      setOrders(data.orders);
    } finally { setLoading(false); }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}`, { status });
      toast.success('Status updated');
      fetchOrders();
    } catch { toast.error('Failed to update'); }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold">Orders</h1>
        <p className="text-sm text-gray-400 mt-1">Manage and update order statuses</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          placeholder="Search by Order ID, name, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-xs"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field w-auto"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-gray-100 animate-pulse" />)}
        </div>
      ) : (
        <div className="space-y-3">
          {orders.length === 0 ? (
            <div className="text-center py-16 text-gray-400 bg-white border border-gray-100">No orders found</div>
          ) : orders.map((order) => (
            <div key={order._id} className="bg-white border border-gray-100">
              <div
                className="flex flex-wrap items-center justify-between p-5 cursor-pointer hover:bg-gray-50"
                onClick={() => setExpanded(expanded === order._id ? null : order._id)}
              >
                <div className="flex items-center gap-6">
                  <div>
                    <p className="font-mono text-xs text-gray-400">{order.orderId}</p>
                    <p className="font-medium text-sm mt-0.5">{order.shippingAddress?.fullName}</p>
                    <p className="text-xs text-gray-400">{order.shippingAddress?.whatsapp}</p>
                  </div>
                  <div className="text-sm font-medium">₹{order.totalAmount?.toLocaleString()}</div>
                  <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 font-medium ${statusColors[order.status]}`}>{order.status}</span>
                  <select
                    value={order.status}
                    onChange={(e) => { e.stopPropagation(); updateStatus(order._id, e.target.value); }}
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs border border-gray-200 px-2 py-1 outline-none"
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Expanded */}
              {expanded === order._id && (
                <div className="border-t border-gray-100 p-5">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs tracking-widest uppercase text-gray-400 mb-3">Items</p>
                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-gray-600">{item.name} ×{item.quantity}</span>
                            <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs tracking-widest uppercase text-gray-400 mb-3">Shipping Address</p>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>{order.shippingAddress?.address}</p>
                        <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</p>
                        <p className="text-xs text-gray-400 mt-2">{order.shippingAddress?.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOrders;
