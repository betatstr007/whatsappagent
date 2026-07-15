'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// ─── Data ────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  'Restaurant',
  'Medical Clinic',
  'Real Estate',
  'Retail / Boutique',
  'Education',
  'Auto Dealer',
  'Travel',
  'Finance',
  'Other',
];

const PUNJAB_CITIES = [
  'Lahore',
  'Faisalabad',
  'Rawalpindi',
  'Gujranwala',
  'Multan',
  'Sialkot',
  'Bahawalpur',
  'Sargodha',
  'Sheikhupura',
  'Jhang',
  'Gujrat',
  'Rahim Yar Khan',
  'Kasur',
  'Dera Ghazi Khan',
  'Sahiwal',
  'Okara',
  'Wah Cantt',
  'Khanewal',
  'Hafizabad',
  'Narowal',
];

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 'Free',
    period: '14-day trial',
    color: 'border-zinc-700 hover:border-zinc-600',
    selectedColor: 'border-green-500 bg-green-500/5',
    badge: null,
    features: ['500 messages/month', '1 WhatsApp number', 'Basic analytics', 'Email support'],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 'Rs 2,999',
    period: 'per month',
    color: 'border-zinc-700 hover:border-zinc-600',
    selectedColor: 'border-green-500 bg-green-500/5',
    badge: 'Most Popular',
    features: ['5,000 messages/month', '2 WhatsApp numbers', 'Advanced analytics', 'Chat support', 'Auto-replies'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 'Rs 6,999',
    period: 'per month',
    color: 'border-zinc-700 hover:border-zinc-600',
    selectedColor: 'border-emerald-500 bg-emerald-500/5',
    badge: 'Best Value',
    features: ['Unlimited messages', '5 WhatsApp numbers', 'AI-powered campaigns', 'Priority 24/7 support', 'API access', 'Custom bot builder'],
  },
];

// ─── Input component ─────────────────────────────────────────────────────────
function InputField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  rightElement,
  required,
  autoComplete,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  rightElement?: React.ReactNode;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-300">
        {label}
        {!required && <span className="text-zinc-600 text-xs ml-1">(optional)</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border text-white placeholder-zinc-600 text-sm outline-none transition-all focus:ring-2 focus:ring-green-500/40 focus:border-green-500 ${
            error ? 'border-red-500/70' : 'border-zinc-800 hover:border-zinc-700'
          } ${rightElement ? 'pr-11' : ''}`}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
        )}
      </div>
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  id,
  value,
  onChange,
  options,
  placeholder,
  error,
  required,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-zinc-300">
        {label}
        {!required && <span className="text-zinc-600 text-xs ml-1">(optional)</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-3 rounded-xl bg-zinc-900 border text-sm outline-none transition-all focus:ring-2 focus:ring-green-500/40 focus:border-green-500 appearance-none cursor-pointer ${
            value ? 'text-white' : 'text-zinc-600'
          } ${error ? 'border-red-500/70' : 'border-zinc-800 hover:border-zinc-700'}`}
        >
          {placeholder && <option value="" className="text-zinc-600">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt} value={opt} className="text-white bg-zinc-900">
              {opt}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

// ─── Eye icon ────────────────────────────────────────────────────────────────
function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );
}

