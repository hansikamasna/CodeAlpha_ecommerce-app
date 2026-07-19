import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Recycle, Shield, Truck, Star } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import api from '../utils/api';

const HERO_CATEGORIES = [
  { name: 'Shirts', slug: 'shirts', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80' },
  { name: 'Hoodies', slug: 'hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80' },
  { name: 'Jackets', slug: 'jackets', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80' },
  { name: 'Accessories', slug: 'accessories', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80' },
  { name: 'Shoes', slug: 'shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80' },
  { name: 'Jeans', slug: 'jeans', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80' },
];

const TESTIMONIALS = [
  { name: 'Priya S.', city: 'Hyderabad', text: 'Amazing quality at unbeatable prices. The curation is so good — feels like a real fashion store, not just thrift.' },
  { name: 'Arjun K.', city: 'Bangalore', text: 'Ordered a hoodie last week. Condition was excellent, exactly as described. WhatsApp ordering made it so easy!' },
  { name: 'Sneha M.', city: 'Mumbai', text: 'Love the minimal aesthetic and the variety. Found a barely-worn jacket for ₹499. Total steal.' },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [arrivals, setArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const [feat, arr] = await Promise.all([
          api.get('/products/featured'),
          api.get('/products/new-arrivals'),
        ]);
        setFeatured(feat.data.products);
        setArrivals(arr.data.products);
      } catch (err) {
        // Use empty arrays if API not connected
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="pt-16 min-h-screen flex items-center bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center py-20">
            <div className="animate-slide-up">
              <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-6">New Arrivals Weekly</p>
              <h1 className="font-display text-6xl md:text-8xl font-bold leading-none text-black mb-6">
                Thrift
                <br />
                <span className="italic font-normal">your</span>
                <br />
                story.
              </h1>
              <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-10">
                Curated pre-loved fashion. Each piece hand-picked for quality, condition, and style.
                Because the best wardrobes are built, not bought.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop" className="btn-primary">
                  Shop Now
                </Link>
                <Link to="/categories" className="btn-outline">
                  Browse Categories
                </Link>
              </div>
              <div className="mt-12 flex items-center gap-8">
                <div>
                  <p className="font-display text-3xl font-bold">500+</p>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">Items Listed</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <p className="font-display text-3xl font-bold">100%</p>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">Authentic</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div>
                  <p className="font-display text-3xl font-bold">48hr</p>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">Dispatch</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80"
                  alt="Fashion"
                  className="w-full h-72 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80"
                  alt="Fashion"
                  className="w-full h-72 object-cover mt-8"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-black text-white px-6 py-4">
                <p className="font-display text-lg italic">est. thrift. repeat.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Fresh Drops</p>
            <h2 className="font-display text-4xl font-bold">New Arrivals</h2>
          </div>
          <Link to="/shop?sort=newest" className="flex items-center gap-2 text-xs tracking-widest uppercase font-medium hover:gap-3 transition-all">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-100 aspect-[3/4] w-full" />
                <div className="mt-3 h-3 bg-gray-100 rounded w-2/3" />
                <div className="mt-2 h-3 bg-gray-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : arrivals.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {arrivals.slice(0, 4).map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <p className="text-sm tracking-widest uppercase">Products coming soon</p>
          </div>
        )}
      </section>

      {/* CATEGORIES GRID */}
      <section className="py-20 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Browse by</p>
            <h2 className="font-display text-4xl font-bold">Categories</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {HERO_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop?category=${cat.slug}`}
                className="relative group overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-end p-4">
                  <div>
                    <h3 className="text-white font-display text-xl font-bold">{cat.name}</h3>
                    <p className="text-white/70 text-xs tracking-widest uppercase mt-1 flex items-center gap-1">
                      Shop Now <ArrowRight size={10} />
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Hand-Picked</p>
            <h2 className="font-display text-4xl font-bold">Featured Pieces</h2>
          </div>
          <Link to="/shop?featured=true" className="flex items-center gap-2 text-xs tracking-widest uppercase font-medium hover:gap-3 transition-all">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-100 aspect-[3/4]" />
                <div className="mt-3 h-3 bg-gray-100 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.slice(0, 4).map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <p className="text-sm tracking-widest uppercase">Check back soon for featured items</p>
          </div>
        )}
      </section>

      {/* WHY RIDRIP */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Our Promise</p>
            <h2 className="font-display text-4xl font-bold">Why RidRip?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: 'Quality Assured', desc: 'Every piece is inspected and graded — Like New, Excellent, Good, or Fair — so you know exactly what you\'re getting.' },
              { icon: Recycle, title: 'Circular Fashion', desc: 'Give great clothes a second life. Reduce waste, build a better wardrobe, and feel good about every purchase.' },
              { icon: Truck, title: 'Direct & Personal', desc: 'No middlemen. WhatsApp us directly and we\'ll keep you updated every step of the way.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-12 h-12 border border-gray-700 flex items-center justify-center mx-auto mb-6">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Happy Customers</p>
          <h2 className="font-display text-4xl font-bold">What They Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="border border-gray-100 p-8">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="black" />)}
              </div>
              <p className="text-sm leading-relaxed text-gray-600 mb-6">"{t.text}"</p>
              <div>
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-gray-400">{t.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
