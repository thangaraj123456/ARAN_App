import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ScreenRoute,
  UserLanguage,
  ThemeMode,
  UserProfile,
  ChatMessage,
  BookmarkItem,
  HistoryItem,
  EmergencyContact,
  MedicalInfo,
  LegalLaw,
} from '../types';
import { VERIFIED_LEGAL_DATABASE } from '../data/legalDatabase';

interface AppContextType {
  currentRoute: ScreenRoute;
  selectedLawId: string | null;
  language: UserLanguage;
  theme: ThemeMode;
  isMobileFrame: boolean;
  userProfile: UserProfile;
  isAuthenticated: boolean;
  messages: ChatMessage[];
  bookmarks: BookmarkItem[];
  history: HistoryItem[];
  isSosActive: boolean;
  sosCountdown: number | null;
  activeTab: 'home' | 'search' | 'chat' | 'sos' | 'profile';
  
  // Actions
  navigate: (route: ScreenRoute, params?: { lawId?: string }) => void;
  setLanguage: (lang: UserLanguage) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleMobileFrame: () => void;
  loginWithGoogle: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  addEmergencyContact: (contact: Omit<EmergencyContact, 'id'>) => void;
  deleteEmergencyContact: (id: string) => void;
  updateMedicalInfo: (info: MedicalInfo) => void;
  addChatMessage: (text: string, sender: 'user' | 'aran', details?: any, isEmergency?: boolean) => void;
  toggleBookmark: (item: { type: 'law' | 'chat' | 'doc'; title: string; titleTa: string; subtitle: string; subtitleTa: string; details?: any }) => void;
  deleteBookmark: (id: string) => void;
  clearChatHistory: () => void;
  deleteHistoryItem: (id: string) => void;
  deleteAllHistory: () => void;
  activateSos: () => void;
  cancelSos: () => void;
  deleteAccount: () => void;
}

const defaultProfile: UserProfile = {
  name: 'Selvan Thangaraj',
  email: 'thangarajselvan61@gmail.com',
  photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  phone: '+91 98765 43210',
  language: 'ta',
  locationEnabled: true,
  emergencyContacts: [
    {
      id: 'c1',
      name: 'Kavitha (Wife)',
      phone: '+91 94433 12345',
      relationship: 'Family',
      isPrimary: true,
    },
    {
      id: 'c2',
      name: 'Ramesh (Brother)',
      phone: '+91 98421 87654',
      relationship: 'Sibling',
      isPrimary: false,
    },
  ],
  medicalInfo: {
    bloodGroup: 'O+',
    allergies: 'Penicillin',
    medication: 'Asthma Inhaler',
    notes: 'Emergency contact available 24/7',
  },
};

const initialMessages: ChatMessage[] = [
  {
    id: 'm1',
    conversationId: 'c1',
    sender: 'aran',
    text: 'வணக்கம்! நான் அரண் AI சட்ட உதவியாளர். உங்கள் சட்டச் சந்தேகங்களைக் கேளுங்கள் (எ.கா: ஹெல்மெட் இல்லையென்றால் அபராதம் என்ன?).',
    timestamp: '10:00 AM',
  },
];

const initialBookmarks: BookmarkItem[] = [
  {
    id: 'b1',
    type: 'law',
    title: 'MVA Section 194D',
    titleTa: 'மோட்டார் வாகனங்கள் பிரிவு 194D',
    subtitle: 'Punishment for Riding Without Helmet (Fine ₹1,000)',
    subtitleTa: 'ஹெல்மெட் இல்லாமல் வாகனம் ஓட்டுவதற்கான தண்டனை (ரூ. 1,000)',
    dateAdded: '2025-02-01',
    lawId: 'mva_194d',
    details: VERIFIED_LEGAL_DATABASE[0],
  },
];

