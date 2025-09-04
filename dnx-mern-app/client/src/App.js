import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import OverviewPage from './pages/OverviewPage';
import MentorsPage from './pages/MentorsPage';

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        <aside className="w-60 bg-gray-100 p-4">
          <h1 className="font-bold text-xl mb-4">DNX</h1>
          <nav className="flex flex-col space-y-2">
            <NavLink to="/" className={({isActive}) => isActive ? 'font-semibold' : ''}>Overview</NavLink>
            <NavLink to="/mentors" className={({isActive}) => isActive ? 'font-semibold' : ''}>Mentors</NavLink>
          </nav>
        </aside>
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/mentors" element={<MentorsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;