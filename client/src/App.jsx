import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import SurveysPage from './pages/SurveysPage';
import VolunteersPage from './pages/VolunteersPage';
import MatchingPage from './pages/MatchingPage';
import ReportsPage from './pages/ReportsPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans text-ink relative">
        <div className="particle-bg"></div>
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 relative z-10">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/surveys" element={<SurveysPage />} />
            <Route path="/volunteers" element={<VolunteersPage />} />
            <Route path="/matching" element={<MatchingPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
