import React, { createContext, useContext, useState, useEffect } from 'react';
import { PageId, SanctuaryId, Sanctuary, Room, Experience, Article, BookingState } from '../types';
import { SANCTUARIES, ROOMS, EXPERIENCES, ARTICLES } from '../data/mockData';

interface SanctuaryContextType {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  activeSanctuary: Sanctuary;
  setSanctuaryId: (id: SanctuaryId) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playClickSound: () => void;
  
  // Modals & Triggers
  isBookingOpen: boolean;
  openBooking: (roomId?: string) => void;
  closeBooking: () => void;
  bookingState: BookingState;
  setBookingState: React.Dispatch<React.SetStateAction<BookingState>>;
  
  selectedRoomModal: Room | null;
  openRoomModal: (room: Room) => void;
  closeRoomModal: () => void;
  
  selectedArticleModal: Article | null;
  openArticleModal: (article: Article) => void;
  closeArticleModal: () => void;
  
  selectedExperienceModal: Experience | null;
  openExperienceModal: (exp: Experience) => void;
  closeExperienceModal: () => void;
}

const SanctuaryContext = createContext<SanctuaryContextType | undefined>(undefined);

export const SanctuaryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState<PageId>('home');
  const [sanctuaryId, setSanctuaryIdState] = useState<SanctuaryId>('kyoto');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  
  // Modals
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [selectedRoomModal, setSelectedRoomModal] = useState<Room | null>(null);
  const [selectedArticleModal, setSelectedArticleModal] = useState<Article | null>(null);
  const [selectedExperienceModal, setSelectedExperienceModal] = useState<Experience | null>(null);

  const [bookingState, setBookingState] = useState<BookingState>({
    sanctuaryId: 'kyoto',
    checkIn: '2026-09-10',
    checkOut: '2026-09-15',
    guests: 2,
    selectedAddons: ['Private Helicopter Transfer']
  });

  // Handle URL hash changes for direct linking
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (['home', 'rooms', 'experiences', 'dining', 'gallery', 'about', 'journal', 'booking', 'contact'].includes(hash)) {
        setCurrentPageState(hash);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const setCurrentPage = (page: PageId) => {
    setCurrentPageState(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    playClickSound();
  };

  const setSanctuaryId = (id: SanctuaryId) => {
    setSanctuaryIdState(id);
    setBookingState(prev => ({ ...prev, sanctuaryId: id }));
    playClickSound();
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
      return next;
    });
    playClickSound();
  };

  const toggleSound = () => {
    setSoundEnabled(prev => !prev);
  };

  // Synthesize soft luxury click sound using Web Audio API
  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Audio fallback silent
    }
  };

  const openBooking = (roomId?: string) => {
    if (roomId) {
      setBookingState(prev => ({ ...prev, roomId }));
    }
    setIsBookingOpen(true);
    playClickSound();
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
  };

  const openRoomModal = (room: Room) => {
    setSelectedRoomModal(room);
    playClickSound();
  };

  const closeRoomModal = () => {
    setSelectedRoomModal(null);
  };

  const openArticleModal = (article: Article) => {
    setSelectedArticleModal(article);
    playClickSound();
  };

  const closeArticleModal = () => {
    setSelectedArticleModal(null);
  };

  const openExperienceModal = (exp: Experience) => {
    setSelectedExperienceModal(exp);
    playClickSound();
  };

  const closeExperienceModal = () => {
    setSelectedExperienceModal(null);
  };

  const activeSanctuary = SANCTUARIES.find(s => s.id === sanctuaryId) || SANCTUARIES[0];

  return (
    <SanctuaryContext.Provider value={{
      currentPage,
      setCurrentPage,
      activeSanctuary,
      setSanctuaryId,
      isDarkMode,
      toggleDarkMode,
      soundEnabled,
      toggleSound,
      playClickSound,
      isBookingOpen,
      openBooking,
      closeBooking,
      bookingState,
      setBookingState,
      selectedRoomModal,
      openRoomModal,
      closeRoomModal,
      selectedArticleModal,
      openArticleModal,
      closeArticleModal,
      selectedExperienceModal,
      openExperienceModal,
      closeExperienceModal,
    }}>
      {children}
    </SanctuaryContext.Provider>
  );
};

export const useSanctuary = () => {
  const context = useContext(SanctuaryContext);
  if (!context) {
    throw new Error('useSanctuary must be used within SanctuaryProvider');
  }
  return context;
};
