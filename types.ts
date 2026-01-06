export interface Staff {
  id: string;
  name: string;
  role: string;
  rating: number; // 0-5
  likes: number;
  tags: string[]; // e.g., "Meticuloso", "Rápido"
  avatarUrl: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  period: 'Mensual' | 'Anual';
  savingsText: string;
  features: string[];
  recommended?: boolean;
}

export interface BookingSlot {
  time: string;
  available: boolean;
}

export interface UserProfile {
  name: string;
  memberSince: string;
  totalSavings: number;
  washesCount: number;
  avatarUrl: string;
  membershipTier: 'Free' | 'Silver' | 'Gold';
  vehicleBrand?: string;
  vehicleModel?: string;
  vehicleImage?: string;
}

export enum AppRoute {
  HOME = '/',
  ONBOARDING = '/onboarding',
  BOOKING = '/booking',
  MEMBERSHIP = '/membership',
  LOCATION = '/location',
  PROFILE = '/profile',
  FEEDBACK = '/feedback',
}