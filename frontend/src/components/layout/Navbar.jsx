import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, Heart, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
    { label: 'Categories', path: '/categories' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <span className="font-display text-2xl font-bold tracking-tighter text-black">RIDRIP</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs tracking-widest uppercase font-medium transition-colors duration-200 hover:text-gray-500 ${
                  location.pathname === link.path ? 'border-b border-black' : 'text-black'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => navigate('/shop')}
              className="p-2 hover:text-gray-500 transition-colors"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {user && (
              <Link to="/saved" className="p-2 hover:text-gray-500 transition-colors" aria-label="Saved">
                <Heart size={18} />
              </Link>
            )}

            <Link to="/cart" className="p-2 relative hover:text-gray-500 transition-colors" aria-label="Cart">
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="p-2 hover:text-gray-500 transition-colors" aria-label="Profile">
                  <User size={18} />
                </button>
                <div className="absolute right-0 top-full pt-2 hidden group-hover:block w-40">
                  <div className="bg-white border border-gray-100 shadow-lg py-2">
                    <Link to="/profile" className="block px-4 py-2 text-xs tracking-widest uppercase hover:bg-gray-50">
                      Profile
                    </Link>
                    <Link to="/orders" className="block px-4 py-2 text-xs tracking-widest uppercase hover:bg-gray-50">
                      My Orders
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-xs tracking-widest uppercase hover:bg-gray-50"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-outline text-xs py-2 px-4">
                Login
              </Link>
            )}
          </div>

          {/* Mobile: Cart + Hamburger */}
          <div className="md:hidden flex items-center space-x-3">
            <Link to="/cart" className="relative p-2">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2" aria-label="Menu">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-sm tracking-widest uppercase font-medium text-black hover:text-gray-500 py-2"
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-gray-100 pt-4 space-y-3">
              {user ? (
                <>
                  <Link to="/profile" className="block text-sm tracking-widest uppercase py-2">Profile</Link>
                  <Link to="/orders" className="block text-sm tracking-widest uppercase py-2">My Orders</Link>
                  <Link to="/saved" className="block text-sm tracking-widest uppercase py-2">Saved Items</Link>
                  <button onClick={logout} className="block text-sm tracking-widest uppercase py-2 text-left w-full">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn-primary inline-block text-center w-full text-center">
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
