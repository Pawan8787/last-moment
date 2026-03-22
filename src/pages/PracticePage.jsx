import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const options = [
  { letter: 'A', text: 'The instantaneous momentum of the particle.' },
  { letter: 'B', text: 'The probability density of finding the particle at that location.' },
  { letter: 'C', text: 'The total energy eigenvalue of the stationary state.' },
  { letter: 'D', text: 'The curvature of spacetime induced by the mass of the observer.' },
];

export default function PracticePage() {
  const [selected, setSelected] = useState('B');
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSubmit = () => {
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 3000);
  };

  return (
    <div className="bg-background text-on-background min-h-screen font-body">
      {/* TopNav (simplified for practice) */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md shadow-[0_0_40px_rgba(79,70,229,0.06)] h-16 flex justify-between items-center px-8">
        <div className="flex items-center gap-8">
          <Link to="/dashboard" className="text-xl font-bold tracking-tighter text-on-surface font-headline">NeuroLearn AI</Link>
          <div className="hidden md:flex gap-6 font-headline text-sm font-medium tracking-wide">
            <Link to="/dashboard" className="text-on-surface-variant hover:text-on-surface transition-colors">Modules</Link>
            <Link to="/live" className="text-on-surface-variant hover:text-on-surface transition-colors">Live</Link>
            <Link to="/recorded" className="text-on-surface-variant hover:text-on-surface transition-colors">Library</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-lg transition-all cursor-pointer">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-lg transition-all cursor-pointer">
            <span className="material-symbols-outlined">auto_awesome</span>
          </button>
          <div className="h-8 w-8 rounded-full overflow-hidden border border-outline-variant/30 bg-surface-container-high" />
        </div>
      </nav>

      <main className="pt-24 pb-12 px-6 flex flex-col items-center justify-center min-h-screen">
        <div className="max-w-3xl w-full space-y-8">
          {/* Difficulty & Progress Header */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <span className="text-secondary font-label text-xs uppercase tracking-widest font-semibold">Current Level</span>
                <h2 className="text-2xl font-headline font-bold text-on-surface">Quantum Mechanics III</h2>
              </div>
              <div className="text-right">
                <span className="text-tertiary font-label text-xs uppercase tracking-widest font-semibold">Adaptivity: Advanced</span>
                <div className="flex gap-1 mt-1 justify-end">
                  <div className="h-1.5 w-6 rounded-full bg-primary" />
                  <div className="h-1.5 w-6 rounded-full bg-primary" />
                  <div className="h-1.5 w-6 rounded-full bg-primary" />
                  <div className="h-1.5 w-6 rounded-full bg-outline-variant/30" />
                </div>
              </div>
            </div>
            <div className="relative h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_15px_rgba(163,166,255,0.4)]"
                initial={{ width: 0 }}
                animate={{ width: '66%' }}
                transition={{ duration: 1.2 }}
              />
            </div>
          </motion.div>

          {/* Question Card */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Ambient Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />
            <div className="relative bg-surface-container border border-outline-variant/15 backdrop-blur-xl rounded-xl p-8 md:p-12 shadow-2xl">
              <div className="flex justify-between items-start mb-8">
                <span className="px-3 py-1 bg-surface-variant text-primary text-xs font-bold rounded-full font-label tracking-tighter">QUESTION 14/20</span>
                <button className="flex items-center gap-2 text-tertiary hover:text-tertiary-fixed-dim transition-colors cursor-pointer">
                  <span className="material-symbols-outlined text-sm">psychology</span>
                  <span className="font-label text-sm font-semibold">Ask AI Hint</span>
                </button>
              </div>
              <h1 className="text-xl md:text-2xl font-headline font-semibold text-on-surface leading-relaxed mb-10">
                In the context of the Schrödinger equation, what physical property does the square of the absolute value of the wave function, |ψ|², represent at a given point in space?
              </h1>

              {/* Options */}
              <div className="grid gap-4">
                {options.map((opt) => (
                  <button
                    key={opt.letter}
                    onClick={() => setSelected(opt.letter)}
                    className={`group/opt flex items-center text-left p-5 rounded-xl transition-all duration-300 cursor-pointer ${
                      selected === opt.letter
                        ? 'bg-surface-container-highest border border-primary/40'
                        : 'bg-surface-container-low hover:bg-surface-bright border border-transparent hover:border-outline-variant/20'
                    }`}
                  >
                    <div className={`h-10 w-10 shrink-0 flex items-center justify-center rounded-lg font-headline font-bold transition-colors ${
                      selected === opt.letter
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-variant group-hover/opt:bg-primary/20 text-on-surface-variant group-hover/opt:text-primary'
                    }`}>
                      {opt.letter}
                    </div>
                    <span className={`ml-4 font-body font-medium ${
                      selected === opt.letter ? 'text-on-surface' : 'text-on-surface-variant group-hover/opt:text-on-surface'
                    }`}>
                      {opt.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-6 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/dashboard" className="flex items-center gap-2 text-on-surface-variant hover:text-error transition-colors px-6 py-3 rounded-full hover:bg-error-container/10">
              <span className="material-symbols-outlined">exit_to_app</span>
              <span className="font-label font-semibold text-sm">Finish Session</span>
            </Link>
            <div className="flex gap-4 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-8 py-3 rounded-full border border-outline-variant/20 text-on-surface font-label font-semibold hover:bg-surface-container-high transition-all cursor-pointer">
                Skip
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 md:flex-none px-12 py-3 rounded-full bg-gradient-to-r from-primary to-primary-dim text-on-primary font-label font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95 cursor-pointer"
              >
                Submit Answer
              </button>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Focus Mode Indicator */}
      <div className="fixed bottom-8 left-8 hidden lg:block">
        <div className="bg-surface-container-low/60 backdrop-blur-lg border border-outline-variant/10 p-4 rounded-xl flex items-center gap-4">
          <div className="h-10 w-10 bg-secondary-container rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary">speed</span>
          </div>
          <div>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Focus Mode</p>
            <p className="text-sm text-on-surface font-semibold">Active Engine</p>
          </div>
        </div>
      </div>

      {/* Feedback Toast */}
      <motion.div
        className="fixed bottom-8 right-8 pointer-events-none"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showFeedback ? 1 : 0, y: showFeedback ? 0 : 20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-surface-bright border border-outline-variant/20 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-tertiary/20 flex items-center justify-center text-tertiary">
            <span className="material-symbols-outlined">check_circle</span>
          </div>
          <div>
            <p className="text-on-surface font-bold">Correct!</p>
            <p className="text-xs text-on-surface-variant">Difficulty adjusted for next question.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
