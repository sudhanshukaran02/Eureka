import { useState } from 'react';import { useState } from 'react';



















































































































































export default RegisterPage;}  );    </div>      </div>        </div>          </p>            </Link>              Login            <Link to="/login" className="text-cosmic-cyan hover:text-cosmic-purple transition font-semibold">            Already have an account?{' '}          <p className="mt-6 text-center text-gray-400">          {/* Login Link */}          </form>            </button>              {isLoading ? 'Creating Account...' : 'Create Account'}            >              className="w-full mt-6 px-4 py-2 bg-gradient-cosmic hover:shadow-lg hover:shadow-cosmic-purple rounded-lg text-white font-semibold transition disabled:opacity-50"              disabled={isLoading}              type="submit"            <button            {/* Submit Button */}            </div>              />                placeholder="••••••••"                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"                required                onChange={handleChange}                value={formData.confirmPassword}                name="confirmPassword"                type="password"              <input              </label>                Confirm Password              <label className="block text-sm font-medium text-gray-300 mb-2">            <div>            {/* Confirm Password */}            </div>              />                placeholder="••••••••"                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"                minLength={6}                required                onChange={handleChange}                value={formData.password}                name="password"                type="password"              <input              </label>                Password              <label className="block text-sm font-medium text-gray-300 mb-2">            <div>            {/* Password */}            </div>              />                placeholder="your@email.com"                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"                required                onChange={handleChange}                value={formData.email}                name="email"                type="email"              <input              </label>                Email Address              <label className="block text-sm font-medium text-gray-300 mb-2">            <div>            {/* Email */}            </div>              />                placeholder="starwatcher"                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"                minLength={3}                required                onChange={handleChange}                value={formData.username}                name="username"                type="text"              <input              </label>                Username              <label className="block text-sm font-medium text-gray-300 mb-2">            <div>            {/* Username */}          <form onSubmit={handleSubmit} className="space-y-4">          <h2 className="text-2xl font-bold text-white mb-6">Join Cosmic Watch</h2>        <div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-xl p-8 backdrop-blur">        {/* Card */}        </div>          </div>            <h1 className="text-4xl font-bold text-white">Cosmic Watch</h1>            <Zap className="w-10 h-10 text-cosmic-purple" />          <div className="flex items-center gap-3">        <div className="flex justify-center mb-8">        {/* Logo */}      <div className="w-full max-w-md">    <div className="min-h-screen bg-gradient-cosmic flex items-center justify-center px-4">  return (  };    }      toast.error(error.response?.data?.error || 'Registration failed');    } catch (error) {      navigate('/dashboard');      toast.success('Registration successful! Welcome to Cosmic Watch');      await register(formData.username, formData.email, formData.password, formData.confirmPassword);    try {    }      return;      toast.error('Passwords do not match');    if (formData.password !== formData.confirmPassword) {    e.preventDefault();  const handleSubmit = async (e) => {  };    setFormData(prev => ({ ...prev, [name]: value }));    const { name, value } = e.target;  const handleChange = (e) => {  });    confirmPassword: ''    password: '',    email: '',    username: '',  const [formData, setFormData] = useState({  const { register, isLoading } = useAuthStore();  const navigate = useNavigate();function RegisterPage() { */ * Register page component/**import { Zap } from 'lucide-react';import { toast } from 'react-toastify';import { useAuthStore } from '../store/store';import { useNavigate, Link } from 'react-router-dom';import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/store';
import { toast } from 'react-toastify';
import { Zap } from 'lucide-react';

/**
 * Login page component
 */
function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuthStore();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-cosmic flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <Zap className="w-10 h-10 text-cosmic-purple" />
            <h1 className="text-4xl font-bold text-white">Cosmic Watch</h1>
          </div>
        </div>

        {/* Card */}
        <div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-xl p-8 backdrop-blur">
          <h2 className="text-2xl font-bold text-white mb-6">Welcome Back</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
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

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cosmic-cyan transition"
                placeholder="••••••••"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-6 px-4 py-2 bg-gradient-cosmic hover:shadow-lg hover:shadow-cosmic-purple rounded-lg text-white font-semibold transition disabled:opacity-50"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Register Link */}
          <p className="mt-6 text-center text-gray-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-cosmic-cyan hover:text-cosmic-purple transition font-semibold">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
