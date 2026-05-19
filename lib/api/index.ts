import axios from 'axios'
import { LotteryResult, SearchFilters, Lottery, Statistics, NewsArticle } from '../types'
import { API_ENDPOINTS } from '../constants'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export const lotteryApi = {
  // Resultados
  getResults: async (filters?: SearchFilters): Promise<LotteryResult[]> => {
    const response = await api.get(API_ENDPOINTS.RESULTS, { params: filters })
    return response.data
  },

  getLiveResults: async (): Promise<LotteryResult[]> => {
    const response = await api.get(API_ENDPOINTS.LIVE_RESULTS)
    return response.data
  },

  getResultById: async (id: string): Promise<LotteryResult> => {
    const response = await api.get(`${API_ENDPOINTS.RESULTS}/${id}`)
    return response.data
  },

  // Loterías
  getLotteries: async (): Promise<Lottery[]> => {
    const response = await api.get(API_ENDPOINTS.LOTTERIES)
    return response.data
  },

  getLotteryById: async (id: string): Promise<Lottery> => {
    const response = await api.get(`${API_ENDPOINTS.LOTTERIES}/${id}`)
    return response.data
  },

  // Estadísticas
  getStatistics: async (lotteryId?: string): Promise<Statistics> => {
    const response = await api.get(API_ENDPOINTS.STATISTICS, {
      params: { lotteryId },
    })
    return response.data
  },

  // Búsqueda
  search: async (query: string, filters?: SearchFilters): Promise<LotteryResult[]> => {
    const response = await api.get(API_ENDPOINTS.SEARCH, {
      params: { q: query, ...filters },
    })
    return response.data
  },

  // Noticias
  getNews: async (limit = 10, offset = 0): Promise<NewsArticle[]> => {
    const response = await api.get(API_ENDPOINTS.NEWS, {
      params: { limit, offset },
    })
    return response.data
  },

  getNewsById: async (id: string): Promise<NewsArticle> => {
    const response = await api.get(`${API_ENDPOINTS.NEWS}/${id}`)
    return response.data
  },
}

// Mock data para desarrollo
export const mockData = {
  results: [
    {
      id: '1',
      lotteryId: 'loterianacional',
      lotteryName: 'Lotería Nacional',
      drawDate: '2024-01-15',
      numbers: ['1234', '5678', '9012'],
      specialNumber: '25',
      prizeAmount: 5000000,
      winners: 3,
      status: 'completed' as const,
      createdAt: '2024-01-15T20:00:00Z',
      updatedAt: '2024-01-15T20:00:00Z',
    },
    {
      id: '2',
      lotteryId: 'leidsa',
      lotteryName: 'Leidsa',
      drawDate: '2024-01-14',
      numbers: ['4321', '8765', '2109'],
      status: 'completed' as const,
      createdAt: '2024-01-14T21:00:00Z',
      updatedAt: '2024-01-14T21:00:00Z',
    },
  ],
  lotteries: [
    {
      id: 'loterianacional',
      name: 'Lotería Nacional',
      shortName: 'LN',
      description: 'Lotería Nacional Dominicana',
      schedule: ['Miércoles', 'Sábado'],
      drawTime: '20:00',
      color: '#3B82F6',
      logoUrl: '/images/lotteries/loterianacional.png',
      active: true,
      createdAt: '2023-01-01',
    },
  ],
}

export default api