import { useState } from 'react';

const chatMessages = [
  { type: 'system', text: 'Welcome to the Live Class session!' },
  { type: 'received', initials: 'JD', color: 'bg-indigo-500', name: 'James Dalton', time: '14:02', text: 'Can you explain the vanishing gradient problem again in the context of RNNs?' },
  { type: 'sent', text: "I think it's because the gradients get multiplied by small weights repeatedly during backprop.", time: '14:05' },
  { type: 'ai', name: 'Neuro Assistant', text: 'Correct, @You! In deep networks, the gradient effectively "shrinks" as it propagates back, making early layers learn very slowly.' },
  { type: 'received', initials: 'SL', color: 'bg-tertiary-dim', name: 'Sarah Ling', time: '14:08', text: 'Is that why we use LSTM or GRU?' },
];

export default function LiveClassPage() {
  const [chatTab, setChatTab] = useState('chat');
  const [chatInput, setChatInput] = useState('');

  return (
    <div className="min-h-screen bg-background text-on-surface font-body overflow-hidden flex">
      {/* Video Feed Area */}
      <section className="flex-grow p-6 flex flex-col gap-4 overflow-y-auto">
        {/* Header Info */}
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="bg-error/20 text-error px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase flex items-center gap-1 neon-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" /> LIVE
              </span>
              <h1 className="text-xl font-headline font-bold text-on-surface">Advanced Neural Networks: Architectures & Optimization</h1>
            </div>
            <p className="text-on-surface-variant text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-base">person</span>
              Dr. Aris Thorne • 1,248 students watching
            </p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-lg text-sm font-medium hover:bg-surface-bright transition-colors cursor-pointer">
              <span className="material-symbols-outlined">group</span> Participants
            </button>
            <button className="flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary/20 transition-colors cursor-pointer">
              <span className="material-symbols-outlined">front_hand</span> Raise Hand
            </button>
          </div>
        </div>

        {/* Main Video Player */}
        <div className="relative flex-grow rounded-2xl overflow-hidden bg-surface-container-lowest group shadow-2xl min-h-[400px]">
          <img
            alt="Teacher explaining neural networks"
            className="w-full h-full object-cover opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu_iZH0PKzZw2co5J_zIN-DjrZzu4WKV1oLYlupY9x28wsNtjTRaJA-m0r7M5bheGf8veAC4uOf7n7P3dhnmh4-uECtc71IJXVgoLEgvsZooN2h5x1XRZr0EHGaYJ6XKtPee7sQNnRHunaHITHXFwij0_1XyM_kywRKC7_mjGDZYk-B32k2K-yJZCvGm_3kmFDo0imI5w0-DXGmSvHjeRhTWO43RcZKSbDhAnh7bzT8OkmShnILg4yFo-LKMr9Cciu8HWTnDlkWRq5"
          />
          {/* PIP Teacher */}
          <div className="absolute bottom-6 left-6 w-48 h-32 rounded-xl overflow-hidden border-2 border-primary/40 shadow-xl glass-panel">
            <img
              alt="Dr Aris Thorne"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWvsYqiJFQ12RLFjDhlFX62Ou1mTOYZXfN__yAxjx6k9F59GLCXWPabk4TbJa3RdVbewpZQJDGiE7DpHnAQ7QKo6UiOF_tE_U5lGAGDkLAcAVo1eRQWzi1_CEqV4bn2S8SwgXqx0n2BNX0E1EE2Fy6YbLbLyYc628QBnWpSiMo3DOYTDng9WBsk-CCqI7X8p-Hmpf4Tz_cROw31m-9dcQvPWMkOI2MRE2JBFjNHOS9l_eMpjPh28mOjUU7JaTRwtkWwMliC8mNYqmI"
            />
            <div className="absolute bottom-2 left-2 bg-surface-container-lowest/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold">DR. ARIS THORNE</div>
          </div>

          {/* Playback Controls */}
          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-6">
                <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">pause</span>
                <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">volume_up</span>
                <div className="w-32 h-1 bg-outline-variant/30 rounded-full relative">
                  <div className="absolute inset-y-0 left-0 w-3/4 bg-primary rounded-full" />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">closed_caption</span>
                <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">settings</span>
                <span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors">fullscreen</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interaction Bar */}
        <div className="grid grid-cols-4 gap-4">
          <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-secondary font-bold tracking-widest uppercase mb-1">Current Poll</p>
              <p className="text-sm font-medium">Effectiveness of ReLU?</p>
            </div>
            <button className="bg-secondary/20 text-secondary-fixed-dim p-2 rounded-lg hover:bg-secondary/30 transition-all cursor-pointer">
              <span className="material-symbols-outlined">how_to_reg</span>
            </button>
          </div>
          <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-tertiary font-bold tracking-widest uppercase mb-1">Resources</p>
              <p className="text-sm font-medium">Class_Notes_V2.pdf</p>
            </div>
            <button className="bg-tertiary/20 text-tertiary-fixed-dim p-2 rounded-lg hover:bg-tertiary/30 transition-all cursor-pointer">
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
          <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-primary font-bold tracking-widest uppercase mb-1">Live Subtitles</p>
              <p className="text-sm font-medium">English (Auto-gen)</p>
            </div>
            <div className="w-10 h-5 bg-surface-container-high rounded-full relative p-0.5 cursor-pointer">
              <div className="w-4 h-4 bg-primary rounded-full translate-x-5 transition-transform" />
            </div>
          </div>
          <div className="bg-surface-container-highest p-4 rounded-xl border border-primary/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              <div>
                <p className="text-[10px] text-primary font-bold tracking-widest uppercase mb-1">AI Assistant</p>
                <p className="text-sm font-medium">Waiting for question...</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sidebar Panel */}
      <aside className="w-[420px] bg-surface-container-low flex flex-col border-l border-outline-variant/10 shadow-[-10px_0_30px_rgba(0,0,0,0.3)]">
        {/* Tabs */}
        <div className="flex border-b border-outline-variant/10">
          {['Chat', 'AI Doubt Solver', 'Polls'].map((tab) => (
            <button
              key={tab}
              onClick={() => setChatTab(tab.toLowerCase())}
              className={`flex-1 py-4 text-xs font-headline font-bold tracking-widest uppercase transition-colors cursor-pointer ${
                chatTab === tab.toLowerCase() ? 'text-primary border-b-2 border-primary' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Chat Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {chatMessages.map((msg, i) => {
            if (msg.type === 'system') return (
              <div key={i} className="text-center">
                <span className="text-[10px] font-medium bg-surface-container px-3 py-1 rounded-full text-on-surface-variant">{msg.text}</span>
              </div>
            );
            if (msg.type === 'received') return (
              <div key={i} className="flex gap-3">
                <div className={`w-8 h-8 rounded-full ${msg.color} flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white`}>{msg.initials}</div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-on-surface">{msg.name}</span>
                    <span className="text-[10px] text-on-surface-variant">{msg.time}</span>
                  </div>
                  <div className="bg-surface-container p-3 rounded-xl rounded-tl-none text-sm leading-relaxed max-w-[280px]">{msg.text}</div>
                </div>
              </div>
            );
            if (msg.type === 'sent') return (
              <div key={i} className="flex gap-3 flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-secondary-dim flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white">ME</div>
                <div className="space-y-1 items-end flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-on-surface-variant">{msg.time}</span>
                    <span className="text-xs font-bold text-secondary">You</span>
                  </div>
                  <div className="bg-secondary-container/40 border border-secondary/20 p-3 rounded-xl rounded-tr-none text-sm leading-relaxed max-w-[280px] text-on-secondary-container">{msg.text}</div>
                </div>
              </div>
            );
            if (msg.type === 'ai') return (
              <div key={i}>
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-primary/20" /></div>
                  <div className="relative flex justify-center">
                    <span className="bg-surface-container-low px-3 text-[10px] font-bold text-primary tracking-widest uppercase flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">psychology</span> AI Insights
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex-shrink-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-xs text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-primary">{msg.name}</span>
                      <span className="bg-primary/10 text-primary text-[8px] px-1.5 py-0.5 rounded font-bold">MOD</span>
                    </div>
                    <div className="glass-panel border border-primary/10 p-4 rounded-xl rounded-tl-none text-sm leading-relaxed max-w-[280px]">
                      <p className="mb-2">{msg.text}</p>
                      <button className="text-xs text-primary font-bold flex items-center gap-1 hover:underline cursor-pointer">
                        See Visualization <span className="material-symbols-outlined text-xs">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
            return null;
          })}
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-surface-container-high border-t border-outline-variant/10">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1.5 cursor-pointer hover:bg-surface-bright p-1 px-2 rounded-full transition-colors">
              <span className="material-symbols-outlined text-sm text-tertiary">toggle_on</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Ask AI</span>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex-grow bg-surface-container px-4 py-3 rounded-xl border border-outline-variant/30 flex items-center gap-2 focus-within:border-primary/50 transition-colors">
              <input
                className="bg-transparent border-none p-0 focus:ring-0 text-sm w-full placeholder:text-on-surface-variant/50 outline-none"
                placeholder="Type your doubt..."
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-on-surface">alternate_email</span>
            </div>
            <button className="bg-primary p-3 rounded-xl text-on-primary hover:bg-primary-fixed transition-colors active:scale-90 cursor-pointer">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
