import { motion } from 'framer-motion';
import useAppStore from '../store/appStore';

const weekDays = [
  { day: 'M', total: 40, filled: 30 },
  { day: 'T', total: 65, filled: 50 },
  { day: 'W', total: 90, filled: 80 },
  { day: 'T', total: 55, filled: 20 },
  { day: 'F', total: 75, filled: 60 },
  { day: 'S', total: 30, filled: 10 },
];

const weakTopics = [
  { title: 'Recursive Bayesian Estimators', desc: 'Struggled with 4 out of 5 practice problems.', color: 'bg-error-dim' },
  { title: 'Latent Semantic Analysis', desc: 'Concept clarity score: 42% (Below average).', color: 'bg-secondary' },
];

const suggestions = [
  { icon: 'auto_fix_high', iconColor: 'text-tertiary', title: 'Review "Markov Chains" for 15 mins', desc: 'Your retention for this topic is dropping. A quick review will boost your score by ~12%.' },
  { icon: 'smart_toy', iconColor: 'text-secondary', title: 'Practice Live: Neural Dynamics', desc: 'Join the live session in 20 mins to clarify the backpropagation module.' },
  { icon: 'lightbulb', iconColor: 'text-primary', title: 'Read: The Future of Transformers', desc: 'Suggested reading based on your interest in Attention Mechanisms.' },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }) };

export default function DashboardPage() {
  const user = useAppStore((s) => s.user);

  return (
    <>
      {/* Welcome Header */}
      <motion.header className="mb-12 flex justify-between items-end" initial="hidden" animate="visible" variants={fadeUp}>
        <div>
          <h1 className="text-5xl font-extrabold font-headline tracking-tight text-on-surface mb-2">Welcome, {user.name}</h1>
          <p className="text-on-surface-variant text-lg">Your cognitive journey is 64% complete for this week.</p>
        </div>
        <div className="flex gap-4">
          <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-secondary">Streak</p>
              <p className="text-xl font-bold text-on-surface">{user.streak} Days</p>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Hero: Continue Learning */}
        <motion.section className="col-span-12 lg:col-span-8" initial="hidden" animate="visible" custom={1} variants={fadeUp}>
          <div className="relative overflow-hidden rounded-3xl bg-surface-container h-80 flex items-center group">
            <div className="absolute inset-0 opacity-40 bg-gradient-to-r from-surface-container via-transparent to-transparent z-10" />
            <img
              alt="Abstract Neural Network"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmN1mNXkGLzT5qoAg_6nokLoO0eo6RYkiVlE6381qAi0R2aMbZ2J2Rq241YjXMayM5yUnXeNgreiBcX_WLg2ri2sK6m9Dv3HzI7SMCD19o7oZhWaF5H5Zut4-jG7mtX7nzYfU2Caxhfkxf7GBtgzcKPy-SpQUMVXo2OIP3ph02Ta4SJbhSBO_ZDhrJOqZ5EcS3qJxy1Cw86C2VHIhcC26OngTFaS_1mEKQ-4UTktLd4Yzg-bHLfsrC35ihBJQCGf7prvjobMxr8S5Z"
            />
            <div className="relative z-20 px-12 max-w-lg">
              <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 inline-block">Module 4: Advanced Heuristics</span>
              <h2 className="text-4xl font-bold font-headline text-on-surface mb-4 leading-tight">Neural Architectures & Cognitive Flow</h2>
              <div className="flex items-center gap-6 mb-8">
                <div className="flex-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                    initial={{ width: 0 }}
                    animate={{ width: '72%' }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                  />
                </div>
                <span className="text-sm font-bold text-primary">72%</span>
              </div>
              <button className="px-8 py-3 bg-on-surface text-surface rounded-full font-bold text-sm hover:bg-primary-fixed transition-colors cursor-pointer">
                Continue Learning
              </button>
            </div>
          </div>
        </motion.section>

        {/* Weekly Activity */}
        <motion.section className="col-span-12 lg:col-span-4" initial="hidden" animate="visible" custom={2} variants={fadeUp}>
          <div className="bg-surface-container-low rounded-3xl p-8 h-full flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-headline font-bold text-xl text-on-surface">Weekly Activity</h3>
              <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">more_horiz</span>
            </div>
            <div className="flex-1 flex items-end justify-between gap-2 px-2">
              {weekDays.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group w-full">
                  <div
                    className="w-full bg-primary/10 rounded-t-lg relative transition-all duration-300 group-hover:bg-primary/20"
                    style={{ height: `${d.total}%` }}
                  >
                    <motion.div
                      className="absolute bottom-0 w-full bg-primary/40 rounded-t-lg"
                      initial={{ height: 0 }}
                      animate={{ height: `${d.filled}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                    />
                  </div>
                  <span className={`text-[10px] font-bold uppercase ${i === 2 ? 'text-primary' : 'text-on-surface-variant'}`}>{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Weakness Detection */}
        <motion.section className="col-span-12 lg:col-span-7" initial="hidden" animate="visible" custom={3} variants={fadeUp}>
          <div className="bg-surface-container rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center text-error">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl text-on-surface">Weakness Detection</h3>
                <p className="text-sm text-on-surface-variant">AI has identified 3 topics that need immediate review.</p>
              </div>
            </div>
            <div className="space-y-4">
              {weakTopics.map((t, i) => (
                <div key={i} className="bg-surface-container-low p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-surface-variant transition-colors">
                  <div className="flex items-center gap-6">
                    <div className={`w-2 h-12 ${t.color} rounded-full`} />
                    <div>
                      <h4 className="font-bold text-on-surface">{t.title}</h4>
                      <p className="text-xs text-on-surface-variant mt-1">{t.desc}</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* AI Suggestions */}
        <motion.section className="col-span-12 lg:col-span-5" initial="hidden" animate="visible" custom={4} variants={fadeUp}>
          <div className="bg-surface-container-highest rounded-3xl p-8 border border-outline-variant/10 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-headline font-bold text-xl text-on-surface">Top AI Suggestions</h3>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_#8ce7ff]" />
                <div className="w-2 h-2 rounded-full bg-tertiary/20" />
              </div>
            </div>
            <div className="space-y-6">
              {suggestions.map((s, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className={`material-symbols-outlined ${s.iconColor} mt-1`}>{s.icon}</span>
                  <div>
                    <h4 className="font-semibold text-on-surface text-sm">{s.title}</h4>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 bg-surface-container-low border border-outline-variant/20 rounded-2xl text-on-surface font-bold text-sm hover:bg-surface-bright transition-all cursor-pointer">
              View Personalized Roadmap
            </button>
          </div>
        </motion.section>
      </div>

      {/* Floating Assistant Bubble */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-on-primary shadow-[0_10px_40px_rgba(163,166,255,0.4)] hover:scale-110 active:scale-90 transition-transform cursor-pointer">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
        </button>
      </div>
    </>
  );
}
