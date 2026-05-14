'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain, Mail, Lock, Eye, EyeOff, User, Shield,
  Stethoscope, Heart, Activity, ArrowRight, Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

// ─── TYPES ───

interface AuthPageProps {
  onLogin: (email: string, password: string, remember: boolean) => Promise<{ success: boolean; error?: string; user?: { id: string; name: string; email: string } }>;
  onSignup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string; user?: { id: string; name: string; email: string } }>;
  onGoogleSignIn: () => Promise<void>;
  isLoading: boolean;
}

type AuthView = 'login' | 'signup';

// ─── PASSWORD STRENGTH ───

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  if (!password) return { score: 0, label: '', color: '' };
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score: 20, label: 'Weak', color: 'bg-rose-500' };
  if (score <= 2) return { score: 40, label: 'Fair', color: 'bg-orange-500' };
  if (score <= 3) return { score: 60, label: 'Good', color: 'bg-amber-500' };
  if (score <= 4) return { score: 80, label: 'Strong', color: 'bg-emerald-500' };
  return { score: 100, label: 'Excellent', color: 'bg-teal-500' };
}

// ─── FLOATING ICON COMPONENT ───

function FloatingIcon({ icon, className, delay }: { icon: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div
      className={`absolute opacity-20 text-white ${className}`}
      style={{
        animation: `float 6s ease-in-out infinite`,
        animationDelay: `${delay || 0}s`,
      }}
    >
      {icon}
    </div>
  );
}

// ─── GOOGLE SVG ICON ───

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

// ─── MAIN AUTH PAGE COMPONENT ───