const initialHistory: HistoryItem[] = [
  {
    id: 'h1',
    conversationId: 'c1',
    query: 'Bike-la over speed pona enna aagum?',
    answerSummary: 'Motor Vehicles Act Sec 183: Fine ₹1,000 - ₹2,000 for LMVs.',
    date: '2025-02-05',
    category: 'traffic',
  },
  {
    id: 'h2',
    conversationId: 'c2',
    query: 'My bank account cyber fraud stolen money',
    answerSummary: 'IT Act Sec 66D & Call 1930 Cybercrime Helpline immediately.',
    date: '2025-02-06',
    category: 'cyber_crime',
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRoute, setCurrentRoute] = useState<ScreenRoute>('splash');
  const [selectedLawId, setSelectedLawId] = useState<string | null>(null);
  const [language, setLanguageState] = useState<UserLanguage>('ta');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);
  const [userProfile, setUserProfile] = useState<UserProfile>(defaultProfile);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(initialBookmarks);
  const [history, setHistory] = useState<HistoryItem[]>(initialHistory);
  const [isSosActive, setIsSosActive] = useState<boolean>(false);
  const [sosCountdown, setSosCountdown] = useState<number | null>(null);

  // Sync active tab based on route
  const getActiveTab = (): 'home' | 'search' | 'chat' | 'sos' | 'profile' => {
    if (currentRoute === 'search') return 'search';
    if (currentRoute === 'chat') return 'chat';
    if (currentRoute === 'emergency_mode' || currentRoute === 'sos') return 'sos';
    if (
      currentRoute === 'profile' ||
      currentRoute === 'settings' ||
      currentRoute === 'emergency_contacts' ||
      currentRoute === 'medical_info'
    )
      return 'profile';
    return 'home';
  };

  const navigate = (route: ScreenRoute, params?: { lawId?: string }) => {
    if (params?.lawId) {
      setSelectedLawId(params.lawId);
    }
    setCurrentRoute(route);
  };

  const setLanguage = (lang: UserLanguage) => {
    setLanguageState(lang);
    setUserProfile((prev) => ({ ...prev, language: lang }));
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
  };

  const toggleMobileFrame = () => {
    setIsMobileFrame((prev) => !prev);
  };

  const loginWithGoogle = () => {
    setIsAuthenticated(true);
    navigate('profile_setup');
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...data }));
  };

  const addEmergencyContact = (contact: Omit<EmergencyContact, 'id'>) => {
    const newContact: EmergencyContact = {
      ...contact,
      id: 'c_' + Date.now(),
    };
    setUserProfile((prev) => ({
      ...prev,
      emergencyContacts: [...prev.emergencyContacts, newContact],
    }));
  };

  const deleteEmergencyContact = (id: string) => {
    setUserProfile((prev) => ({
      ...prev,
      emergencyContacts: prev.emergencyContacts.filter((c) => c.id !== id),
    }));
  };

  const updateMedicalInfo = (info: MedicalInfo) => {
    setUserProfile((prev) => ({ ...prev, medicalInfo: info }));
  };

  const addChatMessage = (
    text: string,
    sender: 'user' | 'aran',
    details?: any,
    isEmergency?: boolean
  ) => {
    const newMsg: ChatMessage = {
      id: 'm_' + Date.now(),
      conversationId: 'c1',
      sender,
      text,
      expandableDetails: details,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isEmergency,
    };
    setMessages((prev) => [...prev, newMsg]);

    if (sender === 'user') {
      // Add to search/chat history log
      const newHist: HistoryItem = {
        id: 'h_' + Date.now(),
        conversationId: 'c1',
        query: text,
        answerSummary: details?.summary || 'Legal query processed.',
        date: new Date().toISOString().split('T')[0],
      };
      setHistory((prev) => [newHist, ...prev]);
    }
  };

  const toggleBookmark = (item: {
    type: 'law' | 'chat' | 'doc';
    title: string;
    titleTa: string;
    subtitle: string;
    subtitleTa: string;
    details?: any;
  }) => {
    const existing = bookmarks.find((b) => b.title === item.title);
    if (existing) {
      setBookmarks((prev) => prev.filter((b) => b.id !== existing.id));
    } else {
      const newB: BookmarkItem = {
        id: 'b_' + Date.now(),
        type: item.type,
        title: item.title,
        titleTa: item.titleTa,
        subtitle: item.subtitle,
        subtitleTa: item.subtitleTa,
        dateAdded: new Date().toISOString().split('T')[0],
        details: item.details,
      };
      setBookmarks((prev) => [newB, ...prev]);
    }
  };

  const deleteBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  const clearChatHistory = () => {
    setMessages([
      {
        id: 'm_init',
        conversationId: 'c1',
        sender: 'aran',
        text: 'சட் வரலாறு நீக்கப்பட்டது. மீண்டும் உங்கள் கேள்விகளைக் கேளுங்கள்.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const deleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((h) => h.id !== id));
  };

  const deleteAllHistory = () => {
    setHistory([]);
  };

  const activateSos = () => {
    setIsSosActive(true);
    setSosCountdown(5);
    navigate('sos');
  };

  const cancelSos = () => {
    setIsSosActive(false);
    setSosCountdown(null);
  };

  const deleteAccount = () => {
    setIsAuthenticated(false);
    setMessages([]);
    setBookmarks([]);
    setHistory([]);
    navigate('login');
  };

  return (
    <AppContext.Provider
      value={{
        currentRoute,
        selectedLawId,
        language,
        theme,
        isMobileFrame,
        userProfile,
        isAuthenticated,
        messages,
        bookmarks,
        history,
        isSosActive,
        sosCountdown,
        activeTab: getActiveTab(),
        navigate,
        setLanguage,
        setTheme,
        toggleMobileFrame,
        loginWithGoogle,
        updateProfile,
        addEmergencyContact,
        deleteEmergencyContact,
        updateMedicalInfo,
        addChatMessage,
        toggleBookmark,
        deleteBookmark,
        clearChatHistory,
        deleteHistoryItem,
        deleteAllHistory,
        activateSos,
        cancelSos,
        deleteAccount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
