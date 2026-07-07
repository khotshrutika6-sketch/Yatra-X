import React, { useState, useEffect } from 'react';
import Navbar, { type Page } from '../components/layout/Navbar';
import LandingPage from '../pages/LandingPage';
import DashboardPage from '../pages/DashboardPage';
import SearchPage from '../pages/SearchPage';
import ComparePage from '../pages/ComparePage';
import DetailsPage from '../pages/DetailsPage';
import TrackingPage from '../pages/TrackingPage';
import AssistantPage from '../pages/AssistantPage';
import NotificationsPage from '../pages/NotificationsPage';
import ProfilePage from '../pages/ProfilePage';
import AuthPage from '../pages/AuthPage';
import AdminPage from '../pages/AdminPage';

interface DemoStep {
  name: string;
  page: Page;
  setup: () => void;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [textLarge, setTextLarge] = useState<boolean>(false);

  // Demo user data states
  const [demoActive, setDemoActive] = useState<boolean>(false);
  const [isEvening, setIsEvening] = useState<boolean>(false);
  const [selectedBusName, setSelectedBusName] = useState<string>('Kolhapur → Pune');
  const [selectedSeat, setSelectedSeat] = useState<string>('12A');

  // Keep dark class synced
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Demo steps configuration for the floating walkthrough controller
  const demoSteps: DemoStep[] = [
    {
      name: '1. Landing Page',
      page: 'landing',
      setup: () => {
        setDemoActive(false);
        setIsEvening(false);
      }
    },
    {
      name: '2. Demo Login',
      page: 'auth',
      setup: () => {
        setDemoActive(false);
      }
    },
    {
      name: '3. Morning Dashboard',
      page: 'dashboard',
      setup: () => {
        setDemoActive(true);
        setIsEvening(false);
      }
    },
    {
      name: '4. Compare Routes',
      page: 'compare',
      setup: () => {
        setDemoActive(true);
      }
    },
    {
      name: '5. Seat Select (12A)',
      page: 'details',
      setup: () => {
        setDemoActive(true);
      }
    },
    {
      name: '6. UPI Payment',
      page: 'notifications', // repurposed payment/ticket
      setup: () => {
        setDemoActive(true);
      }
    },
    {
      name: '7. Live Tracking',
      page: 'tracking',
      setup: () => {
        setDemoActive(true);
      }
    },
    {
      name: '8. Evening Commute',
      page: 'dashboard',
      setup: () => {
        setDemoActive(true);
        setIsEvening(true);
      }
    }
  ];

  const currentStepIndex = demoSteps.findIndex(s => {
    if (s.page !== currentPage) return false;
    if (s.page === 'dashboard' && isEvening !== (s.name.includes('Evening'))) return false;
    return true;
  });

  const handleStepJump = (idx: number) => {
    if (idx < 0 || idx >= demoSteps.length) return;
    const target = demoSteps[idx];
    target.setup();
    handleNavigate(target.page);
  };

  return (
    <div
      className={`min-h-screen text-[var(--foreground)] transition-colors duration-300 ${
        highContrast ? 'contrast-125 saturate-150' : ''
      } ${textLarge ? 'text-lg' : 'text-sm'}`}
      style={{
        background: 'var(--background)',
      }}
    >
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(!darkMode)}
      />

      {/* Pages Swapper Router */}
      <div className="relative pb-24">
        {currentPage === 'landing' && (
          <LandingPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'dashboard' && (
          <DashboardPage
            onNavigate={handleNavigate}
            isEvening={isEvening}
            setIsEvening={setIsEvening}
            onSelectJourney={setSelectedBusName}
          />
        )}
        {currentPage === 'search' && (
          <SearchPage
            onNavigate={handleNavigate}
            setSearchParams={() => {}}
          />
        )}
        {currentPage === 'compare' && (
          <ComparePage
            onNavigate={handleNavigate}
            onSelectBus={setSelectedBusName}
          />
        )}
        {currentPage === 'details' && (
          <DetailsPage
            onNavigate={handleNavigate}
            selectedBusName={selectedBusName}
            onSelectSeat={setSelectedSeat}
          />
        )}
        {currentPage === 'tracking' && (
          <TrackingPage
            onNavigate={handleNavigate}
            selectedSeat={selectedSeat}
          />
        )}
        {currentPage === 'assistant' && (
          <AssistantPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'notifications' && (
          <NotificationsPage
            onNavigate={handleNavigate}
            selectedSeat={selectedSeat}
          />
        )}
        {currentPage === 'profile' && (
          <ProfilePage
            onNavigate={handleNavigate}
            highContrast={highContrast}
            setHighContrast={setHighContrast}
            textLarge={textLarge}
            setTextLarge={setTextLarge}
          />
        )}
        {currentPage === 'auth' && (
          <AuthPage
            onNavigate={handleNavigate}
            onSelectDemoUser={() => setDemoActive(true)}
          />
        )}
        {currentPage === 'admin' && (
          <AdminPage
            onNavigate={handleNavigate}
          />
        )}
      </div>



    </div>
  );
}
