'use client';

import React from 'react';
import Link from 'next/link';
import AuthLayout from '@/components/AuthLayout';
import AuthInput from '@/components/AuthInput';
import { User, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Sign in to your iCloudy account"
    >
      <form onSubmit={handleSubmit} className="auth-form">
        <AuthInput 
          label="Username" 
          placeholder="Enter your username" 
          type="text" 
          icon={User} 
          required
        />
        <AuthInput 
          label="Password" 
          placeholder="••••••••" 
          type="password" 
          icon={Lock} 
          required
        />

        <div className="auth-meta">
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input type="checkbox" style={{ accentColor: '#e82030', width: '1rem', height: '1rem' }} />
            <span>Remember me</span>
          </label>
          <a href="#" className="auth-link">
            Forgot password?
          </a>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="capsule-button mt-4"
          style={{ width: '100%', padding: '1rem', fontSize: '1.05rem', fontWeight: 700 }}
        >
          Sign In →
        </motion.button>
      </form>

      <div className="auth-footer-text">
        Don't have an account?{' '}
        <Link href="/register" className="auth-link">
          Create Account
        </Link>
      </div>
    </AuthLayout>
  );
}
