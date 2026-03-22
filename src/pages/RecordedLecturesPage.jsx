import { useState } from 'react';

const tabs = ['Auto Notes', 'AI Quiz', 'Transcript'];

export default function RecordedLecturesPage() {
  const [activeTab, setActiveTab] = useState('Auto Notes');

  return (
    <>
      {/* Header Info */}
      <div className="flex justify-between items-end mb-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary text-[10px] font-bold uppercase tracking-widest border border-outline-variant/10">Module 04</span>
            <span className="text-on-surface-variant text-xs">• Advanced Quantum Neural Architectures</span>
          </div>
          <h1 className="text-3xl font-bold font-headline text-on-surface tracking-tight leading-tight">Temporal Dynamics in Deep Learning Systems</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-outline-variant/15 text-xs font-medium text-on-surface-variant hover:bg-surface-container transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">share</span> Share Lecture
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high border border-outline-variant/10 text-xs font-medium text-primary hover:bg-surface-bright transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">download</span> Resources
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Left: Video Player */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Video Player */}
          <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-surface-container-lowest border border-outline-variant/10">
            <div className="aspect-video relative overflow-hidden">
              <img
                className="w-full h-full object-cover"
                alt="Neural network visualization"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuABDykVGE1jifpPqToOaQq4QvFZEtj4oFAOESEfQY91ecdUuC8LkT2Qq5bpW_lOPGC9M8CVaq6S6t2JLa-sIQLQYUPCWgoAuktYphFMbACxy0-9lNnU1oQr67HWlmayLusCqRiuTATVJJyM3ecb0Wwze6T6CNo_yH5BiEojnVzC2dBEwg0iBvpg4L8WxWI3MZ0I5VqqeZYcZjDpSK74c5KrWXh4hLcDmpQAbSh58IhSqYwdI9LAx5XQH4C6DTt3oyvEoXJMi1LlPxM2"
              />
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full glass-panel border border-white/20 flex items-center justify-center text-white transform group-hover:scale-110 transition-transform shadow-2xl cursor-pointer">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </button>
              </div>
              {/* Progress Bar */}
              <div className="absolute bottom-16 left-8 right-8 h-1 bg-white/20 rounded-full overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-1/3 h-full bg-gradient-to-r from-primary to-secondary relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg" />
                </div>
              </div>
              {/* Controls */}
              <div className="absolute bottom-4 left-8 right-8 flex justify-between items-center text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-6">
                  <span className="material-symbols-outlined cursor-pointer hover:text-white">skip_previous</span>
                  <span className="material-symbols-outlined cursor-pointer hover:text-white">play_circle</span>
                  <span className="material-symbols-outlined cursor-pointer hover:text-white">skip_next</span>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">volume_up</span>
                    <div className="w-16 h-1 bg-white/20 rounded-full"><div className="w-2/3 h-full bg-white rounded-full" /></div>
                  </div>
                  <span className="text-[11px] font-mono tracking-wider">12:45 / 45:00</span>
                </div>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 px-3 py-1 rounded bg-primary/20 border border-primary/30 text-[10px] font-bold uppercase cursor-pointer">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> AI Analysis On
                  </button>
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-white">closed_caption</span>
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-white">settings</span>
                  <span className="material-symbols-outlined text-sm cursor-pointer hover:text-white">fullscreen</span>
                </div>
              </div>
              {/* AI Timestamp Markers */}
              <div className="absolute bottom-[68px] left-8 right-8 flex opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute left-1/4 group/tip">
                  <div className="w-2 h-2 rounded-full bg-secondary ring-4 ring-secondary/20 cursor-pointer" />
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-32 glass-panel p-2 rounded-xl text-[10px] opacity-0 group-hover/tip:opacity-100 transition-opacity pointer-events-none">
                    <p className="font-bold text-secondary mb-1">Key Formula</p>
                    <p className="text-on-surface-variant">Schrödinger's Wave Equation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Doubt Input */}
          <div className="bg-surface-container rounded-2xl p-5 border border-outline-variant/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary text-xl">contact_support</span>
            </div>
            <div className="flex-1">
              <input className="w-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-on-surface-variant/40 outline-none" placeholder="Ask a doubt at 12:45... e.g. 'Explain the previous step'" type="text" />
            </div>
            <button className="p-2.5 rounded-xl bg-surface-container-highest text-primary hover:bg-surface-bright transition-all cursor-pointer">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>

          {/* Key Concepts Bento */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: 'psychology_alt', tag: 'Core Concept', title: 'Backpropagation through Time (BPTT)', desc: 'Understanding gradients in recursive loops.', color: 'tertiary' },
              { icon: 'functions', tag: 'Key Formula', title: 'Gradient Vanishing Point', desc: 'δt = (W_rec^T)^T-t · δ_T', color: 'secondary' },
              { icon: 'menu_book', tag: 'Reference', title: 'Bengio et al. (1994)', desc: 'Foundational paper on BPTT limitations.', color: 'primary' },
            ].map((c, i) => (
              <div key={i} className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg bg-${c.color}/10 text-${c.color}`}>
                    <span className="material-symbols-outlined text-lg">{c.icon}</span>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">{c.tag}</h3>
                </div>
                <p className="text-sm font-medium leading-relaxed mb-3">{c.title}</p>
                <p className="text-xs text-on-surface-variant/70 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: AI Interaction Panel */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Tabs Container */}
          <div className="bg-surface-container rounded-3xl border border-outline-variant/10 flex flex-col h-[740px]">
            {/* Tabs Header */}
            <div className="p-2 bg-surface-container-low rounded-t-3xl flex items-center">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-tighter transition-all flex flex-col items-center gap-1 cursor-pointer ${
                    activeTab === tab ? 'text-primary bg-surface-container-highest rounded-2xl shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{tab === 'Auto Notes' ? 'description' : tab === 'AI Quiz' ? 'quiz' : 'insights'}</span>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Summary */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-secondary">AI Summary</h4>
                  <span className="text-[10px] text-on-surface-variant bg-surface-variant px-2 py-0.5 rounded">Updated 2m ago</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  The lecture explores the critical challenge of long-term dependency in recurrent neural networks. Dr. Aris focuses on how vanishing gradients hinder memory retention.
                </p>
              </section>

              {/* Formulas */}
              <section>
                <h4 className="text-xs font-black uppercase tracking-widest text-tertiary mb-4">Formulas Extracted</h4>
                <div className="space-y-3">
                  <div className="p-4 bg-surface-variant/50 rounded-2xl border border-outline-variant/10">
                    <p className="text-[10px] text-tertiary mb-1 font-bold">RECURRENT STATE UPDATE</p>
                    <p className="text-lg font-mono text-on-surface tracking-tighter">h_t = σ(Wh_h h&#123;t-1&#125; + Wh_x x_t + b_h)</p>
                  </div>
                  <div className="p-4 bg-surface-variant/50 rounded-2xl border border-outline-variant/10">
                    <p className="text-[10px] text-tertiary mb-1 font-bold">LOSS GRADIENT</p>
                    <p className="text-lg font-mono text-on-surface tracking-tighter">∂L/∂W = ∑ ∂L_t/∂W</p>
                  </div>
                </div>
              </section>

              {/* Key Takeaways */}
              <section>
                <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Flash Takeaways</h4>
                <ul className="space-y-4">
                  {[
                    'The "temporal" aspect refers to the unfolding of time steps in an RNN.',
                    'LSTMs were designed specifically to solve the "vanishing" problem using gates.',
                    'Gating mechanisms (Forget, Input, Output) provide linear paths for gradient flow.',
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <p className="text-sm text-on-surface-variant leading-snug">{t}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Cross-Module Connection */}
              <div className="mt-8 p-5 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl border border-primary/20">
                <div className="flex items-center gap-3 mb-3">
                  <span className="material-symbols-outlined text-primary">hub</span>
                  <h4 className="text-xs font-bold">AI Insight: Cross-Module Connection</h4>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                  This temporal concept directly links to the <span className="text-secondary font-bold">Attention Mechanisms</span> module. Would you like to see how Transformers handle this without recursion?
                </p>
                <button className="w-full py-2 bg-surface-bright rounded-xl text-xs font-bold text-on-surface hover:bg-surface-variant transition-colors cursor-pointer">Explore Connection</button>
              </div>
            </div>

            {/* Panel Footer */}
            <div className="p-4 bg-surface-container-high border-t border-outline-variant/10 flex items-center gap-3">
              <button className="flex-1 py-2.5 rounded-xl border border-outline-variant/20 text-[11px] font-bold text-on-surface-variant hover:bg-surface-variant transition-all cursor-pointer">Export as PDF</button>
              <button className="flex-1 py-2.5 rounded-xl bg-primary text-on-primary text-[11px] font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity cursor-pointer">Save to Study Hub</button>
            </div>
          </div>

          {/* Next in Sequence */}
          <div className="bg-surface-container rounded-3xl p-6 border border-outline-variant/10">
            <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-4">Next in Sequence</h3>
            <div className="flex gap-4 group cursor-pointer">
              <div className="w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 relative">
                <img className="w-full h-full object-cover" alt="Next lecture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbqOH9bklnwl3S660kAoZUtOawBDKCgb3vc0_Cu8UbiBBg1-uD98TeQTvtD0X5H9SU7i8qxMwE-Pg_EZv9Q1mXojkwhfT8bW8vYaFwYJ2Ka_z5SsXY4kc4nR8rhgFlSyuMSBqzjjGkAL_Z5UA_BI4DUJPaeBCQJBsbUxrzD6aVijevyxmiu85PEl_QlMWpoRYLpfsTJsNvse1F6zexdZEyh6pvjD5onNuK5Bp4nl7eiAoZVDceasQWAZTIQ39E54Gmrh7h_ElGOm6i" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <p className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">Module 05: Attention is All You Need</p>
                <p className="text-[10px] text-on-surface-variant">42 Minutes • Starts in 3h</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating AI Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-14 h-14 rounded-full bg-surface-bright flex items-center justify-center text-primary shadow-2xl border border-primary/20 hover:scale-105 transition-transform group cursor-pointer">
          <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">psychology</span>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-error rounded-full text-[10px] font-bold text-white flex items-center justify-center ring-4 ring-background">2</div>
        </button>
      </div>
    </>
  );
}
