import { useState, useEffect, useCallback } from 'react'
import { useAppStore } from '../store'
import { LotteryResult, SearchFilters } from '../lib/types'

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return debouncedValue
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue
    }
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStore)
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(valueToStore))
        }
      } catch (error) {
        console.error(error)
      }
    },
    [key, storedValue]
  )

  return [storedValue, setValue] as const
}

export function useLotteryResults(filters?: SearchFilters) {
  const [results, setResults] = useState<LotteryResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const addRecentResult = useAppStore((state) => state.addRecentResult)

  const fetchResults = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      // TODO: Implementar llamada real a la API
      // Por ahora, datos mock
      const mockResults: LotteryResult[] = [
        {
          id: '1',
          lotteryId: 'loterianacional',
          lotteryName: 'Lotería Nacional',
          drawDate: '2024-01-15',
          numbers: ['1234', '5678', '9012'],
          specialNumber: '25',
          prizeAmount: 5000000,
          winners: 3,
          status: 'completed',
          createdAt: '2024-01-15T20:00:00Z',
          updatedAt: '2024-01-15T20:00:00Z',
        },
        {
          id: '2',
          lotteryId: 'leidsa',
          lotteryName: 'Leidsa',
          drawDate: '2024-01-14',
          numbers: ['4321', '8765', '2109'],
          status: 'completed',
          createdAt: '2024-01-14T21:00:00Z',
          updatedAt: '2024-01-14T21:00:00Z',
        },
      ]
      
      setResults(mockResults)
      mockResults.forEach((result) => addRecentResult(result))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching results')
    } finally {
      setLoading(false)
    }
  }, [addRecentResult])

  useEffect(() => {
    fetchResults()
  }, [fetchResults])

  return { results, loading, error, refetch: fetchResults }
}

export function useLotteryStatistics(lotteryId?: string) {
  const [statistics, setStatistics] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchStatistics = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      // TODO: Implementar llamada real a la API
      const mockStats = {
        totalDraws: 1500,
        mostFrequentNumbers: [
          { number: '7', frequency: 45 },
          { number: '3', frequency: 42 },
          { number: '9', frequency: 40 },
        ],
        leastFrequentNumbers: [
          { number: '0', frequency: 12 },
          { number: '8', frequency: 15 },
          { number: '5', frequency: 18 },
        ],
        averagePrize: 2500000,
        totalWinners: 12500,
        lastDrawDate: '2024-01-15',
      }
      
      setStatistics(mockStats)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching statistics')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStatistics()
  }, [fetchStatistics])

  return { statistics, loading, error, refetch: fetchStatistics }
}