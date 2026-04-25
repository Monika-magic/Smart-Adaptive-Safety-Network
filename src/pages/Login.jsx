import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Mail, Lock, Smartphone } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/contact-setup');
  };

  return (
    <div className="h-screen w-full bg-black flex flex-col p-8">
      <div className="pt-12 mb-12 flex flex-col items-center">
        <ShieldAlert size={48} className="text-emergency mb-4" />
        <h1 className="text-2xl font-bold">Welcome Back</h1>
        <p className="text-gray-500">Secure your world today</p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleLogin}
        className="space-y-4"
      >
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full bg-card border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-emergency/50 transition-colors"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-card border border-white/5 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-emergency/50 transition-colors"
              required
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button type="button" className="text-sm text-emergency font-medium">Forgot Password?</button>
        </div>

        <button
          type="submit"
          className="w-full bg-white text-black py-5 rounded-2xl font-bold text-lg mt-4 active:scale-95 transition-transform"
        >
          Login
        </button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-black px-2 text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button type="button" className="flex items-center justify-center py-4 bg-card border border-white/5 rounded-2xl hover:bg-white/5 transition-colors">
            <Smartphone size={20} className="mr-2" />
            <span className="text-sm font-medium">Phone</span>
          </button>
          <button type="button" className="flex items-center justify-center py-4 bg-card border border-white/5 rounded-2xl hover:bg-white/5 transition-colors">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 mr-2 grayscale" />
            <span className="text-sm font-medium">Google</span>
          </button>
        </div>
      </motion.form>

      <div className="mt-auto text-center pb-4">
        <p className="text-gray-500 text-sm">
          Don't have an account? <button className="text-emergency font-bold">Sign Up</button>
        </p>
      </div>
    </div>
  );
};

export default Login;
