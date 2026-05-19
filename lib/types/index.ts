// Tipos para las loterías dominicanas
export interface Lottery {
  id: string;
  name: string;
  slug: string;
  description: string;
  schedule: string[];
  drawTime: string;
  color: string;
  logo: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface LotteryResult {
  id: string;
  lotteryId: string;
  drawDate: Date;
  drawTime: string;
  numbers: string[];
  specialNumbers?: string[];
  prizes: {
    prize: string;
    amount: number;
    winners: number;
  }[];
  jackpot?: number;
  totalSales?: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface Ticket {
  id: string;
  userId?: string;
  lotteryId: string;
  drawDate: Date;
  numbers: string[];
  betAmount: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface LotteryStats {
  lotteryId: string;
  totalDraws: number;
  mostFrequentNumbers: Array<{ number: string; frequency: number }>;
  leastFrequentNumbers: Array<{ number: string; frequency: number }>;
  averageJackpot: number;
  lastDrawDate: Date;
  drawsThisMonth: number;
  drawsThisYear: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: Date;
  imageUrl?: string;
  category: 'lottery' | 'sports' | 'entertainment' | 'politics';
  tags: string[];
  isFeatured: boolean;
}

export interface SearchFilters {
  lotteryIds?: string[];
  startDate?: Date;
  endDate?: Date;
  numbers?: string[];
  status?: LotteryResult['status'];
  page?: number;
  limit?: number;
  sortBy?: 'drawDate' | 'jackpot' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Loterías disponibles
export const LOTTERIES: Lottery[] = [
  {
    id: 'ln',
    name: 'Lotería Nacional',
    slug: 'lotería-nacional',
    description: 'Sorteo tradicional de la Lotería Nacional Dominicana',
    schedule: ['Lunes', 'Miércoles', 'Viernes', 'Sábado'],
    drawTime: '21:00',
    color: '#DC2626',
    logo: '/images/lotteries/ln.png',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'leidsa',
    name: 'Leidsa',
    slug: 'leidsa',
    description: 'Lotería Electrónica Internacional Dominicana S.A.',
    schedule: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Víernes', 'Sábado', 'Domingo'],
    drawTime: '19:00',
    color: '#2563EB',
    logo: '/images/lotteries/leidsa.png',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'loteka',
    name: 'Loteka',
    slug: 'loteka',
    description: 'Lotería con múltiples sorteos diarios',
    schedule: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Víernes', 'Sábado', 'Domingo'],
    drawTime: '12:00, 16:00, 20:00',
    color: '#059669',
    logo: '/images/lotteries/loteka.png',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'primera',
    name: 'La Primera',
    slug: 'la-primera',
    description: 'Primer sorteo matutino',
    schedule: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Víernes', 'Sábado', 'Domingo'],
    drawTime: '09:00',
    color: '#7C3AED',
    logo: '/images/lotteries/primera.png',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'real',
    name: 'Real',
    slug: 'real',
    description: 'Sorteo Real',
    schedule: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Víernes', 'Sábado', 'Domingo'],
    drawTime: '14:00',
    color: '#D97706',
    logo: '/images/lotteries/real.png',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'americana',
    name: 'Americana',
    slug: 'americana',
    description: 'Lotería Americana',
    schedule: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Víernes', 'Sábado', 'Domingo'],
    drawTime: '18:00',
    color: '#DB2777',
    logo: '/images/lotteries/americana.png',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];