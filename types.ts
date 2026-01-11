export interface Crop {
  id: string;
  name: string;
  variety?: string;
  area: string;
  sowingDate: string;
  harvestDate?: string;
  stage: string; // e.g., Germination, Vegetative, Flowering
  image: string;
  health: 'Good' | 'Needs Attention' | 'Critical';
  nextAction?: string;
  expectedYield?: string;
  seedSource?: string;
  irrigationMethod?: string;
  notes?: string;
}

export interface WeatherData {
  current: {
    temp: number;
    humidity: number;
    windSpeed: number;
    conditionCode: number;
    isDay: boolean;
  };
  daily: Array<{
    date: string;
    maxTemp: number;
    minTemp: number;
    conditionCode: number;
    rainProb: number;
  }>;
  location: string;
}

export interface ForumPost {
  id: string;
  author: string;
  avatar: string; // color or initial
  title: string;
  content: string;
  tags: string[];
  replies: number;
  likes: number;
  timestamp: string;
}

export interface Scheme {
  id: string;
  name: string;
  provider: string; // Central or State
  category: string;
  description: string;
  benefits: string;
  eligibility: string;
  deadline?: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  points: number;
  progress: number; // 0 to 100
  total: number;
  current: number;
  unit: string;
  icon: string;
}

export interface QuestVerificationResult {
  verified: boolean;
  confidence: number;
  feedback: string;
}

export interface ActivityLog {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'fertilizer' | 'water' | 'harvest' | 'planting' | 'other';
  status: 'completed' | 'pending';
}

export enum Page {
  DASHBOARD = 'dashboard',
  ADVISORY = 'advisory',
  QUESTS = 'quests',
  LEADERBOARD = 'leaderboard',
  PROFILE = 'profile',
  CROPS = 'crops',
  ACTIVITIES = 'activities',
  WEATHER = 'weather',
  COMMUNITY = 'community',
  DISEASE_CHECK = 'disease_check',
  SCHEMES = 'schemes'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface UserProfile {
  name: string;
  location: string;
  phone: string;
  email: string;
  experienceYears: string;
  totalLandArea: string;
  landUnit: 'Acres' | 'Hectares';
  soilType: string; // e.g., Black, Red, Alluvial
  irrigationMethods: string[]; // e.g., Drip, Canal, Rainfed
  machinery: string[]; // e.g., Tractor, Harvester
  livestock: string[]; // e.g., Cows, Goats
  cropsHistory: string[];
  organicCertified: boolean;
  kccCardHolder: boolean;
  preferredLanguage: string;
}