import React, { useState } from 'react';

// Define the user data structure
export interface UserData {
  name: string;
  designation: string;
  experience: string;
  email: string;
  phone: string;
}

interface LoginPageProps {
  onLogin: (data: UserData) => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    designation: '',
    experience: '',
    email: '',
    phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Pass the form data back to App.tsx
    onLogin(formData);
  };

  return (
    <div style={{ 
      backgroundColor: '#ffffff', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '20px'
    }}>
      <div style={{ 
        backgroundColor: '#000000', 
        color: '#ffffff', 
        padding: '40px', 
        width: '100%', 
        maxWidth: '450px', 
        boxSizing: 'border-box',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '32px', fontSize: '24px', fontWeight: '600' }}>
          Legal Assistant Portal
        </h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Name */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="name" style={{ fontSize: '13px', textTransform: 'uppercase', color: '#cccccc' }}>Full Name</label>
            <input 
              type="text" 
              id="name"
              name="name" 
              value={formData.name}
              onChange={handleChange} 
              required 
              style={{ padding: '12px', backgroundColor: '#ffffff', border: 'none', color: '#000000', fontSize: '15px' }} 
            />
          </div>

          {/* Designation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="designation" style={{ fontSize: '13px', textTransform: 'uppercase', color: '#cccccc' }}>Designation</label>
            <select 
              id="designation"
              name="designation" 
              value={formData.designation}
              onChange={handleChange} 
              required 
              style={{ padding: '12px', backgroundColor: '#ffffff', border: 'none', color: '#000000', fontSize: '15px', cursor: 'pointer' }}
            >
              <option value="" disabled>Select your role</option>
              <option value="Lawyer">Lawyer</option>
              <option value="Litigator">Litigator</option>
              <option value="Corporate Counsel">Corporate Counsel</option>
              <option value="Paralegal">Paralegal</option>
              <option value="Legal Consultant">Legal Consultant</option>
              <option value="Law Student">Law Student</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Experience */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="experience" style={{ fontSize: '13px', textTransform: 'uppercase', color: '#cccccc' }}>Experience Level</label>
            <select 
              id="experience"
              name="experience" 
              value={formData.experience}
              onChange={handleChange} 
              required 
              style={{ padding: '12px', backgroundColor: '#ffffff', border: 'none', color: '#000000', fontSize: '15px', cursor: 'pointer' }}
            >
              <option value="" disabled>Select years of experience</option>
              <option value="0-2">0 - 2 Years (Junior)</option>
              <option value="3-5">3 - 5 Years (Mid-Level)</option>
              <option value="6-10">6 - 10 Years (Senior)</option>
              <option value="10+">10+ Years (Partner/Expert)</option>
            </select>
          </div>

          {/* Email */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="email" style={{ fontSize: '13px', textTransform: 'uppercase', color: '#cccccc' }}>Email Address</label>
            <input 
              type="email" 
              id="email"
              name="email" 
              value={formData.email}
              onChange={handleChange} 
              required 
              style={{ padding: '12px', backgroundColor: '#ffffff', border: 'none', color: '#000000', fontSize: '15px' }} 
            />
          </div>

          {/* Phone */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label htmlFor="phone" style={{ fontSize: '13px', textTransform: 'uppercase', color: '#cccccc' }}>Phone Number</label>
            <input 
              type="tel" 
              id="phone"
              name="phone" 
              value={formData.phone}
              onChange={handleChange} 
              required 
              style={{ padding: '12px', backgroundColor: '#ffffff', border: 'none', color: '#000000', fontSize: '15px' }} 
            />
          </div>

          <button 
            type="submit" 
            style={{ 
              marginTop: '12px', 
              padding: '14px', 
              backgroundColor: '#ffffff', 
              color: '#000000', 
              border: 'none', 
              cursor: 'pointer', 
              fontWeight: 'bold', 
              fontSize: '16px',
              textTransform: 'uppercase'
            }}
          >
            Access System
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;