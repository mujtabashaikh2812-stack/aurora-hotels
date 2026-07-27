import React from 'react';
import { SanctuaryProvider, useSanctuary } from './context/SanctuaryContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { RoomDetailModal } from './components/RoomDetailModal';
import { ArticleModal } from './components/ArticleModal';
import { ExperienceModal } from './components/ExperienceModal';

import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { DiningPage } from './pages/DiningPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { JournalPage } from './pages/JournalPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';

const MainContent: React.FC = () => {
  const { currentPage } = useSanctuary();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'rooms':
        return <RoomsPage />;
      case 'experiences':
        return <ExperiencesPage />;
      case 'dining':
        return <DiningPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'journal':
        return <JournalPage />;
      case 'booking':
        return <BookingPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-aurora-gold selection:text-aurora-dark">
      <Navbar />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />

      {/* Global Interactive Overlay Modals */}
      <BookingModal />
      <RoomDetailModal />
      <ArticleModal />
      <ExperienceModal />
    </div>
  );
};

export function App() {
  return (
    <SanctuaryProvider>
      <CustomCursor />
      <MainContent />
    </SanctuaryProvider>
  );
}

export default App;