export default function AuthPage({ onLogin, onSignup, onGoogleSignIn, isLoading }: AuthPageProps) {
  const [view, setView] = useState<AuthView>('login');
  const [error, setError] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRemember, setLoginRemember] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordStrength = getPasswordStrength(signupPassword);

  // ── HANDLE LOGIN ──
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setError('Please fill in all fields');
      return;
    }

    const result = await onLogin(loginEmail, loginPassword, loginRemember);
    if (!result.success) {
      setError(result.error || 'Login failed. Please try again.');
    }
  };

  // ── HANDLE SIGNUP ──
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim() || !signupConfirmPassword.trim()) {
      setError('Please fill in all fields');
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (signupPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!agreeTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy');
      return;
    }

    const result = await onSignup(signupName, signupEmail, signupPassword);
    if (!result.success) {
      setError(result.error || 'Account creation failed. Please try again.');
    }
  };

  // ── SWITCH VIEW ──
  const switchView = (newView: AuthView) => {
    setError('');
    setView(newView);
  };

  return (
    <div className="min-h-screen flex">
      {/* ── LEFT SIDE: Visual / Branding ── */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#0d9488] to-[#059669]">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Floating medical icons */}
        <FloatingIcon icon={<Stethoscope className="w-10 h-10" />} className="top-[15%] left-[10%]" delay={0} />
        <FloatingIcon icon={<Brain className="w-12 h-12" />} className="top-[25%] right-[15%]" delay={1.5} />
        <FloatingIcon icon={<Heart className="w-9 h-9" />} className="top-[60%] left-[20%]" delay={3} />
        <FloatingIcon icon={<Activity className="w-11 h-11" />} className="bottom-[20%] right-[10%]" delay={2} />
        <FloatingIcon icon={<Shield className="w-8 h-8" />} className="top-[45%] left-[5%]" delay={4} />
        <FloatingIcon icon={<Stethoscope className="w-7 h-7" />} className="bottom-[35%] left-[40%]" delay={1} />

        {/* Particle dots */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-white/30 rounded-full"
            style={{
              top: `${10 + Math.random() * 80}%`,
              left: `${5 + Math.random() * 90}%`,
              animation: `particle-float ${6 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}

        {/* Large decorative gradient circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-cyan-400/10 rounded-full blur-2xl" />

        {/* Hero content area */}
        <div className="relative z-10 flex flex-col justify-center items-center w-full px-12">
          {/* Logo and branding */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl mb-6">
              <Brain className="w-10 h-10 text-white brain-wave" />
            </div>
            <h1 className="text-5xl font-extrabold text-white tracking-tight mb-2">
              NeuroMed AI
            </h1>
            <p className="text-teal-100/70 text-sm tracking-[0.25em] uppercase font-medium">
              Advanced Medical Diagnostics
            </p>
          </div>

          {/* Glassmorphism card */}
          <div className="glass-card rounded-2xl p-8 max-w-md w-full text-center">
            <h2 className="text-xl font-bold text-white mb-3">
              AI-Powered Clinical Intelligence
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Leverage cutting-edge AI for medical image analysis, symptom assessment, and drug interaction checking. Trusted by healthcare professionals worldwide.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-2">
                  <Activity className="w-5 h-5 text-teal-300" />
                </div>
                <p className="text-white/80 text-xs font-medium">Image Analysis</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-2">
                  <Stethoscope className="w-5 h-5 text-emerald-300" />
                </div>
                <p className="text-white/80 text-xs font-medium">Symptom Check</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-2">
                  <Shield className="w-5 h-5 text-cyan-300" />
                </div>
                <p className="text-white/80 text-xs font-medium">Drug Safety</p>
              </div>
            </div>
          </div>

          {/* Gradient shapes for medical imagery */}
          <div className="mt-10 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-teal-400 animate-pulse" />
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* ── RIGHT SIDE: Form Area ── */}
      <div className="flex-1 flex items-center justify-center bg-white dark:bg-slate-950 p-6 sm:p-8 lg:p-12">
        {/* Mobile top banner */}
        <div className="lg:hidden absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#0f172a] via-[#0d9488] to-[#059669]" />

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0f172a] via-[#0d9488] to-[#059669] shadow-lg shadow-teal-500/20 mb-3">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-[#0f172a] via-[#0d9488] to-[#059669] bg-clip-text text-transparent">
              NeuroMed AI
            </h1>
            <p className="text-xs text-muted-foreground mt-1 tracking-widest uppercase">Advanced Medical Diagnostics</p>
          </div>

          <AnimatePresence mode="wait">
            {view === 'login' ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <Card className="border-0 shadow-none bg-transparent">
                  <CardHeader className="px-0 pt-0">
                    <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                      Welcome back
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Sign in to your account to continue
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="px-0 pb-0">
                    <form onSubmit={handleLogin} className="space-y-4">
                      {/* Error message */}
                      <AnimatePresence>
                        {error && (
                          <motion.div
                            initial={{ opacity: 0, y: -10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -10, height: 0 }}
                            className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm"
                          >
                            {error}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Email */}
                      <div className="space-y-2">
                        <Label htmlFor="login-email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Email
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="login-email"
                            type="email"
                            placeholder="you@example.com"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            className="pl-10 h-11 bg-slate-50/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:border-teal-400 focus:ring-teal-400/20 transition-all duration-200"
                            autoComplete="email"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div className="space-y-2">
                        <Label htmlFor="login-password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Password
                        </Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="login-password"
                            type={showLoginPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="pl-10 pr-10 h-11 bg-slate-50/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:border-teal-400 focus:ring-teal-400/20 transition-all duration-200"
                            autoComplete="current-password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowLoginPassword(!showLoginPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                          >
                            {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Remember me */}
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="remember"
                          checked={loginRemember}
                          onCheckedChange={(checked) => setLoginRemember(checked === true)}
                          className="data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
                        />
                        <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer select-none">
                          Remember me for 30 days
                        </Label>
                      </div>

                      {/* Sign in button */}
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-11 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-200 group"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-0.5 transition-transform" />
                        )}
                        {isLoading ? 'Signing in...' : 'Sign In'}
                      </Button>

                      {/* Divider */}
                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                        </div>
                        <div className="relative flex justify-center text-xs">
                          <span className="px-3 bg-white dark:bg-slate-950 text-muted-foreground">or continue with</span>
                        </div>
                      </div>

                      {/* Google sign in */}
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full h-11 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 font-medium"
                        onClick={onGoogleSignIn}
                        disabled={isLoading}
                      >
                        <GoogleIcon />
                        Continue with Google
                      </Button>

                      {/* Switch to signup */}
                      <p className="text-center text-sm text-muted-foreground mt-6">
                        Don&apos;t have an account?{' '}
                        <button
                          type="button"
                          onClick={() => switchView('signup')}
                          className="font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 transition-colors"
                        >
                          Create Account
                        </button>
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <Card className="border-0 shadow-none bg-transparent">
                  <CardHeader className="px-0 pt-0">
                    <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">
                      Create your account
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Get started with NeuroMed AI today
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="px-0 pb-0">
                    <form onSubmit={handleSignup} className="space-y-4">
                      {/* Error message */}
                      <AnimatePresence>
                        {error && (
                          <motion.div
                            initial={{ opacity: 0, y: -10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -10, height: 0 }}
                            className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm"
                          >
                            {error}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Full name */}
                      <div className="space-y-2">
                        <Label htmlFor="signup-name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Full Name
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="signup-name"
                            type="text"
                            placeholder="Dr. Jane Smith"
                            value={signupName}
                            onChange={(e) => setSignupName(e.target.value)}
                            className="pl-10 h-11 bg-slate-50/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:border-teal-400 focus:ring-teal-400/20 transition-all duration-200"
                            autoComplete="name"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <Label htmlFor="signup-email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Email
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="signup-email"
                            type="email"
                            placeholder="you@example.com"
                            value={signupEmail}
                            onChange={(e) => setSignupEmail(e.target.value)}
                            className="pl-10 h-11 bg-slate-50/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:border-teal-400 focus:ring-teal-400/20 transition-all duration-200"
                            autoComplete="email"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div className="space-y-2">
                        <Label htmlFor="signup-password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Password
                        </Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="signup-password"
                            type={showSignupPassword ? 'text' : 'password'}
                            placeholder="Create a strong password"
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                            className="pl-10 pr-10 h-11 bg-slate-50/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:border-teal-400 focus:ring-teal-400/20 transition-all duration-200"
                            autoComplete="new-password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowSignupPassword(!showSignupPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                          >
                            {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Password strength indicator */}
                        {signupPassword && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-1.5 pt-1"
                          >
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map((level) => (
                                <div
                                  key={level}
                                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                                    passwordStrength.score >= level * 20
                                      ? passwordStrength.color
                                      : 'bg-slate-200 dark:bg-slate-800'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className={`text-xs font-medium ${
                              passwordStrength.label === 'Weak' ? 'text-rose-500' :
                              passwordStrength.label === 'Fair' ? 'text-orange-500' :
                              passwordStrength.label === 'Good' ? 'text-amber-500' :
                              passwordStrength.label === 'Strong' ? 'text-emerald-500' :
                              'text-teal-500'
                            }`}>
                              {passwordStrength.label}
                            </p>
                          </motion.div>
                        )}
                      </div>

                      {/* Confirm password */}
                      <div className="space-y-2">
                        <Label htmlFor="signup-confirm" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          Confirm Password
                        </Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="signup-confirm"
                            type={showConfirmPassword ? 'text' : 'password'}
                            placeholder="Confirm your password"
                            value={signupConfirmPassword}
                            onChange={(e) => setSignupConfirmPassword(e.target.value)}
                            className={`pl-10 pr-10 h-11 bg-slate-50/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 focus:border-teal-400 focus:ring-teal-400/20 transition-all duration-200 ${
                              signupConfirmPassword && signupPassword !== signupConfirmPassword
                                ? 'border-rose-300 dark:border-rose-700 focus:border-rose-400 focus:ring-rose-400/20'
                                : ''
                            } ${
                              signupConfirmPassword && signupPassword === signupConfirmPassword
                                ? 'border-emerald-300 dark:border-emerald-700'
                                : ''
                            }`}
                            autoComplete="new-password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                          >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        {signupConfirmPassword && signupPassword !== signupConfirmPassword && (
                          <p className="text-xs text-rose-500">Passwords do not match</p>
                        )}
                        {signupConfirmPassword && signupPassword === signupConfirmPassword && signupPassword.length > 0 && (
                          <p className="text-xs text-emerald-500">Passwords match</p>
                        )}
                      </div>

                      {/* Terms checkbox */}
                      <div className="flex items-start gap-2 pt-1">
                        <Checkbox
                          id="terms"
                          checked={agreeTerms}
                          onCheckedChange={(checked) => setAgreeTerms(checked === true)}
                          className="mt-0.5 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
                        />
                        <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer select-none leading-relaxed">
                          I agree to the{' '}
                          <span className="text-teal-600 dark:text-teal-400 font-medium hover:underline cursor-pointer">
                            Terms of Service
                          </span>{' '}
                          and{' '}
                          <span className="text-teal-600 dark:text-teal-400 font-medium hover:underline cursor-pointer">
                            Privacy Policy
                          </span>
                        </Label>
                      </div>

                      {/* Create account button */}
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-11 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-200 group"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-0.5 transition-transform" />
                        )}
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                      </Button>

                      {/* Divider */}
                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                        </div>
                        <div className="relative flex justify-center text-xs">
                          <span className="px-3 bg-white dark:bg-slate-950 text-muted-foreground">or continue with</span>
                        </div>
                      </div>

                      {/* Google sign in */}
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full h-11 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 font-medium"
                        onClick={onGoogleSignIn}
                        disabled={isLoading}
                      >
                        <GoogleIcon />
                        Continue with Google
                      </Button>

                      {/* Switch to login */}
                      <p className="text-center text-sm text-muted-foreground mt-6">
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => switchView('login')}
                          className="font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 transition-colors"
                        >
                          Sign In
                        </button>
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer text */}
          <p className="text-center text-xs text-muted-foreground/50 mt-8">
            By continuing, you agree to NeuroMed AI&apos;s Terms of Service.
          </p>
        </div>
      </div>
    </div>
  );
}
