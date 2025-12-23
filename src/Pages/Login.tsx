// src/pages/Login.tsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import BaseUrl from '../BaseUrl';
import axios from 'axios';
import logo from '../assets/logo.png'

interface LoginResponse {
  status?: boolean;        // Adjust based on your actual API response
  message?: string;
  token?: string;

  data?: {
    role?: string;           // Role like "Admin", "Pastor", etc.
  };
}

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (!email.trim() || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post<LoginResponse>(BaseUrl + 'login', {
        email: email.trim(),
        password,
      });

      const res = response.data;

  //     if (res.status) {
  //       const role = res.data?.role;
  //       console.log(role)

  //       localStorage.setItem('token', res.token || '');

  //       toast.success('Login successful!');

  //       if (role === 'admin') {
  //         navigate('/admin/admin-blog');
  //       } else if (role === 'management') {
  //         navigate('/management/management');
  //       } else if (role === 'instructor') {
  //         navigate('/instructor/home');
  //       }
  //       else if (role === 'student') {
  //         navigate('/student/welcome');
  //       }
  //       else {
  //   navigate('/');
  // }
  //     } 
  
  if (res.status) {
  const role = res.data?.role;
  console.log(role);

  localStorage.setItem('token', res.token || '');

  toast.success('Login successful!');

  if (role === 'admin') {
    navigate('/admin/admin-blog');
  } else if (role === 'management') {
    navigate('/management/management');
  } else if (role === 'instructor') {
    navigate('/instructor/home');  // ← Fixed here
  } else if (role === 'student') {
    navigate('/student/welcome');
  } else {
    // Optional fallback
    navigate('/');
  }
}
  
  else {
        toast.error(res.message || 'Invalid credentials');
        setPassword('');
      }
    } catch (err: any) {
      console.error(err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        'Something went wrong. Please try again.';
      toast.error(errorMessage);
      setPassword(''); // Clear password on error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <img src={logo} alt="logo" className='w-[25%] mx-auto' />
            <p className="text-gray-600 mt-2 text-3xl font-bold uppercase">Sign in</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5126BF] focus:border-transparent outline-none transition-all"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#5126BF] focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#5126BF] text-white font-semibold py-3 rounded-lg hover:bg-[#3f1a9e] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              {loading ? 'Logging in…' : 'Log In'}
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <a href="#" className="text-[#5126BF] hover:underline">
              Forgot password?
            </a>
            <span className="mx-2">•</span>
            <Link to="/register" className="text-[#5126BF] hover:underline">
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;