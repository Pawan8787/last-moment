import { useState } from 'react';

const chatHistory = [
  { subject: 'Quantum Physics', color: 'text-secondary', time: '2m ago', text: "Deriving Schrödinger's equation for a free particle", active: true },
  { subject: 'Computer Science', color: 'text-tertiary-fixed-dim', time: '1h ago', text: "Asymptotic complexity of Dijkstra's algorithm", active: false },
  { subject: 'Organic Chemistry', color: 'text-secondary-fixed-dim', time: 'Yesterday', text: 'Nucleophilic Substitution mechanisms (SN1 vs SN2)', active: false },
];

const models = ['Gemini 2.0 Flash', 'Gemini 1.5 Flash', 'Gemini 1.5 Pro'];

export default function AIDoubtSolverPage() {
  const [activeModel, setActiveModel] = useState('Gemini 2.0 Flash');
  const [inputText, setInputText] = useState('');

  return (
    <div className="flex h-[calc(100vh-6rem)] overflow-hidden">
      {/* Chat History Sidebar */}
      <div className="w-80 bg-surface-container-low flex flex-col border-r border-outline-variant/5 shrink-0">
        <div className="p-6">
          <h3 className="font-headline font-bold text-on-surface text-lg mb-4">Chat History</h3>
          <div className="relative mb-4">
            <input
              className="w-full bg-surface-container-highest border-none rounded-xl py-2 px-10 text-sm focus:ring-1 focus:ring-primary/50 placeholder:text-on-surface-variant/50 outline-none"
              placeholder="Search threads..."
              type="text"
            />
            <span className="material-symbols-outlined absolute left-3 top-2 text-on-surface-variant text-lg">search</span>
          </div>
          <button className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-surface-variant text-primary text-sm font-semibold hover:bg-surface-bright transition-colors cursor-pointer">
            <span className="material-symbols-outlined">add</span> New Doubt Thread
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 space-y-2">
          {chatHistory.map((item, i) => (
            <div key={i} className={`p-3 rounded-xl cursor-pointer transition-colors ${item.active ? 'bg-surface-container-highest' : 'hover:bg-surface-container-high'}`}>
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-bold ${item.color} uppercase tracking-widest`}>{item.subject}</span>
                <span className="text-[10px] text-on-surface-variant">{item.time}</span>
              </div>
              <p className={`text-sm font-medium line-clamp-1 ${item.active ? 'text-on-surface' : 'text-on-surface-variant'}`}>{item.text}</p>
            </div>
          ))}
        </div>
        {/* Upload Zone */}
        <div className="p-6">
          <div className="border-2 border-dashed border-outline-variant/20 rounded-2xl p-4 text-center hover:bg-surface-container-high transition-all cursor-pointer group">
            <span className="material-symbols-outlined text-primary text-3xl mb-2 group-hover:scale-110 transition-transform">upload_file</span>
            <p className="text-xs font-bold text-on-surface mb-1">Upload Notes / PDF</p>
            <p className="text-[10px] text-on-surface-variant">RAG-powered analysis</p>
          </div>
        </div>
      </div>

      {/* Chat Main Area */}
      <div className="flex-1 flex flex-col relative bg-surface overflow-hidden">
        {/* Header / LLM Selector */}
        <header className="h-16 flex items-center justify-between px-8 bg-surface/50 backdrop-blur-sm z-10 shrink-0 border-b border-outline-variant/5">
          <div className="flex items-center gap-4">
            <div className="flex bg-surface-container-lowest p-1 rounded-full border border-outline-variant/10">
              {models.map((m) => (
                <button
                  key={m}
                  onClick={() => setActiveModel(m)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeModel === m ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="h-4 w-px bg-outline-variant/30" />
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span className="text-xs font-bold tracking-widest uppercase">Expert Mode Active</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-surface-container-high rounded-lg text-on-surface-variant transition-colors cursor-pointer">
              <span className="material-symbols-outlined">share</span>
            </button>
            <button className="p-2 hover:bg-surface-container-high rounded-lg text-on-surface-variant transition-colors cursor-pointer">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
        </header>

        {/* Conversation Window */}
        <div className="flex-1 overflow-y-auto px-8 md:px-24 py-8 space-y-12">
          {/* User Message */}
          <div className="flex flex-col items-end max-w-2xl ml-auto">
            <div className="bg-surface-container-highest p-5 rounded-3xl rounded-tr-none shadow-xl border border-outline-variant/5">
              <p className="text-on-surface text-sm leading-relaxed">
                Can you explain the difference between a <span className="text-primary font-bold">Heuristic</span> and an <span className="text-secondary font-bold">Algorithm</span> in the context of solving the 8-puzzle problem? Please provide a Python snippet for a simple Manhattan Distance heuristic.
              </p>
            </div>
            <span className="text-[10px] mt-2 font-bold text-on-surface-variant uppercase tracking-widest">You • 10:42 AM</span>
          </div>

          {/* AI Response */}
          <div className="flex flex-col items-start max-w-3xl">
            <div className="flex gap-4 w-full">
              <div className="w-10 h-10 shrink-0 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
              </div>
              <div className="flex-1 space-y-6">
                <div>
                  <h4 className="font-headline font-bold text-on-surface text-xl mb-4">Core Conceptual Difference</h4>
                  <div className="space-y-4 text-on-surface-variant text-sm leading-relaxed">
                    <p>An <strong className="text-on-surface">Algorithm</strong> is a step-by-step procedure that is guaranteed to find the optimal solution (if one exists), such as Breadth-First Search (BFS). However, it often suffers from combinatorial explosion.</p>
                    <p>A <strong className="text-on-surface">Heuristic</strong> is a "rule of thumb" or an informed guess that guides the search process to find solutions faster by estimating the cost to reach the goal.</p>
                  </div>
                </div>

                {/* Code Snippet */}
                <div className="rounded-2xl overflow-hidden border border-outline-variant/20 shadow-2xl">
                  <div className="bg-surface-container-lowest px-4 py-2 flex items-center justify-between border-b border-outline-variant/10">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">manhattan_distance.py</span>
                    <button className="text-[10px] font-bold text-primary flex items-center gap-1 cursor-pointer">
                      <span className="material-symbols-outlined text-xs">content_copy</span> Copy Code
                    </button>
                  </div>
                  <div className="bg-[#0b0f1a] p-5 font-mono text-sm overflow-x-auto">
                    <pre className="text-tertiary"><span className="text-secondary">def</span> <span className="text-primary">manhattan_distance</span>(state, goal):{'\n'}    distance = <span className="text-tertiary">0</span>{'\n'}    <span className="text-secondary">for</span> i <span className="text-secondary">in</span> <span className="text-primary">range</span>(<span className="text-tertiary">1</span>, <span className="text-tertiary">9</span>):{'\n'}        curr_pos = <span className="text-primary">next</span>(idx <span className="text-secondary">for</span> idx, val <span className="text-secondary">in</span> <span className="text-primary">enumerate</span>(state) <span className="text-secondary">if</span> val == i){'\n'}        goal_pos = <span className="text-primary">next</span>(idx <span className="text-secondary">for</span> idx, val <span className="text-secondary">in</span> <span className="text-primary">enumerate</span>(goal) <span className="text-secondary">if</span> val == i){'\n'}{'\n'}        curr_row, curr_col = curr_pos // <span className="text-tertiary">3</span>, curr_pos % <span className="text-tertiary">3</span>{'\n'}        goal_row, goal_col = goal_pos // <span className="text-tertiary">3</span>, goal_pos % <span className="text-tertiary">3</span>{'\n'}{'\n'}        distance += <span className="text-primary">abs</span>(curr_row - goal_row) + <span className="text-primary">abs</span>(curr_col - goal_col){'\n'}    <span className="text-secondary">return</span> distance</pre>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 rounded-full border border-outline-variant/30 text-[10px] font-bold hover:bg-surface-container-high transition-colors uppercase tracking-widest cursor-pointer">Analyze Time Complexity</button>
                  <button className="px-4 py-1.5 rounded-full border border-outline-variant/30 text-[10px] font-bold hover:bg-surface-container-high transition-colors uppercase tracking-widest cursor-pointer">Compare with Euclidean</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Input Anchor */}
        <div className="p-8 md:px-24 shrink-0">
          <div className="max-w-4xl mx-auto bg-surface-container-high/80 backdrop-blur-xl rounded-[2rem] p-2 border border-outline-variant/20 shadow-2xl relative">
            <div className="flex items-end gap-2 px-4 py-2">
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <textarea
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 resize-none max-h-32 placeholder:text-on-surface-variant/40 outline-none"
                placeholder="Ask your deep-dive doubt here..."
                rows="1"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button className="h-10 w-10 shrink-0 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-lg shadow-primary/20 transition-transform active:scale-90 cursor-pointer">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
            <div className="flex items-center gap-6 px-6 pb-2 border-t border-outline-variant/5 mt-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-on-surface-variant/60">
                <span className="material-symbols-outlined text-sm">check_circle</span> Search Web
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary">
                <span className="material-symbols-outlined text-sm">description</span> 2 PDFs attached
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-on-surface-variant/60 ml-auto">
                <span className="material-symbols-outlined text-sm">keyboard_command_key</span> Enter to send
              </div>
            </div>
          </div>
          <p className="text-center text-[10px] text-on-surface-variant/40 mt-4 uppercase tracking-[0.2em] font-medium">NeuroLearn AI can make mistakes. Verify critical academic information.</p>
        </div>

        {/* Floating Glow Decor */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      </div>
    </div>
  );
}
