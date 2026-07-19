import { Link } from 'react-router-dom';
import { Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const categories = ['Shirts', 'T-Shirts', 'Hoodies', 'Jackets', 'Jeans', 'Shoes', 'Accessories'];

  return (
    <footer className="bg-black text-white mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-display text-3xl font-bold tracking-tighter mb-4">RIDRIP</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              est. thrift. repeat. — Premium curated thrift fashion for the style-conscious.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="mailto:hello@ridrip.in" className="text-gray-400 hover:text-white transition-colors" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-medium mb-6">Shop</h4>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${cat.toLowerCase()}`}
                    className="text-gray-400 text-sm hover:text-white transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-medium mb-6">Help</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Contact', path: '/contact' },
                { label: 'FAQs', path: '/contact' },
                { label: 'Shipping Info', path: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.path} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp CTA */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-medium mb-6">Stay Connected</h4>
            <p className="text-gray-400 text-sm mb-4">
              Drop us a message on WhatsApp for queries, order status, or styling advice.
            </p>
            <a
              href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999'}`}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-white text-black text-xs tracking-widest uppercase px-5 py-3 font-medium hover:bg-gray-100 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} RidRip. All rights reserved.</p>
          <p className="text-gray-600 text-xs tracking-widest uppercase">est. thrift. repeat.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
