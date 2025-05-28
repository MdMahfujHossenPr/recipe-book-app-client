import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../firebase/firebase.config';
import { FaGoogle } from 'react-icons/fa';
import { MdLockOutline, MdEmail } from 'react-icons/md';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('❌ Email and password are required!');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('https://your-backend.com/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("isLoggedIn", "true");
        toast.success('✅ Login successful!');
        navigate('/');
      } else {
        toast.error(data?.message || '❌ Invalid credentials');
      }
    } catch (err) {
      toast.error('❌ Server error, please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Send Google user info to backend
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, name: user.displayName })
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("isLoggedIn", "true");
        toast.success('✅ Google login successful!');
        navigate('/');
      } else {
        toast.error(data?.message || '❌ Google login failed');
      }
    } catch (error) {
      toast.error("❌ Google sign-in failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyan-50">
      <title>Login</title>
      <div className="bg-white p-10 rounded-xl shadow-2xl w-full max-w-lg">
        <h2 className="text-3xl font-semibold text-cyan-700 mb-8 text-center">Login to Your Account</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-cyan-600" htmlFor="email">
              <MdEmail className="inline-block mr-2 text-cyan-600" /> Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-2 block w-full px-4 py-3 border border-cyan-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-600 text-black transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-cyan-600" htmlFor="password">
              <MdLockOutline className="inline-block mr-2 text-cyan-600" /> Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-2 block w-full px-4 py-3 border border-cyan-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-600 text-black transition-all"
            />
          </div>
          <div className="flex justify-between">
            <Link to="/forget-password" className="text-sm text-cyan-600 hover:text-cyan-800">
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            className="w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 transition-all duration-300"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className="my-6 flex items-center justify-center text-sm text-cyan-600">Or</div>

        <button
          onClick={handleGoogleLogin}
          className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600 transition-all duration-300 flex items-center justify-center"
        >
          <FaGoogle className="mr-2" /> Continue with Google
        </button>

        <p className="text-center text-sm mt-4 text-cyan-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-cyan-800 hover:text-cyan-900">
            Register here
          </Link>
        </p>
      </div>
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default Login;
