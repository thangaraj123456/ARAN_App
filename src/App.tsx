import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { MobileFrameShell } from './components/MobileFrameShell';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';

import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { LanguageSelectionScreen } from './screens/LanguageSelectionScreen';
import { LoginScreen } from './screens/LoginScreen';
import { ProfileSetupScreen } from './screens/ProfileSetupScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ChatScreen } from './screens/ChatScreen';
import { SearchScreen } from './screens/SearchScreen';
import { LawDetailsScreen } from './screens/LawDetailsScreen';
import { DocAnalysisScreen } from './screens/DocAnalysisScreen';
import { EmergencyModeScreen } from './screens/EmergencyModeScreen';
import { SosScreen } from './screens/SosScreen';
import { BookmarksScreen } from './screens/BookmarksScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { EmergencyContactsScreen } from './screens/EmergencyContactsScreen';
import { MedicalInfoScreen } from './screens/MedicalInfoScreen';
import { PrivacySecurityScreen } from './screens/PrivacySecurityScreen';
import { AboutScreen } from './screens/AboutScreen';

const MainRouter: React.FC = () => {
  const { currentRoute, isSosActive } = useApp();

  if (isSosActive) {
    return <SosScreen />;
  }

  const renderScreen = () => {
    switch (currentRoute) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingScreen />;
      case 'language_selection':
        return <LanguageSelectionScreen />;
      case 'login':
        return <LoginScreen />;
      case 'profile_setup':
        return <ProfileSetupScreen />;
      case 'home':
        return <HomeScreen />;
      case 'chat':
        return <ChatScreen />;
      case 'search':
        return <SearchScreen />;
      case 'law_details':
        return <LawDetailsScreen />;
      case 'doc_analysis':
        return <DocAnalysisScreen />;
      case 'emergency_mode':
        return <EmergencyModeScreen />;
      case 'sos':
        return <SosScreen />;
      case 'bookmarks':
        return <BookmarksScreen />;
      case 'history':
        return <HistoryScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'settings':
        return <SettingsScreen />;
      case 'emergency_contacts':
        return <EmergencyContactsScreen />;
      case 'medical_info':
        return <MedicalInfoScreen />;
      case 'privacy_security':
        return <PrivacySecurityScreen />;
      case 'about':
        return <AboutScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const isFullscreenRoute = ['splash', 'onboarding', 'language_selection', 'login', 'sos'].includes(currentRoute);

  return (
    <div className="flex flex-col min-h-full">
      {!isFullscreenRoute && <Navbar />}
      <main className="flex-1">{renderScreen()}</main>
      {!isFullscreenRoute && <BottomNav />}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MobileFrameShell>
        <MainRouter />
      </MobileFrameShell>
    </AppProvider>
  );
}
