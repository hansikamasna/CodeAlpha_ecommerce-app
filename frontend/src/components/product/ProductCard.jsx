import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80';

const availabilityStyles = {
  'In Stock': 'text-green-600',
  'Low Stock': 'text-amber-600',
  'Out Of Stock': 'text-red-500',
  'Sold': 'text-gray-400',
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const isUnavailable = product.availability === 'Out Of Stock' || product.availability === 'Sold';
  const imageUrl = product.images?.[0]?.url || PLACEHOLDER;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isUnavailable) return;
    addToCart(product);
    toast.success('Added to cart');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error('Please login to save items');
      return;
    }
    try {
      await api.post(`/users/saved/${product._id}`);
      toast.success('Saved!');
    } catch {
      toast.error('Failed to save');
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="product-card block">
      <div className="product-card-img relative">
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />

        {/* Availability badge */}
        {isUnavailable && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-xs tracking-widest uppercase font-medium text-gray-600 bg-white px-3 py-1">
              {product.availability}
            </span>
          </div>
        )}

        {/* Action buttons on hover */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={isUnavailable}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs tracking-widest uppercase font-medium transition-colors ${
              isUnavailable
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-black text-white hover:bg-hover'
            }`}
          >
            <ShoppingBag size={14} />
            {isUnavailable ? 'Unavailable' : 'Add to Cart'}
          </button>
          <button
            onClick={handleSave}
            className="bg-white text-black p-2.5 hover:bg-gray-100 transition-colors"
            aria-label="Save"
          >
            <Heart size={14} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3 space-y-1">
        <p className="text-xs text-gray-400 tracking-widest uppercase">{product.brand}</p>
        <h3 className="text-sm font-medium text-black truncate">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">₹{product.price.toLocaleString()}</span>
          <span className={`text-xs ${availabilityStyles[product.availability]}`}>
            {product.availability}
          </span>
        </div>
        {product.size && product.size !== 'N/A' && (
          <p className="text-xs text-gray-400">{product.size} · {product.condition}</p>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
