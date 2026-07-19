import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, ArrowLeft, Tag, Package, Award } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80';

const conditionColor = { 'Like New': 'text-green-600', 'Excellent': 'text-blue-600', 'Good': 'text-amber-600', 'Fair': 'text-gray-500' };
const availabilityColor = { 'In Stock': 'text-green-600', 'Low Stock': 'text-amber-600', 'Out Of Stock': 'text-red-500', 'Sold': 'text-gray-400' };

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.product);
      setSimilar(data.similar);
    } catch {
      toast.error('Product not found');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product || isUnavailable) return;
    addToCart(product);
    toast.success('Added to cart!');
  };

  const handleSave = async () => {
    if (!user) { toast.error('Please login to save items'); return; }
    try {
      await api.post(`/users/saved/${id}`);
      toast.success('Saved to wishlist!');
    } catch { toast.error('Failed to save'); }
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid md:grid-cols-2 gap-12 animate-pulse">
            <div className="bg-gray-100 aspect-[3/4]" />
            <div className="space-y-4 pt-8">
              <div className="h-4 bg-gray-100 rounded w-1/4" />
              <div className="h-8 bg-gray-100 rounded w-3/4" />
              <div className="h-6 bg-gray-100 rounded w-1/4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="pt-24 text-center py-20 text-gray-400">Product not found</div>;

  const isUnavailable = product.availability === 'Out Of Stock' || product.availability === 'Sold';
  const images = product.images?.length > 0 ? product.images : [{ url: PLACEHOLDER }];

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Back */}
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-gray-400 hover:text-black mb-8 transition-colors">
          <ArrowLeft size={12} /> Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] overflow-hidden bg-accent mb-4">
              <img
                src={images[activeImg]?.url || PLACEHOLDER}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = PLACEHOLDER; }}
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`aspect-square overflow-hidden border-2 transition-colors ${
                      activeImg === i ? 'border-black' : 'border-transparent'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">{product.brand} · {product.category}</p>
              <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight">{product.name}</h1>
              <p className="text-2xl font-medium mt-4">₹{product.price.toLocaleString()}</p>
            </div>

            {/* Tags row */}
            <div className="flex flex-wrap gap-3">
              <span className={`text-xs tracking-widest uppercase font-medium ${availabilityColor[product.availability]}`}>
                ● {product.availability}
              </span>
              <span className="text-xs text-gray-300">|</span>
              <span className={`text-xs tracking-widest uppercase font-medium ${conditionColor[product.condition]}`}>
                {product.condition}
              </span>
              {product.size && product.size !== 'N/A' && (
                <>
                  <span className="text-xs text-gray-300">|</span>
                  <span className="text-xs tracking-widest uppercase font-medium text-gray-500">Size {product.size}</span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

            {/* Info grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-b border-gray-100 py-6">
              {[
                { icon: Tag, label: 'Brand', value: product.brand },
                { icon: Award, label: 'Condition', value: product.condition },
                { icon: Package, label: 'Size', value: product.size || 'N/A' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="text-center">
                  <Icon size={16} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-xs text-gray-400 tracking-widest uppercase">{label}</p>
                  <p className="text-xs font-medium mt-1">{value}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isUnavailable}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs tracking-widest uppercase font-medium transition-colors ${
                  isUnavailable
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-black text-white hover:bg-hover'
                }`}
              >
                <ShoppingBag size={16} />
                {isUnavailable ? product.availability : 'Add to Cart'}
              </button>
              <button
                onClick={handleSave}
                className="border border-black p-4 hover:bg-black hover:text-white transition-colors"
                aria-label="Save item"
              >
                <Heart size={16} />
              </button>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              📦 Orders confirmed via WhatsApp · 48-hour dispatch · Thrift fashion with love from Hyderabad
            </p>
          </div>
        </div>

        {/* Similar Products */}
        {similar.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-bold mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {similar.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
