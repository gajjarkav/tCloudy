'use client';

import React from 'react';
import Link from 'next/link';
import AuthLayout from '@/components/AuthLayout';
import AuthInput from '@/components/AuthInput';
import AuthSelect from '@/components/AuthSelect';
import { 
  Building2, 
  Briefcase, 
  Mail, 
  LayoutGrid, 
  Zap, 
  UserCircle, 
  Phone, 
  Globe, 
  MapPin 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const planOptions = [
    { value: 'basic', label: 'Basic Plan - $0/mo' },
    { value: 'pro', label: 'Pro Plan - $29/mo' },
    { value: 'enterprise', label: 'Enterprise - Custom' },
  ];

  const categoryOptions = [
    { value: 'tech', label: 'Technology' },
    { value: 'finance', label: 'Finance' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'retail', label: 'Retail' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <AuthLayout 
      title="Create Workspace" 
      subtitle="Complete your business profile to get started"
    >
      <form onSubmit={handleSubmit} className="auth-form">
        {/* Business Details */}
        <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e0050', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Business Information
          </h3>
          <AuthInput 
            label="Business Name" 
            placeholder="e.g. Acme Corp" 
            type="text" 
            icon={Building2} 
            required
          />
          
          <div className="auth-grid">
            <AuthInput 
              label="Business Type" 
              placeholder="e.g. SaaS" 
              type="text" 
              icon={Briefcase} 
              required
            />
            <AuthSelect 
              label="Company Category" 
              options={categoryOptions}
              placeholder="Choose category"
              icon={LayoutGrid}
              required
            />
          </div>

          <AuthInput 
            label="Company Website" 
            placeholder="www.company.com" 
            type="url" 
            icon={Globe} 
          />
        </div>

        {/* Personal Details */}
        <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e0050', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Contact Person
          </h3>
          <div className="auth-grid">
            <AuthInput 
              label="First Name" 
              placeholder="John" 
              type="text" 
              icon={UserCircle} 
              required
            />
            <AuthInput 
              label="Last Name" 
              placeholder="Doe" 
              type="text" 
              icon={UserCircle} 
              required
            />
          </div>

          <AuthInput 
            label="Work Email" 
            placeholder="name@company.com" 
            type="email" 
            icon={Mail} 
            required
          />

          <AuthInput 
            label="Phone Number" 
            placeholder="+1 (555) 000-0000" 
            type="tel" 
            icon={Phone} 
            required
          />
        </div>

        {/* Plan & Location */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e0050', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Service Configuration
          </h3>
          <AuthInput 
            label="Country" 
            placeholder="e.g. United States" 
            type="text" 
            icon={MapPin} 
            required
          />
          <AuthSelect 
            label="Select Plan" 
            options={planOptions}
            placeholder="Choose a plan"
            icon={Zap}
            required
          />
        </div>

        <div className="flex items-start mb-8">
          <input type="checkbox" id="terms" className="rounded-checkbox mt-1" required />
          <label htmlFor="terms" className="auth-subtitle cursor-pointer ml-3" style={{ textAlign: 'left', lineHeight: 1.5, fontSize: '0.85rem' }}>
            I agree to the <a href="#" className="auth-link">Terms of Service</a> and <a href="#" className="auth-link">Privacy Policy</a>.
          </label>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="capsule-button"
          style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
        >
          Create Account
        </motion.button>
      </form>

      <div className="auth-footer-text">
        Already have an account?{' '}
        <Link href="/login" className="auth-link">
          Sign In
        </Link>
      </div>

      <style jsx>{`
        .rounded-checkbox {
          width: 1.1rem;
          height: 1.1rem;
          border-radius: 4px;
          border: 1px solid rgba(0,0,0,0.1);
          accent-color: #1e0050;
          cursor: pointer;
        }
        .ml-3 { margin-left: 0.75rem; }
        .mt-1 { margin-top: 0.25rem; }
      `}</style>
    </AuthLayout>
  );
}
