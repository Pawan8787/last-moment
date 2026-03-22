import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: 'dashboard', label: 'Dashboard', path: '/dashboard' },
  { icon: 'calendar_today', label: 'Study Planner', path: '/planner' },
  { icon: 'live_tv', label: 'Live Classes', path: '/live' },
  { icon: 'video_library', label: 'Recorded', path: '/recorded' },
  { icon: 'quiz', label: 'Practice', path: '/practice' },
  { icon: 'psychology', label: 'AI Solver', path: '/solver' },
];

export default function SideNav() {
  const { pathname } = useLocation();

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 z-40 bg-surface-container-low flex flex-col py-8 pt-20">
      {/* Brand */}
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          </div>
          <div>
            <h2 className="text-lg font-black text-on-surface font-headline leading-none">NeuroLearn</h2>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label font-semibold mt-1">AI EdTech</p>
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path || (item.path !== '/dashboard' && pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-6 py-4 font-headline font-semibold text-xs uppercase tracking-widest transition-all duration-300 ${
                isActive
                  ? 'bg-surface-variant text-primary rounded-r-full mr-4 translate-x-1'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* AI Assistant CTA */}
      <div className="px-6 mt-6">
        <button className="w-full py-3 bg-gradient-to-r from-primary to-primary-dim text-on-primary rounded-full font-headline font-bold text-sm shadow-[0_0_20px_rgba(163,166,255,0.2)] hover:scale-105 active:scale-95 transition-transform cursor-pointer">
          Ask AI Assistant
        </button>
      </div>

      {/* Bottom Links */}
      <div className="mt-auto px-2 space-y-1 pt-4 border-t border-outline-variant/10">
        <Link to="/settings" className="flex items-center gap-4 text-on-surface-variant hover:text-on-surface hover:bg-surface-container px-6 py-4 font-headline font-semibold text-xs uppercase tracking-widest rounded-lg transition-all">
          <span className="material-symbols-outlined">settings</span>
          <span>Settings</span>
        </Link>
        <Link to="/" className="flex items-center gap-4 text-error-dim hover:text-error hover:bg-error-container/10 px-6 py-4 font-headline font-semibold text-xs uppercase tracking-widest rounded-lg transition-all">
          <span className="material-symbols-outlined">logout</span>
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}
