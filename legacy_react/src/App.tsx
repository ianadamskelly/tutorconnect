import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TuitionProvider } from './context/TuitionContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { TeacherDashboard } from './pages/TeacherDashboard';
import { ParentMarketplace } from './pages/ParentMarketplace';

export default function App() {
  return (
    <TuitionProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/teachers" element={<TeacherDashboard />} />
              <Route path="/parents" element={<ParentMarketplace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </TuitionProvider>
  );
}
