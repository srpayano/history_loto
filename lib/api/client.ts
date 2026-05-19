import axios from 'axios';
import { Lottery, LotteryResult, Ticket, LotteryStats, NewsArticle, SearchFilters, PaginatedResponse } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const lotteryApi = {
  // Loterías
  getLotteries: async (): Promise<Lottery[]> => {
    const response = await api.get('/lotteries');
    return response.data;
  },

  getLottery: async (id: string): Promise<Lottery> => {
    const response = await api.get(`/lotteries/${id}`);
    return response.data;
  },

  // Resultados
  getLiveResults: async (): Promise<Record<string, LotteryResult>> => {
    const response = await api.get('/results/live');
    return response.data;
  },

  getResultsByLottery: async (lotteryId: string, page = 1, limit = 20): Promise<PaginatedResponse<LotteryResult>> => {
    const response = await api.get(`/results/lottery/${lotteryId}`, {
      params: { page, limit },
    });
    return response.data;
  },

  getResultsByDate: async (date: string): Promise<LotteryResult[]> => {
    const response = await api.get(`/results/date/${date}`);
    return response.data;
  },

  searchResults: async (filters: SearchFilters): Promise<PaginatedResponse<LotteryResult>> => {
    const response = await api.get('/results/search', { params: filters });
    return response.data;
  },

  // Estadísticas
  getLotteryStats: async (lotteryId: string): Promise<LotteryStats> => {
    const response = await api.get(`/statistics/lottery/${lotteryId}`);
    return response.data;
  },

  getNumberFrequency: async (lotteryId: string, number: string): Promise<{ frequency: number; lastSeen: Date }> => {
    const response = await api.get(`/statistics/number-frequency/${lotteryId}/${number}`);
    return response.data;
  },

  // Tickets
  checkTicket: async (ticketData: Partial<Ticket>): Promise<{ matched: boolean; prize?: number }> => {
    const response = await api.post('/tickets/check', ticketData);
    return response.data;
  },

  // Noticias
  getNews: async (category?: string): Promise<NewsArticle[]> => {
    const response = await api.get('/news', { params: { category } });
    return response.data;
  },

  getFeaturedNews: async (): Promise<NewsArticle[]> => {
    const response = await api.get('/news/featured');
    return response.data;
  },
};

// Mock data para desarrollo
export const mockLotteryApi = {
  getLotteries: async (): Promise<Lottery[]> => {
    // Simular retraso
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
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
    ];
  },

  getLiveResults: async (): Promise<Record<string, LotteryResult>> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const now = new Date();
    return {
      'ln': {
        id: '1',
        lotteryId: 'ln',
        drawDate: now,
        drawTime: '21:00',
        numbers: ['12', '34', '56', '78', '90'],
        prizes: [
          { prize: 'Primer Premio', amount: 5000000, winners: 1 },
          { prize: 'Segundo Premio', amount: 1000000, winners: 5 },
        ],
        jackpot: 5000000,
        status: 'completed',
        createdAt: now,
        updatedAt: now,
      },
      'leidsa': {
        id: '2',
        lotteryId: 'leidsa',
        drawDate: now,
        drawTime: '19:00',
        numbers: ['01', '23', '45', '67', '89'],
        specialNumbers: ['12'],
        prizes: [
          { prize: 'Primer Premio', amount: 3000000, winners: 1 },
          { prize: 'Segundo Premio', amount: 500000, winners: 10 },
        ],
        jackpot: 3000000,
        status: 'pending',
        createdAt: now,
        updatedAt: now,
      },
    };
  },
};

export default api;