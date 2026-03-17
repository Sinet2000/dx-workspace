export type UserRole = 'admin' | 'manager' | 'editor' | 'viewer';

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface UserAddress {
  city: string;
  street: string;
  zipCode: string;
  country: string;
  geo?: GeoLocation;
}

export interface UserPreferences {
  language: string;
  timezone: string;
  notificationsEnabled: boolean;
  tags: string[];
}

export interface UserProfile {
  avatarUrl?: string;
  bio?: string;
  jobTitle?: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  profile: UserProfile;
  address: UserAddress;
  preferences: UserPreferences;
}

export interface UserSummary {
  id: string;
  fullName: string;
  email: string;
}
