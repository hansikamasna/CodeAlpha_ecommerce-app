import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['shirts', 't-shirts', 'hoodies', 'jackets', 'jeans', 'pants', 'shoes', 'caps', 'bracelets', 'watches', 'accessories'];
const CONDITIONS = ['Like New', 'Excellent', 'Good', 'Fair'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', 'N/A'];
const AVAILABILITY = ['In Stock', 'Low Stock', 'Out Of Stock', 'Sold'];

const emptyForm = { name: '', price: '', description: '', category: 'shirts', size: 'Free Size', condition: 'Excellent', brand: '', availability: 'In Stock', isFeatured: false, isNewArrival: true };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [images, setImages] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products?limit=50');
      setProducts(data.products);
    } finally { setLoading(false); }
  };

  const openAdd = () => { setForm(emptyForm); setEditProduct(null); setImages([]); setShowModal(true); };
  const openEdit = (p) => { setForm({ name: p.name, price: p.price, description: p.description, category: p.category, size: p.size, condition: p.condition, brand: p.brand, availability: p.availability, isFeatured: p.isFeatured, isNewArrival: p.isNewArrival }); setEditProduct(p); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editProduct) {
        await api.put(`/products/${editProduct._id}`, form);
        toast.success('Product updated!');
      } else {
        const fd = new FormData();
        Object.entries(form).forEach(([k, v]) => fd.append(k, v));
        images.forEach((img) => fd.append('images', img));
        await api.post('/products', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Product added!');
      }
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Deleted');
      fetchProducts();
    } catch { toast.error('Delete failed'); }
  };

  const availColors = { 'In Stock': 'text-green-600', 'Low Stock': 'text-amber-600', 'Out Of Stock': 'text-red-500', 'Sold': 'text-gray-400' };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold">Products</h1>
          <p className="text-sm text-gray-400 mt-1">{products.length} items in inventory</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus size={14} /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-gray-100 animate-pulse rounded" />)}
        </div>
      ) : (
        <div className="bg-white border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Product', 'Category', 'Price', 'Availability', 'Featured', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs tracking-widest uppercase text-gray-400 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      {p.images?.[0]?.url && (
                        <img src={p.images[0].url} alt={p.name} className="w-10 h-12 object-cover bg-accent flex-shrink-0" />
                      )}
                      <div>
                        <p className="font-medium text-sm">{p.name}</p>
                        <p className="text-xs text-gray-400">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 capitalize text-xs text-gray-500">{p.category}</td>
                  <td className="px-5 py-3 font-medium">₹{p.price.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-medium ${availColors[p.availability]}`}>{p.availability}</span>
                  </td>
                  <td className="px-5 py-3 text-xs text-gray-400">{p.isFeatured ? '⭐ Yes' : '—'}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => handleDelete(p._id)} className="p-1.5 hover:bg-red-50 text-red-400 rounded transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="text-center py-16 text-gray-400 text-sm">No products yet. Add your first item!</div>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-display text-xl font-bold">{editProduct ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Product Name *</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Price (₹) *</label>
                  <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required min="0" className="input-field" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Brand</label>
                  <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Category *</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Size</label>
                  <select value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} className="input-field">
                    {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Condition *</label>
                  <select value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} className="input-field">
                    {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Availability</label>
                  <select value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} className="input-field">
                    {AVAILABILITY.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Description *</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3} className="input-field resize-none" />
              </div>
              {!editProduct && (
                <div>
                  <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Images (max 5)</label>
                  <input type="file" multiple accept="image/*" onChange={(e) => setImages([...e.target.files])} className="text-sm text-gray-500" />
                </div>
              )}
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
                  Featured
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={form.isNewArrival} onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })} />
                  New Arrival
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-50">
                  {saving ? 'Saving...' : (editProduct ? 'Update Product' : 'Add Product')}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminProducts;
