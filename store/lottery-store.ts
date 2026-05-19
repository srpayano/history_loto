import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Lottery, LotteryResult, Ticket, SearchFilters } from '../lib/types';

interface LotteryStore {
  // Estado
  selectedLottery: Lottery | null;
  selectedDate: Date;
  searchFilters: SearchFilters;
  favorites: string[];
  recentSearches: string[];
  
  // Acciones
  setSelectedLottery: (lottery: Lottery | null) => void;
  setSelectedDate: (date: Date) => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  toggleFavorite: (lotteryId: string) => void;
  addRecentSearch: (search: string) => void;
  clearRecentSearches: () => void;
}

export const useLotteryStore = create<LotteryStore>()(
  persist(
    (set) => ({
      // Estado inicial
      selectedLottery: null,
      selectedDate: new Date(),
      searchFilters: {
        page: 1,
        limit: 20,
        sortBy: 'drawDate',
        sortOrder: 'desc',
      },
      favorites: [],
      recentSearches: [],
      
      // Acciones
      setSelectedLottery: (lottery) => set({ selectedLottery: lottery }),
      setSelectedDate: (date) => set({ selectedDate: date }),
      setSearchFilters: (filters) => 
        set((state) => ({ 
          searchFilters: { ...state.searchFilters, ...filters } 
        })),
      toggleFavorite: (lotteryId) =>
        set((state) => ({
          favorites: state.favorites.includes(lotteryId)
            ? state.favorites.filter(id => id !== lotteryId)
            : [...state.favorites, lotteryId]
        })),
      addRecentSearch: (search) =>
        set((state) => ({
          recentSearches: [
            search,
            ...state.recentSearches.filter(s => s !== search)
          ].slice(0, 10)
        })),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'history-loto-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        recentSearches: state.recentSearches,
        searchFilters: state.searchFilters,
      }),
    }
  )
);

// Store para resultados en tiempo real
interface LiveResultsStore {
  liveResults: Record<string, LotteryResult>;
  lastUpdate: Date | null;
  isLoading: boolean;
  error: string | null;
  
  setLiveResults: (results: Record<string, LotteryResult>) => void;
  updateLiveResult: (lotteryId: string, result: LotteryResult) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setLastUpdate: (date: Date) => void;
}

export const useLiveResultsStore = create<LiveResultsStore>((set) => ({
  liveResults: {},
  lastUpdate: null,
  isLoading: false,
  error: null,
  
  setLiveResults: (results) => set({ liveResults: results }),
  updateLiveResult: (lotteryId, result) => 
    set((state) => ({ 
      liveResults: { ...state.liveResults, [lotteryId]: result },
      lastUpdate: new Date(),
    })),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  setLastUpdate: (date) => set({ lastUpdate: date }),
}));