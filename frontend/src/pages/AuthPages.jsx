import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-bold mb-2">Welcome Back</h1>
          <p className="text-gray-400 text-sm">Sign in to your RidRip account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Email</label>
            <input name="email" type="email" value={form.email} onChange={onChange} required className="input-field" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Password</label>
            <input name="password" type="password" value={form.password} onChange={onChange} required className="input-field" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full mt-6 disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-black font-medium underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export const SignupPage = () => {
  const [form, setForm] = useState({ fullName: '', email: '', whatsapp: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-bold mb-2">Join RidRip</h1>
          <p className="text-gray-400 text-sm">Create your account to start shopping</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Full Name</label>
            <input name="fullName" value={form.fullName} onChange={onChange} required className="input-field" placeholder="Your full name" />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Email</label>
            <input name="email" type="email" value={form.email} onChange={onChange} required className="input-field" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">WhatsApp Number</label>
            <input name="whatsapp" value={form.whatsapp} onChange={onChange} required className="input-field" placeholder="10-digit number" />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-gray-400 mb-2">Password</label>
            <input name="password" type="password" value={form.password} onChange={onChange} required minLength={6} className="input-field" placeholder="Min. 6 characters" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full mt-6 disabled:opacity-50">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-black font-medium underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};
