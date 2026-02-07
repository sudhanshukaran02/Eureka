import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuthStore } from '../store/store';

function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuthStore();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      await register(formData.username, formData.email, formData.password, formData.confirmPassword);
      toast.success('Registration successful! Welcome to Cosmic Watch');
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration error:', error);
      toast.error(error?.message || error.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-cosmic flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <Zap className="w-10 h-10 text-cosmic-purple" />
            <h1 className="text-4xl font-bold text-white">Cosmic Watch</h1>
          </div>
        </div>

        <div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-xl p-8 backdrop-blur">
          <h2 className="text-2xl font-bold text-white mb-6">Join Cosmic Watch</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                minLength={3}
                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"
                placeholder="starwatcher"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-6 px-4 py-2 bg-gradient-cosmic hover:shadow-lg hover:shadow-cosmic-purple rounded-lg text-white font-semibold transition disabled:opacity-50"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-cosmic-cyan hover:text-cosmic-purple transition font-semibold">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
