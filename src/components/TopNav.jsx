import { Link } from 'react-router-dom';
import useAppStore from '../store/appStore';

export default function TopNav() {
  const user = useAppStore((s) => s.user);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md shadow-[0_0_40px_rgba(79,70,229,0.06)] h-16 flex justify-between items-center px-8">
      <div className="flex items-center gap-8">
        <Link to="/dashboard" className="text-xl font-bold tracking-tighter text-on-surface font-headline">
          NeuroLearn AI
        </Link>
        <div className="hidden md:flex gap-6 items-center font-headline text-sm font-medium tracking-wide">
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
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
          <img
            alt="User Profile Avatar"
            className="w-full h-full rounded-full object-cover"
            src={user.avatar}
          />
        </div>
      </div>
    </nav>
  );
}
