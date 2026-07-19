import { useEffect, useState } from 'react';
import { Package, ShoppingBag, Users, AlertTriangle } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import api from '../../utils/api';

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Packed: 'bg-purple-100 text-purple-800',
  Shipped: 'bg-indigo-100 text-indigo-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
};

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(({ data }) => setData(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = data ? [
    { label: 'Total Products', value: data.stats.totalProducts, icon: Package },
    { label: 'Total Orders', value: data.stats.totalOrders, icon: ShoppingBag },
    { label: 'Total Users', value: data.stats.totalUsers, icon: Users },
    { label: 'Out of Stock', value: data.stats.outOfStock, icon: AlertTriangle, alert: true },
  ] : [];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">Welcome back to RidRip Admin</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-gray-100 animate-pulse rounded" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statCards.map(({ label, value, icon: Icon, alert }) => (
            <div key={label} className={`bg-white border p-5 ${alert && value > 0 ? 'border-red-200' : 'border-gray-100'}`}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-widest uppercase text-gray-400">{label}</p>
                <Icon size={16} className={alert && value > 0 ? 'text-red-400' : 'text-gray-300'} />
              </div>
              <p className="font-display text-3xl font-bold">{value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Recent Orders */}
      {data?.recentOrders?.length > 0 && (
        <div className="bg-white border border-gray-100">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-sm font-medium tracking-widest uppercase">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-5 py-3 text-xs tracking-widest uppercase text-gray-400 font-medium">Order ID</th>
                  <th className="text-left px-5 py-3 text-xs tracking-widest uppercase text-gray-400 font-medium">Customer</th>
                  <th className="text-left px-5 py-3 text-xs tracking-widest uppercase text-gray-400 font-medium">Amount</th>
                  <th className="text-left px-5 py-3 text-xs tracking-widest uppercase text-gray-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-5 py-3 font-mono text-xs">{order.orderId}</td>
                    <td className="px-5 py-3">{order.user?.fullName || order.shippingAddress?.fullName}</td>
                    <td className="px-5 py-3">₹{order.totalAmount.toLocaleString()}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-1 font-medium ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminDashboard;
