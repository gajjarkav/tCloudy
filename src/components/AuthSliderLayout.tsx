"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Home } from 'lucide-react';
import { motion } from 'framer-motion';

const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ width: '16px', height: '16px' }}>
    <path d="M19 12H5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 19l-7-7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);


interface AuthSliderLayoutProps {
  initialMode: 'login' | 'register';
}

export default function AuthSliderLayout({ initialMode }: AuthSliderLayoutProps) {
  // true = right panel active (Sign Up), false = left panel active (Sign In)
  const [isRightPanelActive, setIsRightPanelActive] = useState(initialMode === 'register');

  return (
    <div className="auth-slider-body" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div className={`slider-container ${isRightPanelActive ? 'right-panel-active' : ''}`} id="container">

        {/* Sign Up Form (Left visually when active) */}
        <div className="slider-form-container slider-sign-up-container">
          <form className="slider-form" action="#">
            <Link href="/" style={{ textDecoration: "none", alignSelf: "flex-start", marginBottom: "1rem" }}>
              <span style={{ fontWeight: 900, fontSize: "1.2rem", color: "var(--slate)" }}>
                <span style={{ color: "var(--brand-red)" }}>i</span>Cloudy
              </span>
            </Link>
            <h1 className="slider-h1">Create Account</h1>
            <span className="slider-span">Please provide the information below to create your account</span>
            <input name="username" className="slider-input" type="text" placeholder="Username" required />
            <input name="email" className="slider-input" type="email" placeholder="Email" required />
            <input name="password" className="slider-input" type="password" placeholder="Password" required />
            <input name="mobile" className="slider-input" type="tel" placeholder="Mobile number" required />
            <input name="company" className="slider-input" type="text" placeholder="Company name" required />
            <button className="slider-button" style={{ marginTop: "15px" }}>Sign Up</button>
          </form>

          <Link href="/" className="outline-button" style={{ marginTop: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }} aria-label="Back to site">
            <BackIcon />
            <span style={{ marginLeft: '6px' }}>Back to site</span>
          </Link>

        </div>

        {/* Sign In Form (Left visually when inactive) */}
        <div className="slider-form-container slider-sign-in-container">
          <form className="slider-form" action="#">
            <Link href="/" style={{ textDecoration: "none", alignSelf: "flex-start", marginBottom: "1rem" }}>
              <span style={{ fontWeight: 900, fontSize: "1.2rem", color: "var(--slate)" }}>
                <span style={{ color: "var(--brand-red)" }}>i</span>Cloudy
              </span>
            </Link>
            <h1 className="slider-h1">Sign in</h1>
            <span className="slider-span">Use your email to sign in</span>
            <input name="email" className="slider-input" type="email" placeholder="Email" required />
            <input name="password" className="slider-input" type="password" placeholder="Password" required />
            <a href="#" className="slider-a">Forgot your password?</a>
            <button className="slider-button">Sign In</button>
          </form>

          <Link href="/" className="outline-button" style={{ marginTop: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }} aria-label="Back to site">
            <BackIcon />
            <span style={{ marginLeft: '6px' }}>Back to site</span>
          </Link>

        </div>

        {/* Sliding Overlay Container */}
        <div className="slider-overlay-container">
          <div className="slider-overlay">

            {/* Left Overlay Panel (Shown when Sign Up is active) */}
            <div className="slider-overlay-panel slider-overlay-left">
              <h1 className="slider-h1" style={{ color: "white" }}>Welcome Back!</h1>
              <p className="slider-p">If you already have an account, sign in to access your dashboard and manage your settings.</p>
              <button
                className="slider-button ghost"
                onClick={() => setIsRightPanelActive(false)}
              >
                Sign In
              </button>
            </div>

            {/* Right Overlay Panel (Shown when Sign In is active) */}
            <div className="slider-overlay-panel slider-overlay-right">
              <h1 className="slider-h1" style={{ color: "white" }}>Hello!</h1>
              <p className="slider-p">Create your account to get personalized recommendations, faster onboarding, and priority support.</p>
              <button
                className="slider-button ghost"
                onClick={() => setIsRightPanelActive(true)}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ marginTop: "2rem" }}
      >
        <Link href="/" className="capsule-button" style={{ color: "beige", display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none", padding: "0.8rem 2rem", boxShadow: "0 10px 25px color-mix(in srgb, var(--brand-red) 20%, transparent)" }}>
          <Home size={18} />
          <span>Explore Site</span>
        </Link>
      </motion.div>
    </div>
  );
}
