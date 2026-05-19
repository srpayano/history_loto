import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LotteryResult, SearchFilters } from '../lib/types'

interface AppState {
  // UI State
  isMobileMenuOpen: boolean
  toggleMobileMenu: () => void
  setMobileMenuOpen: (open: boolean) => void
  
  // Search State
  searchQuery: string
  setSearchQuery: (query: string) => void
  
  // Filters State
  filters: SearchFilters
  setFilters: (filters: Partial<SearchFilters>) => void
  resetFilters: () => void
  
  // Favorites
  favoriteLotteries: string[]
  toggleFavoriteLottery: (lotteryId: string) => void
  isFavoriteLottery: (lotteryId: string) => boolean
  
  // Recent Results
  recentResults: LotteryResult[]
  addRecentResult: (result: LotteryResult) => void
  clearRecentResults: () => void
  
  // Theme
  theme: 'light' | 'dark'
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

const initialState = {
  isMobileMenuOpen: false,
  searchQuery: '',
  filters: {
    limit: 20,
    offset: 0,
  },
  favoriteLotteries: [],
  recentResults: [],
  theme: 'light' as const,
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      setFilters: (filters) => 
        set((state) => ({ filters: { ...state.filters, ...filters } })),
      resetFilters: () => set({ filters: initialState.filters }),
      
      toggleFavoriteLottery: (lotteryId) =>
        set((state) => {
          const isFavorite = state.favoriteLotteries.includes(lotteryId)
          return {
            favoriteLotteries: isFavorite
              ? state.favoriteLotteries.filter((id) => id !== lotteryId)
              : [...state.favoriteLotteries, lotteryId],
          }
        }),
      isFavoriteLottery: (lotteryId) => get().favoriteLotteries.includes(lotteryId),
      
      addRecentResult: (result) =>
        set((state) => {
          // Evitar duplicados
          const exists = state.recentResults.some((r) => r.id === result.id)
          if (exists) return state
          
          // Mantener solo los últimos 10 resultados
          const newResults = [result, ...state.recentResults].slice(0, 10)
          return { recentResults: newResults }
        }),
      clearRecentResults: () => set({ recentResults: [] }),
      
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'history-loto-storage',
      partialize: (state) => ({
        favoriteLotteries: state.favoriteLotteries,
        recentResults: state.recentResults,
        theme: state.theme,
      }),
    }
  )
)