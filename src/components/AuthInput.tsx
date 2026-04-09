'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: LucideIcon;
}

export default function AuthInput({ label, icon: Icon, ...props }: AuthInputProps) {
  return (
    <div className="auth-input-group">
      <label className="auth-label">
        {label}
      </label>
      <div className="auth-input-wrapper">
        {Icon && (
          <div className="auth-icon">
            <Icon size={18} />
          </div>
        )}
        <input
          {...props}
          className={`auth-input-field ${Icon ? 'auth-input-with-icon' : ''}`}
        />
      </div>
    </div>
  );
}
