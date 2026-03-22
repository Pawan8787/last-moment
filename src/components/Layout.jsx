import TopNav from './TopNav';
import SideNav from './SideNav';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body">
      <TopNav />
      <SideNav />
      <main className="ml-64 pt-24 px-12 pb-12 min-h-screen">
        {children}
      </main>
    </div>
  );
}
