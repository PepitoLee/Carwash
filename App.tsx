import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navigation } from './components/Navigation';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { BookingPage } from './pages/BookingPage';
import { MembershipPage } from './pages/MembershipPage';
import { LocationPage } from './pages/LocationPage';
import { ProfilePage } from './pages/ProfilePage';
import { FeedbackPage } from './pages/FeedbackPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { AppRoute } from './types';

// Wrapper to conditionally render navigation
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check for onboarding
  useEffect(() => {
    const userStored = localStorage.getItem('iwash_user');
    if (!userStored && location.pathname !== AppRoute.ONBOARDING) {
      navigate(AppRoute.ONBOARDING);
    }
  }, [location.pathname, navigate]);

  const showNav = location.pathname !== AppRoute.ONBOARDING;

  return (
    <div className="font-sans antialiased text-slate-200">
      <main id="main-content" className="min-h-screen bg-[#0f172a]">
        {children}
      </main>
      {showNav && <Navigation />}
      {/* Toast Notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(15, 23, 42, 0.95)',
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '1rem',
            backdropFilter: 'blur(16px)',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: '500',
          },
          success: {
            iconTheme: {
              primary: '#22d3ee',
              secondary: '#0f172a',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#0f172a',
            },
          },
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path={AppRoute.HOME} element={<HomePage />} />
            <Route path={AppRoute.ONBOARDING} element={<OnboardingPage />} />
            <Route path={AppRoute.BOOKING} element={<BookingPage />} />
            <Route path={AppRoute.MEMBERSHIP} element={<MembershipPage />} />
            <Route path={AppRoute.LOCATION} element={<LocationPage />} />
            <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
            <Route path={AppRoute.FEEDBACK} element={<FeedbackPage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ErrorBoundary>
  );
}