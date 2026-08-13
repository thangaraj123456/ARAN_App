/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserLanguage = 'ta' | 'en';
export type ThemeMode = 'light' | 'dark' | 'system';

export type ScreenRoute =
  | 'splash'
  | 'onboarding'
  | 'language_selection'
  | 'login'
  | 'profile_setup'
  | 'home'
  | 'chat'
  | 'search'
  | 'law_details'
  | 'doc_analysis'
  | 'emergency_mode'
  | 'sos'
  | 'bookmarks'
  | 'history'
  | 'profile'
  | 'settings'
  | 'emergency_contacts'
  | 'medical_info'
  | 'privacy_security'
  | 'about';

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
}

export interface MedicalInfo {
  bloodGroup: string;
  allergies: string;
  medication: string;
  notes: string;
}

export interface UserProfile {
  name: string;
  email: string;
  photoUrl: string;
  phone: string;
  language: UserLanguage;
  locationEnabled: boolean;
  emergencyContacts: EmergencyContact[];
  medicalInfo: MedicalInfo;
}

export interface LegalLaw {
  id: string;
  actName: string;
  actNameTa: string;
  sectionNumber: string;
  sectionTitle: string;
  sectionTitleTa: string;
  officialText: string;
  officialTextTa: string;
  simpleExplanation: string;
  simpleExplanationTa: string;
  crimeType: string;
  crimeTypeTa: string;
  punishment: string;
  punishmentTa: string;
  fine: string;
  fineTa: string;
  imprisonment: string;
  imprisonmentTa: string;
  bailInfo: 'Bailable' | 'Non-Bailable' | 'Depends on case';
  bailInfoTa: string;
  cognizableInfo: 'Cognizable' | 'Non-Cognizable';
  cognizableInfoTa: string;
  whatToDo: string[];
  whatToDoTa: string[];
  relatedSections: string[];
  officialSource: string;
  effectiveDate: string;
  lastVerifiedDate: string;
  status: string;
  category: LegalCategory;
}

export type LegalCategory =
  | 'criminal'
  | 'women_safety'
  | 'cyber_crime'
  | 'traffic'
  | 'property'
  | 'consumer'
  | 'child_protection';

export interface LegalAnalysis {
  summary: string;
  summaryTa: string;
  relevantLaw: string;
  relevantLawTa: string;
  section: string;
  crimeType: string;
  crimeTypeTa: string;
  simpleExplanation: string;
  simpleExplanationTa: string;
  punishment: string;
  punishmentTa: string;
  fine: string;
  fineTa: string;
  imprisonment: string;
  imprisonmentTa: string;
  bailInfo: string;
  bailInfoTa: string;
  cognizableInfo: string;
  cognizableInfoTa: string;
  whatToDo: string[];
  whatToDoTa: string[];
  relatedSections: string[];
  officialSource: string;
  lastVerifiedDate: string;
  isUncertain?: boolean;
  disclaimer: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  sender: 'user' | 'aran';
  text: string;
  expandableDetails?: LegalAnalysis;
  timestamp: string;
  isEmergency?: boolean;
  isBookmarked?: boolean;
}

export interface DocumentAnalysisResult {
  id: string;
  fileName: string;
  fileType: 'image' | 'pdf';
  fileSize: string;
  summary: string;
  summaryTa: string;
  extractedInfo: string[];
  extractedInfoTa: string[];
  relevantLaws: { law: string; section: string; explanation: string }[];
  risksAndDeadlines: string[];
  risksAndDeadlinesTa: string[];
  whatToDo: string[];
  whatToDoTa: string[];
  dateAnalyzed: string;
}

export interface BookmarkItem {
  id: string;
  type: 'law' | 'chat' | 'doc';
  title: string;
  titleTa: string;
  subtitle: string;
  subtitleTa: string;
  dateAdded: string;
  lawId?: string;
  messageId?: string;
  docId?: string;
  details?: LegalAnalysis | LegalLaw | DocumentAnalysisResult;
}

export interface HistoryItem {
  id: string;
  conversationId: string;
  query: string;
  answerSummary: string;
  date: string;
  category?: string;
}
