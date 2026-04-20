import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CareerProvider } from './context/CareerContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy load pages for performance
const Landing = React.lazy(() => import('./pages/Landing'));
const Login = React.lazy(() => import('./pages/Login'));
const Signup = React.lazy(() => import('./pages/Signup'));

const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const CareerSelection = React.lazy(() => import('./pages/CareerSelection'));
const SimulationResult = React.lazy(() => import('./pages/SimulationResult'));
const LoadingScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <CareerProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Suspense fallback={<LoadingScreen />}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                
                {/* Protected Routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } />
                <Route path="/select-career" element={
                  <ProtectedRoute>
                    <CareerSelection />
                  </ProtectedRoute>
                } />
                <Route path="/simulation" element={
                  <ProtectedRoute>
                    <SimulationResult />
                  </ProtectedRoute>
                } />
              </Routes>
            </Suspense>
          </main>
        </div>
        </Router>
      </CareerProvider>
    </AuthProvider>
  );
}

export default App;
