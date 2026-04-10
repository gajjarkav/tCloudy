'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="auth-layout">
      {/* Background Grid Pattern */}
      <div className="hero-pattern" style={{ opacity: 0.6 }}></div>
      
      {/* Animated Shapes for Premium Feel */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-[var(--arctic)] opacity-[0.03] blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-[var(--pink)] opacity-[0.03] blur-[100px] rounded-full"></div>

      <div className="flex-center flex-col" style={{ position: 'relative', zIndex: 10, width: '100%' }}>
        <Link href="/" className="mb-8" style={{ display: 'block' }}>
           <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
           >
              <div className="w-10 h-10 rounded-xl bg-[var(--gradient-slate)] flex items-center justify-center shadow-lg" style={{ background: "var(--gradient-slate)" }}>
                <span className="text-white font-bold text-2xl">C</span>
              </div>
              <span className="text-2xl font-bold" style={{ letterSpacing: '-0.02em', color: 'var(--slate)' }}>iCloudy</span>
           </motion.div>
        </Link>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5, delay: 0.1 }}
           className="auth-card"
        >
          <div className="auth-header">
            <h1 className="auth-title">{title}</h1>
            <p className="auth-subtitle">{subtitle}</p>
          </div>
          
          {children}
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="auth-footer-text"
        >
          &copy; {new Date().getFullYear()} iCloudy AI. All rights reserved.
        </motion.p>
      </div>

      <style jsx>{`
        .flex-center {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .flex-col {
          flex-direction: column;
        }
        .absolute {
          position: absolute;
        }
        .top-[-10%] { top: -10%; }
        .right-[-5%] { right: -5%; }
        .bottom-[-10%] { bottom: -10%; }
        .left-[-5%] { left: -5%; }
        .w-\[400px\] { width: 400px; }
        .h-\[400px\] { height: 400px; }
        .blur-\[100px\] { filter: blur(100px); }
      `}</style>
    </div>
  );
}
