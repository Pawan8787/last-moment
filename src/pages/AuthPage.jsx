import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useAppStore from '../store/appStore';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loginAction = useAppStore((s) => s.login);
  const signupAction = useAppStore((s) => s.signup);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await loginAction(email, password);
      } else {
        await signupAction(name, email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-mesh font-body text-on-surface min-h-screen flex flex-col items-center justify-center p-6">
      {/* Particle Effects */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-tertiary rounded-full blur-[1px] animate-float" />
        <div className="absolute top-3/4 left-1/3 w-2 h-2 bg-primary rounded-full blur-[2px] animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-secondary rounded-full blur-[1px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 right-1/3 w-1.5 h-1.5 bg-primary-dim rounded-full blur-[1px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <main className="w-full max-w-[480px] relative z-10">
        {/* Brand Identity */}
        <motion.header
          className="text-center mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center p-4 rounded-xl bg-surface-container-high mb-6 shadow-2xl">
            <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          </div>
          <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-on-surface mb-2">NeuroLearn AI</h1>
          <p className="font-label text-on-surface-variant tracking-wide uppercase text-xs">Unlock your cognitive potential</p>
        </motion.header>

        {/* Auth Card */}
        <motion.section
          className="glass-card rounded-[2rem] p-8 md:p-10 border border-outline-variant/15 neon-glow transition-all duration-500"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Auth Toggle */}
          <div className="flex items-center p-1 bg-surface-container-lowest rounded-full mb-10 relative">
            <button
              className={`flex-1 py-3 text-sm font-semibold z-10 transition-colors cursor-pointer ${mode === 'login' ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
              onClick={() => { setMode('login'); setError(''); }}
            >
              Login
            </button>
            <button
              className={`flex-1 py-3 text-sm font-semibold z-10 transition-colors cursor-pointer ${mode === 'signup' ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
              onClick={() => { setMode('signup'); setError(''); }}
            >
              Signup
            </button>
            <motion.div
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary/20 backdrop-blur-md border border-primary/20 rounded-full"
              animate={{ left: mode === 'login' ? '4px' : 'calc(50% + 0px)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button className="flex items-center justify-center gap-3 py-3 rounded-xl bg-surface-container-high hover:bg-surface-bright transition-all duration-300 group border border-outline-variant/10 cursor-pointer">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-sm font-medium text-on-surface">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-3 rounded-xl bg-surface-container-high hover:bg-surface-bright transition-all duration-300 group border border-outline-variant/10 cursor-pointer">
              <svg className="w-5 h-5 fill-on-surface-variant group-hover:fill-on-surface transition-colors" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.412-4.041-1.412-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="text-sm font-medium text-on-surface">GitHub</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] flex-1 bg-outline-variant/20" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Or continue with</span>
            <div className="h-[1px] flex-1 bg-outline-variant/20" />
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm text-center"
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {mode === 'signup' && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <label className="font-label text-xs font-semibold text-secondary tracking-wider uppercase ml-1" htmlFor="name">Full Name</label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors text-xl">person</span>
                    <input
                      className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/30 transition-all outline-none"
                      id="name"
                      placeholder="Your full name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required={mode === 'signup'}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="font-label text-xs font-semibold text-secondary tracking-wider uppercase ml-1" htmlFor="email">Email Address</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors text-xl">mail</span>
                <input
                  className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/30 transition-all outline-none"
                  id="email"
                  placeholder="name@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="font-label text-xs font-semibold text-secondary tracking-wider uppercase" htmlFor="password">Password</label>
                {mode === 'login' && (
                  <a className="text-[11px] font-bold text-tertiary hover:text-on-surface transition-colors cursor-pointer" href="#">Forgot Password?</a>
                )}
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors text-xl">lock</span>
                <input
                  className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 text-on-surface placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/30 transition-all outline-none"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>
            </div>

            <button
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary font-bold text-sm tracking-wide shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-[0.98] transition-all duration-200 mt-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                mode === 'login' ? 'Sign In to Portal' : 'Create Account'
              )}
            </button>
          </form>

          <footer className="mt-8 text-center">
            <p className="text-xs text-on-surface-variant">
              By continuing, you agree to our{' '}
              <a className="text-on-surface underline decoration-primary/30 hover:decoration-primary transition-all" href="#">Terms of Service</a>
              {' '}and{' '}
              <a className="text-on-surface underline decoration-primary/30 hover:decoration-primary transition-all" href="#">Privacy Policy</a>.
            </p>
          </footer>
        </motion.section>

        {/* Decorative Elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
      </main>

      {/* Footer Links */}
      <nav className="mt-12 flex gap-8">
        <a className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-tertiary transition-colors" href="#">Support</a>
        <a className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-tertiary transition-colors" href="#">Documentation</a>
        <a className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-tertiary transition-colors" href="#">System Status</a>
      </nav>
    </div>
  );
}
