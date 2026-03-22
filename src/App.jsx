import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import LiveClassPage from './pages/LiveClassPage';
import RecordedLecturesPage from './pages/RecordedLecturesPage';
import PracticePage from './pages/PracticePage';
import AIDoubtSolverPage from './pages/AIDoubtSolverPage';

function LayoutWrapper({ children }) {
  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth — standalone, no sidebar/topnav */}
        <Route path="/" element={<AuthPage />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<LayoutWrapper><DashboardPage /></LayoutWrapper>} />

        {/* Live Class — custom layout inside the component (full-bleed video) */}
        <Route
          path="/live"
          element={
            <div className="min-h-screen bg-background text-on-surface font-body">
              <Layout>
                <div className="-mx-12 -mt-24 -mb-12">
                  <div className="ml-0 pt-16">
                    <LiveClassPage />
                  </div>
                </div>
              </Layout>
            </div>
          }
        />

        {/* Recorded Lectures */}
        <Route path="/recorded" element={<LayoutWrapper><RecordedLecturesPage /></LayoutWrapper>} />

        {/* Practice — standalone (no sidebar) */}
        <Route path="/practice" element={<PracticePage />} />

        {/* AI Doubt Solver */}
        <Route path="/solver" element={<LayoutWrapper><AIDoubtSolverPage /></LayoutWrapper>} />
      </Routes>
    </Router>
  );
}
