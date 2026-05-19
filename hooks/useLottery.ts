import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { lotteryApi, mockLotteryApi } from '../lib/api/client';
import { Lottery, LotteryResult, SearchFilters, PaginatedResponse } from '../lib/types';

// Hook para obtener todas las loterías
export const useLotteries = () => {
  return useQuery({
    queryKey: ['lotteries'],
    queryFn: async () => {
      try {
        return await lotteryApi.getLotteries();
      } catch (error) {
        console.warn('Using mock data for lotteries:', error);
        return mockLotteryApi.getLotteries();
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000, // 10 minutos
  });
};

// Hook para obtener resultados en vivo
export const useLiveResults = (enabled = true) => {
  return useQuery({
    queryKey: ['live-results'],
    queryFn: async () => {
      try {
        return await lotteryApi.getLiveResults();
      } catch (error) {
        console.warn('Using mock data for live results:', error);
        return mockLotteryApi.getLiveResults();
      }
    },
    refetchInterval: 30 * 1000, // Refrescar cada 30 segundos
    enabled,
    staleTime: 10 * 1000, // 10 segundos
  });
};

// Hook para buscar resultados
export const useSearchResults = (filters: SearchFilters) => {
  return useQuery({
    queryKey: ['search-results', filters],
    queryFn: () => lotteryApi.searchResults(filters),
    enabled: !!filters.lotteryIds?.length || !!filters.startDate || !!filters.endDate,
    staleTime: 60 * 1000, // 1 minuto
  });
};

// Hook para obtener resultados por lotería
export const useLotteryResults = (lotteryId: string, page = 1, limit = 20) => {
  return useQuery({
    queryKey: ['lottery-results', lotteryId, page, limit],
    queryFn: () => lotteryApi.getResultsByLottery(lotteryId, page, limit),
    enabled: !!lotteryId,
    staleTime: 60 * 1000, // 1 minuto
  });
};

// Hook para obtener resultados por fecha
export const useResultsByDate = (date: string) => {
  return useQuery({
    queryKey: ['results-by-date', date],
    queryFn: () => lotteryApi.getResultsByDate(date),
    enabled: !!date,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

// Hook para obtener estadísticas de lotería
export const useLotteryStats = (lotteryId: string) => {
  return useQuery({
    queryKey: ['lottery-stats', lotteryId],
    queryFn: () => lotteryApi.getLotteryStats(lotteryId),
    enabled: !!lotteryId,
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

// Hook para obtener frecuencia de números
export const useNumberFrequency = (lotteryId: string, number: string) => {
  return useQuery({
    queryKey: ['number-frequency', lotteryId, number],
    queryFn: () => lotteryApi.getNumberFrequency(lotteryId, number),
    enabled: !!lotteryId && !!number,
    staleTime: 30 * 60 * 1000, // 30 minutos
  });
};

// Hook para verificar ticket
export const useCheckTicket = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: lotteryApi.checkTicket,
    onSuccess: () => {
      // Invalidar queries relacionadas si es necesario
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });
};

// Hook para obtener noticias
export const useNews = (category?: string) => {
  return useQuery({
    queryKey: ['news', category],
    queryFn: () => lotteryApi.getNews(category),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

// Hook para obtener noticias destacadas
export const useFeaturedNews = () => {
  return useQuery({
    queryKey: ['featured-news'],
    queryFn: () => lotteryApi.getFeaturedNews(),
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

// Hook para formatear números de lotería
export const useFormatNumbers = () => {
  const formatNumber = (number: string, lotteryId: string): string => {
    // Formatear según la lotería
    switch (lotteryId) {
      case 'ln':
      case 'leidsa':
        return number.padStart(2, '0');
      case 'loteka':
        return number.padStart(3, '0');
      default:
        return number;
    }
  };

  const formatNumbers = (numbers: string[], lotteryId: string): string[] => {
    return numbers.map(num => formatNumber(num, lotteryId));
  };

  return { formatNumber, formatNumbers };
};

// Hook para calcular tiempo restante para el próximo sorteo
export const useNextDrawTime = (lottery: Lottery) => {
  const calculateNextDraw = () => {
    const now = new Date();
    const today = now.getDay(); // 0 = Domingo, 1 = Lunes, etc.
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Víernes', 'Sábado'];
    
    // Encontrar el próximo día de sorteo
    const scheduleIndices = lottery.schedule.map(day => 
      days.findIndex(d => d.toLowerCase() === day.toLowerCase())
    );
    
    let nextDayIndex = scheduleIndices.find(index => index > today);
    if (nextDayIndex === undefined) {
      // Si no hay más sorteos esta semana, tomar el primero de la próxima semana
      nextDayIndex = scheduleIndices[0];
    }
    
    const daysUntilNext = (nextDayIndex - today + 7) % 7;
    const nextDrawDate = new Date(now);
    nextDrawDate.setDate(now.getDate() + daysUntilNext);
    
    // Combinar con la hora del sorteo
    const [hours, minutes] = lottery.drawTime.split(':').map(Number);
    nextDrawDate.setHours(hours, minutes, 0, 0);
    
    return nextDrawDate;
  };

  const formatTimeRemaining = (date: Date): string => {
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    
    if (diff <= 0) return '¡En vivo ahora!';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  return { calculateNextDraw, formatTimeRemaining };
};