'use client';

import React from 'react';
import { ChevronDown, LucideIcon } from 'lucide-react';

interface AuthSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  icon?: LucideIcon;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export default function AuthSelect({ label, icon: Icon, options, ...props }: AuthSelectProps) {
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
        <select
          {...props}
          className={`auth-input-field ${Icon ? 'auth-input-with-icon' : ''}`}
          style={{ appearance: 'none', cursor: 'pointer' }}
        >
          <option value="" disabled>{props.placeholder || 'Select an option'}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="auth-icon" style={{ left: 'auto', right: '1.25rem' }}>
          <ChevronDown size={18} />
        </div>
      </div>
    </div>
  );
}
