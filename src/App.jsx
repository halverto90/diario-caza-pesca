import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Components
import BottomNav from './components/BottomNav';

// Screens
import Dashboard from './screens/Dashboard';
import AddJourney from './screens/AddJourney';
import LicenseWallet from './screens/LicenseWallet';
import ProfilePage from './screens/ProfilePage';

const AppContent = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="app-container">
      <div className="bg-gradient-overlay" />

      <AnimatePresence mode="wait">
        {activeTab === 'home' && <Dashboard key="home" />}
        {activeTab === 'add' && <AddJourney key="add" />}
        {activeTab === 'licenses' && <LicenseWallet key="licenses" />}
        {activeTab === 'profile' && <ProfilePage key="profile" />}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default function App() {
  return (
    <AppContent />
  );
}
