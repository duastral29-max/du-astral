'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [result, setResult] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult('submitting');
    setErrorMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', 'c14469c3-2806-4b99-b8b6-228a33645f74');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setResult('success');
        form.reset();
      } else {
        setResult('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setResult('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="text-[10px] font-black tracking-[0.2em] uppercase text-[#888] block mb-2">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="John Doe"
            className="w-full border border-[#e8e8e8] bg-white px-5 py-4 text-[13px] text-[#111] placeholder-[#bbb] outline-none focus:border-[#F8991C] transition-colors"
          />
        </div>
        <div>
          <label className="text-[10px] font-black tracking-[0.2em] uppercase text-[#888] block mb-2">
            Company Name
          </label>
          <input
            type="text"
            name="company"
            placeholder="Your Company"
            className="w-full border border-[#e8e8e8] bg-white px-5 py-4 text-[13px] text-[#111] placeholder-[#bbb] outline-none focus:border-[#F8991C] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="text-[10px] font-black tracking-[0.2em] uppercase text-[#888] block mb-2">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="john@company.com"
            className="w-full border border-[#e8e8e8] bg-white px-5 py-4 text-[13px] text-[#111] placeholder-[#bbb] outline-none focus:border-[#F8991C] transition-colors"
          />
        </div>
        <div>
          <label className="text-[10px] font-black tracking-[0.2em] uppercase text-[#888] block mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="+91 98765 43210"
            className="w-full border border-[#e8e8e8] bg-white px-5 py-4 text-[13px] text-[#111] placeholder-[#bbb] outline-none focus:border-[#F8991C] transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="text-[10px] font-black tracking-[0.2em] uppercase text-[#888] block mb-2">
          Industry / Sector
        </label>
        <select
          name="industry"
          className="w-full border border-[#e8e8e8] bg-white px-5 py-4 text-[13px] text-[#111] outline-none focus:border-[#F8991C] transition-colors appearance-none"
        >
          <option value="">Select Industry...</option>
          <option>Cement &amp; Mineral Processing</option>
          <option>Steel, Aluminium &amp; Heavy Metals</option>
          <option>Wind &amp; Renewable Energy</option>
          <option>Oil &amp; Gas / Refineries &amp; Petrochemicals</option>
          <option>Thermal Power &amp; Captive Utilities</option>
          <option>Process Industries (Sugar, Fertilizer &amp; MDF)</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="text-[10px] font-black tracking-[0.2em] uppercase text-[#888] block mb-2">
          Project Details *
        </label>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Briefly describe your project requirements, scope, and location..."
          className="w-full border border-[#e8e8e8] bg-white px-5 py-4 text-[13px] text-[#111] placeholder-[#bbb] outline-none focus:border-[#F8991C] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={result === 'submitting'}
        className="inline-flex items-center gap-3 bg-[#F8991C] text-black font-black text-[12px] tracking-[0.2em] uppercase px-10 py-5 hover:bg-[#e08810] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {result === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
          <path d="M1 5h12M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {result === 'success' && (
        <div className="border border-emerald-500/40 bg-emerald-50 px-5 py-4 text-[13px] font-bold text-emerald-800">
          Thank you! Your enquiry has been submitted successfully. Our engineering team will get back to you shortly.
        </div>
      )}

      {result === 'error' && (
        <div className="border border-red-500/40 bg-red-50 px-5 py-4 text-[13px] font-bold text-red-800">
          {errorMessage}
        </div>
      )}
    </form>
  );
}
