import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { ItemDetailModal } from './components/ItemDetailModal';
import { RatingSystem } from './components/RatingSystem';
import { CateringWizard } from './components/CateringWizard';
import { CartDrawer } from './components/CartDrawer';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

function MainContent() {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-amber-50 text-amber-950 font-sans antialiased selection:bg-amber-300 selection:text-amber-950">
      <Toast />
      <Header />

      <main className="pb-12">
        {activeTab === 'home' && (
          <>
            <HeroSection />
            <MenuSection />
            <AboutSection />
            <RatingSystem />
          </>
        )}

        {activeTab === 'menu' && <MenuSection />}

        {activeTab === 'catering' && <CateringWizard />}

        {activeTab === 'reviews' && <RatingSystem />}

        {activeTab === 'about' && <AboutSection />}
      </main>

      <Footer />
      <MobileNav />
      
      {/* Overlays & Modals */}
      <ItemDetailModal />
      <CartDrawer />
      <AIAssistantWidget />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
