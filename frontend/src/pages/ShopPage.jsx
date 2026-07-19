import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import api from '../utils/api';

const CATEGORIES = ['shirts', 't-shirts', 'hoodies', 'jackets', 'jeans', 'pants', 'shoes', 'caps', 'bracelets', 'watches', 'accessories'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', 'N/A'];
const AVAILABILITY = ['In Stock', 'Low Stock', 'Out Of Stock', 'Sold'];

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const currentPage = Number(searchParams.get('page') || 1);
  const category = searchParams.get('category') || '';
  const availability = searchParams.get('availability') || '';
  const size = searchParams.get('size') || '';
  const sort = searchParams.get('sort') || 'newest';
  const search = searchParams.get('search') || '';

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category) params.set('category', category);
      if (availability) params.set('availability', availability);
      if (size) params.set('size', size);
      if (sort) params.set('sort', sort);
      if (search) params.set('search', search);
      params.set('page', currentPage);
      params.set('limit', 12);

      const { data } = await api.get(`/products?${params}`);
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const setFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.set('page', '1');
    setSearchParams(params);
  };

  const clearAll = () => setSearchParams({});

  const hasFilters = category || availability || size || search;

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Explore</p>
          <h1 className="font-display text-4xl font-bold capitalize">
            {category ? category : 'All Products'}
          </h1>
          {total > 0 && <p className="text-sm text-gray-400 mt-2">{total} items found</p>}
        </div>

        {/* Search bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search products, brands..."
            value={search}
            onChange={(e) => setFilter('search', e.target.value)}
            className="input-field max-w-md"
          />
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters — desktop */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              {hasFilters && (
                <button onClick={clearAll} className="flex items-center gap-2 text-xs tracking-widest uppercase text-gray-500 hover:text-black">
                  <X size={12} /> Clear All
                </button>
              )}

              {/* Category */}
              <div>
                <h4 className="text-xs tracking-widest uppercase font-medium mb-4">Category</h4>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilter('category', cat === category ? '' : cat)}
                      className={`block text-sm capitalize w-full text-left py-1 transition-colors ${
                        category === cat ? 'text-black font-medium' : 'text-gray-400 hover:text-black'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <h4 className="text-xs tracking-widest uppercase font-medium mb-4">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilter('size', s === size ? '' : s)}
                      className={`border text-xs px-2 py-1 transition-colors ${
                        size === s ? 'bg-black text-white border-black' : 'border-gray-200 text-gray-600 hover:border-black'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div>
                <h4 className="text-xs tracking-widest uppercase font-medium mb-4">Availability</h4>
                <div className="space-y-2">
                  {AVAILABILITY.map((a) => (
                    <button
                      key={a}
                      onClick={() => setFilter('availability', a === availability ? '' : a)}
                      className={`block text-sm w-full text-left py-1 transition-colors ${
                        availability === a ? 'text-black font-medium' : 'text-gray-400 hover:text-black'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center gap-2 text-xs tracking-widest uppercase"
              >
                <SlidersHorizontal size={14} /> Filters
              </button>

              <div className="ml-auto flex items-center gap-2">
                <span className="text-xs text-gray-400 tracking-widest uppercase">Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => setFilter('sort', e.target.value)}
                  className="text-xs tracking-widest uppercase border-none outline-none bg-transparent font-medium cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Mobile filter panel */}
            {showFilters && (
              <div className="md:hidden border border-gray-100 p-4 mb-6 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilter('category', cat === category ? '' : cat)}
                      className={`text-xs capitalize px-3 py-1 border transition-colors ${
                        category === cat ? 'bg-black text-white border-black' : 'border-gray-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilter('size', s === size ? '' : s)}
                      className={`text-xs px-2 py-1 border transition-colors ${
                        size === s ? 'bg-black text-white border-black' : 'border-gray-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-100 aspect-[3/4]" />
                    <div className="mt-3 h-3 bg-gray-100 rounded w-2/3" />
                    <div className="mt-2 h-3 bg-gray-100 rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {products.map((p) => <ProductCard key={p._id} product={p} />)}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div className="flex justify-center gap-2 mt-12">
                    {[...Array(pages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setFilter('page', i + 1)}
                        className={`w-9 h-9 text-sm transition-colors ${
                          currentPage === i + 1 ? 'bg-black text-white' : 'border border-gray-200 hover:border-black'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-24">
                <p className="font-display text-2xl text-gray-300 mb-3">No items found</p>
                <p className="text-sm text-gray-400">Try adjusting your filters</p>
                {hasFilters && (
                  <button onClick={clearAll} className="btn-outline mt-6">
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