// ─── Progress indicator ──────────────────────────────────────────────────────
function ProgressBar({ step }: { step: 1 | 2 }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      {[1, 2].map((s) => (
        <React.Fragment key={s}>
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                s < step
                  ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                  : s === step
                  ? 'bg-green-500/20 border-2 border-green-500 text-green-400'
                  : 'bg-zinc-800 border border-zinc-700 text-zinc-600'
              }`}
            >
              {s < step ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                s
              )}
            </div>
            <span
              className={`text-xs font-medium hidden sm:block ${
                s === step ? 'text-white' : s < step ? 'text-green-400' : 'text-zinc-600'
              }`}
            >
              {s === 1 ? 'Business Info' : 'Account Setup'}
            </span>
          </div>
          {s < 2 && (
            <div className={`flex-1 h-px transition-all ${step > 1 ? 'bg-green-500' : 'bg-zinc-800'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ─── Main Register Page ──────────────────────────────────────────────────────
export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 fields
  const [businessName, setBusinessName]     = useState('');
  const [category, setCategory]             = useState('');
  const [city, setCity]                     = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [referralCode, setReferralCode]     = useState('');

  // Step 2 fields
  const [fullName, setFullName]             = useState('');
  const [email, setEmail]                   = useState('');
  const [password, setPassword]             = useState('');
  const [confirmPass, setConfirmPass]       = useState('');
  const [showPass, setShowPass]             = useState(false);
  const [showConfirm, setShowConfirm]       = useState(false);
  const [selectedPlan, setSelectedPlan]     = useState('basic');
  const [acceptTerms, setAcceptTerms]       = useState(false);

  const [errors, setErrors]                 = useState<Record<string, string>>({});
  const [loading, setLoading]               = useState(false);

  // ── Step 1 validation ────────────────────────────────────────────────────
  function validateStep1() {
    const errs: Record<string, string> = {};
    if (!businessName.trim()) errs.businessName = 'Business name is required.';
    if (!category) errs.category = 'Please select a business category.';
    if (!city) errs.city = 'Please select your city.';
    if (!whatsappNumber.trim()) {
      errs.whatsappNumber = 'WhatsApp number is required.';
    } else if (!/^(\+92|0)?3[0-9]{9}$/.test(whatsappNumber.replace(/\s/g, ''))) {
      errs.whatsappNumber = 'Enter a valid Pakistani mobile number (e.g. 03001234567).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  // ── Step 2 validation ────────────────────────────────────────────────────
  function validateStep2() {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required.';
    if (!email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address.';
    if (!password) errs.password = 'Password is required.';
    else if (password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (!confirmPass) errs.confirmPass = 'Please confirm your password.';
    else if (confirmPass !== password) errs.confirmPass = 'Passwords do not match.';
    if (!acceptTerms) errs.terms = 'You must accept the Terms & Conditions.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleNextStep(e: React.FormEvent) {
    e.preventDefault();
    if (validateStep1()) setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep2()) return;

    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 2000));

    localStorage.setItem('vs_role', 'client');
    localStorage.setItem('vs_email', email.toLowerCase());
    localStorage.setItem('vs_plan', selectedPlan);
    localStorage.setItem('vs_business', businessName);

    router.push('/dashboard');
  }

  function clearError(field: string) {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  // ── Password strength ────────────────────────────────────────────────────
  function getPasswordStrength(p: string) {
    if (!p) return null;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { label: 'Weak', color: 'bg-red-500', width: 'w-1/4' };
    if (score === 2) return { label: 'Fair', color: 'bg-yellow-500', width: 'w-2/4' };
    if (score === 3) return { label: 'Good', color: 'bg-blue-500', width: 'w-3/4' };
    return { label: 'Strong', color: 'bg-green-500', width: 'w-full' };
  }

  const passStrength = getPasswordStrength(password);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center lg:text-left">
        <div className="flex items-center justify-center lg:justify-start gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.849L.06 23.077a.75.75 0 00.921.921l5.228-1.472A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.98 0-3.83-.52-5.433-1.432l-.39-.228-4.042 1.138 1.138-4.042-.228-.39A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
            ViralSpike
          </span>
        </div>
        <h2 className="text-2xl font-bold text-white">
          {step === 1 ? 'Create Your Account 🚀' : 'Almost Done! ✨'}
        </h2>
        <p className="text-zinc-500 text-sm mt-1">
          {step === 1
            ? 'Tell us about your business to get started.'
            : 'Set up your credentials and choose a plan.'}
        </p>
      </div>

      {/* Progress */}
      <ProgressBar step={step} />

      {/* ── STEP 1 ── */}
      {step === 1 && (
        <form onSubmit={handleNextStep} className="space-y-5" noValidate>
          <InputField
            label="Business Name"
            id="businessName"
            value={businessName}
            onChange={(v) => { setBusinessName(v); clearError('businessName'); }}
            placeholder="e.g. Al-Farooq Clinic"
            error={errors.businessName}
            required
          />

          <SelectField
            label="Business Category"
            id="category"
            value={category}
            onChange={(v) => { setCategory(v); clearError('category'); }}
            options={CATEGORIES}
            placeholder="Select category…"
            error={errors.category}
            required
          />

          <SelectField
            label="City"
            id="city"
            value={city}
            onChange={(v) => { setCity(v); clearError('city'); }}
            options={PUNJAB_CITIES}
            placeholder="Select your city…"
            error={errors.city}
            required
          />

          <div className="space-y-1.5">
            <label htmlFor="whatsapp" className="block text-sm font-medium text-zinc-300">
              WhatsApp Business Number
            </label>
            <div className="flex">
              <span className="flex items-center px-4 rounded-l-xl bg-zinc-800 border border-r-0 border-zinc-700 text-zinc-400 text-sm font-medium whitespace-nowrap">
                🇵🇰 +92
              </span>
              <input
                id="whatsapp"
                type="tel"
                value={whatsappNumber}
                onChange={(e) => { setWhatsappNumber(e.target.value); clearError('whatsappNumber'); }}
                placeholder="3001234567"
                autoComplete="tel"
                className={`flex-1 px-4 py-3 rounded-r-xl bg-zinc-900 border text-white placeholder-zinc-600 text-sm outline-none transition-all focus:ring-2 focus:ring-green-500/40 focus:border-green-500 ${
                  errors.whatsappNumber ? 'border-red-500/70' : 'border-zinc-800 hover:border-zinc-700'
                }`}
              />
            </div>
            {errors.whatsappNumber && (
              <p className="text-red-400 text-xs mt-1">{errors.whatsappNumber}</p>
            )}
          </div>

          <InputField
            label="Agent Referral Code"
            id="referral"
            value={referralCode}
            onChange={setReferralCode}
            placeholder="e.g. VS-AGENT-001"
          />

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-sm hover:from-green-400 hover:to-emerald-500 focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 flex items-center justify-center gap-2"
          >
            Continue
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <p className="text-center text-sm text-zinc-500">
            Already have an account?{' '}
            <Link href="/login" className="text-green-400 hover:text-green-300 font-medium hover:underline transition-colors">
              Sign in
            </Link>
          </p>
        </form>
      )}

      {/* ── STEP 2 ── */}
      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <InputField
              label="Full Name"
              id="fullName"
              value={fullName}
              onChange={(v) => { setFullName(v); clearError('fullName'); }}
              placeholder="Muhammad Ahmed"
              error={errors.fullName}
              required
              autoComplete="name"
            />
            <InputField
              label="Email Address"
              id="email"
              type="email"
              value={email}
              onChange={(v) => { setEmail(v); clearError('email'); }}
              placeholder="you@example.com"
              error={errors.email}
              required
              autoComplete="email"
            />
          </div>

          <InputField
            label="Password"
            id="password"
            type={showPass ? 'text' : 'password'}
            value={password}
            onChange={(v) => { setPassword(v); clearError('password'); }}
            placeholder="Minimum 8 characters"
            error={errors.password}
            required
            autoComplete="new-password"
            rightElement={
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5"
              >
                <EyeIcon open={showPass} />
              </button>
            }
          />

          {/* Password strength */}
          {passStrength && (
            <div className="space-y-1.5 -mt-2">
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${passStrength.color} ${passStrength.width}`} />
              </div>
              <p className={`text-xs ${passStrength.color.replace('bg-', 'text-')}`}>
                Password strength: <span className="font-medium">{passStrength.label}</span>
              </p>
            </div>
          )}

          <InputField
            label="Confirm Password"
            id="confirmPass"
            type={showConfirm ? 'text' : 'password'}
            value={confirmPass}
            onChange={(v) => { setConfirmPass(v); clearError('confirmPass'); }}
            placeholder="Repeat your password"
            error={errors.confirmPass}
            required
            autoComplete="new-password"
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="text-zinc-500 hover:text-zinc-300 transition-colors p-0.5"
              >
                <EyeIcon open={showConfirm} />
              </button>
            }
          />

          {/* Plan selection */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-zinc-300">Choose Your Plan</p>
            <div className="grid grid-cols-1 gap-3">
              {PLANS.map((plan) => (
                <label
                  key={plan.id}
                  htmlFor={`plan-${plan.id}`}
                  className={`relative flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedPlan === plan.id
                      ? plan.selectedColor
                      : `${plan.color} bg-zinc-900/50`
                  }`}
                >
                  <input
                    type="radio"
                    id={`plan-${plan.id}`}
                    name="plan"
                    value={plan.id}
                    checked={selectedPlan === plan.id}
                    onChange={() => setSelectedPlan(plan.id)}
                    className="sr-only"
                  />
                  {/* Custom radio */}
                  <div
                    className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all ${
                      selectedPlan === plan.id
                        ? 'border-green-500 bg-green-500'
                        : 'border-zinc-600 bg-transparent'
                    }`}
                  >
                    {selectedPlan === plan.id && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-semibold text-sm">{plan.name}</span>
                      {plan.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-green-400 font-bold text-base">{plan.price}</span>
                      <span className="text-zinc-600 text-xs">{plan.period}</span>
                    </div>
                    <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-1 text-zinc-400 text-xs">
                          <svg className="w-3 h-3 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Terms */}
          <div className="space-y-1">
            <label className="flex items-start gap-3 cursor-pointer select-none group">
              <div className="relative flex-shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => { setAcceptTerms(e.target.checked); clearError('terms'); }}
                  className="sr-only peer"
                />
                <div
                  onClick={() => { setAcceptTerms(!acceptTerms); clearError('terms'); }}
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors cursor-pointer ${
                    errors.terms
                      ? 'border-red-500'
                      : acceptTerms
                      ? 'bg-green-500 border-green-500'
                      : 'border-zinc-700 bg-zinc-900 hover:border-zinc-600'
                  }`}
                >
                  {acceptTerms && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm text-zinc-400 leading-relaxed">
                I agree to ViralSpike&apos;s{' '}
                <Link href="/terms" className="text-green-400 hover:text-green-300 hover:underline transition-colors">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-green-400 hover:text-green-300 hover:underline transition-colors">
                  Privacy Policy
                </Link>
              </span>
            </label>
            {errors.terms && <p className="text-red-400 text-xs ml-7">{errors.terms}</p>}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => { setStep(1); setErrors({}); }}
              className="px-5 py-3.5 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-600 text-zinc-300 font-medium text-sm flex items-center gap-2 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-sm hover:from-green-400 hover:to-emerald-500 focus:ring-2 focus:ring-green-500/50 focus:outline-none transition-all shadow-lg shadow-green-500/20 hover:shadow-green-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating account…
                </>
              ) : (
                <>
                  Create Account
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-sm text-zinc-500">
            Already have an account?{' '}
            <Link href="/login" className="text-green-400 hover:text-green-300 font-medium hover:underline transition-colors">
              Sign in
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
