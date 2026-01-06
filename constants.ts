import { Staff, MembershipPlan, BookingSlot, UserProfile } from './types';

export const STAFF_MEMBERS: Staff[] = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    role: 'Especialista en Detallado',
    rating: 4.9,
    likes: 342,
    tags: ['Minucioso', 'Experto en Cera'],
    // Professional, focused male portrait with warm lighting
    avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    name: 'Jorge Ruiz',
    role: 'Lavado Express',
    rating: 4.7,
    likes: 215,
    tags: ['Velocidad', 'Eficiente'],
    // Energetic young male, cool lighting
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '3',
    name: 'Ana Torres',
    role: 'Cuidado de Interiores',
    rating: 5.0,
    likes: 512,
    tags: ['Detallista', 'Amigable', 'Tapicería'],
    // Professional female, sharp focus
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Club Mensual',
    price: 100,
    period: 'Mensual',
    savingsText: 'Acceso ilimitado',
    features: ['Lavados ilimitados', 'Atención prioritaria', '10% dcto en productos'],
  },
  {
    id: 'yearly',
    name: 'Club Elite Anual',
    price: 700,
    period: 'Anual',
    savingsText: 'Ahorras S/500 al año',
    features: ['Todo lo del plan mensual', '2 Pulidos completos gratis', 'Regalo de bienvenida', 'Soporte VIP'],
    recommended: true
  }
];

// Car Database for Onboarding
export const CAR_DATABASE: Record<string, string> = {
  'Toyota': 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&q=80&w=800',
  'BMW': 'https://images.unsplash.com/photo-1555215695-3004980adade?auto=format&fit=crop&q=80&w=800',
  'Mercedes': 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
  'Tesla': 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800',
  'Audi': 'https://images.unsplash.com/photo-1603584173870-7b299f5893b3?auto=format&fit=crop&q=80&w=800',
  'Ford': 'https://images.unsplash.com/photo-1551830463-6f9ec5196405?auto=format&fit=crop&q=80&w=800',
  'Chevrolet': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
  'Honda': 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&q=80&w=800',
  'Nissan': 'https://images.unsplash.com/photo-1605218427306-ddbc0c406324?auto=format&fit=crop&q=80&w=800',
  'Volkswagen': 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
  'Generic': 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800'
};

const DEFAULT_USER: UserProfile = {
  name: 'Invitado',
  memberSince: '2024',
  totalSavings: 0,
  washesCount: 0,
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400',
  membershipTier: 'Free',
  vehicleBrand: 'Concept',
  vehicleModel: 'Prototype',
  vehicleImage: CAR_DATABASE['Generic']
};

// Helper to get user or default
export const getUser = (): UserProfile => {
  const stored = localStorage.getItem('iwash_user');
  if (stored) {
    return JSON.parse(stored);
  }
  return DEFAULT_USER;
};

export const MOCK_USER = getUser();

export const BOOKING_TIMES: BookingSlot[] = [
  { time: '08:00', available: true },
  { time: '09:00', available: false },
  { time: '10:00', available: true },
  { time: '11:00', available: true },
  { time: '13:00', available: true },
  { time: '14:00', available: false },
  { time: '15:00', available: true },
  { time: '16:00', available: true },
];