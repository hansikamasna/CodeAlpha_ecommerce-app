import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ALL_CATEGORIES = [
  { name: 'Shirts', slug: 'shirts', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80', desc: 'Formal, casual & everything in between' },
  { name: 'T-Shirts', slug: 't-shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', desc: 'Classic tees, graphic prints & more' },
  { name: 'Hoodies', slug: 'hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80', desc: 'Cozy, stylish & premium thrift finds' },
  { name: 'Jackets', slug: 'jackets', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', desc: 'Bomber, denim, leather & more' },
  { name: 'Jeans', slug: 'jeans', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80', desc: 'Slim, straight, wide — all cuts' },
  { name: 'Pants', slug: 'pants', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4283?w=600&q=80', desc: 'Cargo, formal, relaxed fits' },
  { name: 'Shoes', slug: 'shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', desc: 'Sneakers, boots, loafers & more' },
  { name: 'Caps', slug: 'caps', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80', desc: 'Snapbacks, beanies & headwear' },
  { name: 'Bracelets', slug: 'bracelets', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80', desc: 'Beaded, leather, chain & more' },
  { name: 'Watches', slug: 'watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', desc: 'Pre-loved timepieces' },
  { name: 'Accessories', slug: 'accessories', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80', desc: 'Bags, belts, scarves & more' },
];

const CategoriesPage = () => {
  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Browse</p>
          <h1 className="font-display text-5xl font-bold">All Categories</h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {ALL_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="group block"
            >
              <div className="overflow-hidden aspect-square bg-accent">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-sm">{cat.name}</h3>
                  <ArrowRight size={12} className="text-gray-300 group-hover:text-black transition-colors" />
                </div>
                <p className="text-xs text-gray-400 mt-1">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
