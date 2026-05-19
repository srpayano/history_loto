'use client';

import { useState } from 'react';
import { Search, Calendar, TrendingUp, Clock, Award, BarChart3, Zap, Users, DollarSign, Filter } from 'lucide-react';
import { useLotteries, useLiveResults } from '@/hooks/useLottery';
import { LOTTERIES } from '@/lib/types';
import LotteryCard from '@/components/lottery/LotteryCard';
import LiveResultsCard from '@/components/results/LiveResultsCard';
import StatisticsCard from '@/components/statistics/StatisticsCard';
import NewsCard from '@/components/news/NewsCard';

export default function HomePage() {
  const { data: lotteries = LOTTERIES, isLoading: loadingLotteries } = useLotteries();
  const { data: liveResults, isLoading: loadingLiveResults } = useLiveResults();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const featuredLotteries = lotteries.slice(0, 4);
  const recentResults = Object.values(liveResults || {}).slice(0, 3);
  const upcomingLotteries = lotteries.filter(l => l.isActive).slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
        
        <div className="relative z-10">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Resultados en tiempo real</span>
            </div>
            
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
              Resultados de Loterías Dominicanas
              <span className="block text-blue-200">Histórico Completo y Estadísticas</span>
            </h1>
            
            <p className="mb-8 text-lg text-blue-100">
              Consulta resultados en vivo, analiza tendencias históricas y mejora tus probabilidades 
              con nuestra plataforma líder en República Dominicana.
            </p>

            {/* Search and filters */}
            <div className="flex flex-col gap-4 md:flex-row">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar por número, fecha o lotería..."
                    className="w-full rounded-xl border-0 bg-white/10 py-4 pl-12 pr-4 text-white placeholder-white/60 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    className="rounded-xl border-0 bg-white/10 py-4 pl-12 pr-4 text-white backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                
                <button className="flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-semibold text-blue-600 transition-all hover:scale-105 hover:shadow-lg">
                  <Filter className="h-5 w-5" />
                  Filtrar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Sorteos Hoy</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>
            <div className="rounded-lg bg-blue-50 p-3">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-green-600">
            <TrendingUp className="mr-1 inline h-4 w-4" />
            +2 vs ayer
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Jackpot Total</p>
              <p className="text-3xl font-bold text-gray-900">RD$ 25M</p>
            </div>
            <div className="rounded-lg bg-green-50 p-3">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-500">Acumulado activo</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Próximo Sorteo</p>
              <p className="text-3xl font-bold text-gray-900">19:00</p>
            </div>
            <div className="rounded-lg bg-purple-50 p-3">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-500">Leidsa - En 2h 15m</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Ganadores Hoy</p>
              <p className="text-3xl font-bold text-gray-900">48</p>
            </div>
            <div className="rounded-lg bg-yellow-50 p-3">
              <Users className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <p className="mt-2 text-sm text-green-600">
            <TrendingUp className="mr-1 inline h-4 w-4" />
            +15% vs semana pasada
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column - Live Results & Featured Lotteries */}
        <div className="lg:col-span-2 space-y-8">
          {/* Live Results Section */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Resultados en Vivo</h2>
                <p className="text-gray-500">Actualizados en tiempo real</p>
              </div>
              <button className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100 transition-colors">
                Ver todos →
              </button>
            </div>

            {loadingLiveResults ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-32 bg-gray-200 rounded-xl"></div>
                  </div>
                ))}
              </div>
            ) : recentResults.length > 0 ? (
              <div className="space-y-4">
                {recentResults.map((result) => (
                  <LiveResultsCard key={result.id} result={result} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-gray-300 p-8 text-center">
                <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-4 text-gray-500">No hay resultados disponibles en este momento</p>
                <p className="text-sm text-gray-400">El próximo sorteo está programado para las 19:00</p>
              </div>
            )}
          </section>

          {/* Featured Lotteries */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Loterías Destacadas</h2>
              <p className="text-gray-500">Selecciona una lotería para ver resultados detallados</p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {loadingLotteries ? (
                [1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-40 bg-gray-200 rounded-xl"></div>
                  </div>
                ))
              ) : (
                featuredLotteries.map((lottery) => (
                  <LotteryCard key={lottery.id} lottery={lottery} />
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Column - Stats & Quick Actions */}
        <div className="space-y-8">
          {/* Statistics Card */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Estadísticas</h2>
                <p className="text-gray-500">Datos y análisis</p>
              </div>
              <BarChart3 className="h-6 w-6 text-gray-400" />
            </div>
            <StatisticsCard />
          </section>

          {/* Quick Actions */}
          <section className="rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-6 text-white">
            <h3 className="mb-6 text-xl font-bold">Acciones Rápidas</h3>
            <div className="space-y-3">
              <a
                href="/results/today"
                className="flex items-center justify-between rounded-lg bg-white/10 p-4 transition-all hover:bg-white/20 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-500/20 p-2">
                    <Calendar className="h-5 w-5 text-blue-300" />
                  </div>
                  <div>
                    <div className="font-medium">Resultados de Hoy</div>
                    <div className="text-sm text-gray-300">Todos los sorteos del día</div>
                  </div>
                </div>
                <div className="text-blue-300">→</div>
              </a>

              <a
                href="/statistics/hot-numbers"
                className="flex items-center justify-between rounded-lg bg-white/10 p-4 transition-all hover:bg-white/20 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-red-500/20 p-2">
                    <TrendingUp className="h-5 w-5 text-red-300" />
                  </div>
                  <div>
                    <div className="font-medium">Números Calientes</div>
                    <div className="text-sm text-gray-300">Más frecuentes esta semana</div>
                  </div>
                </div>
                <div className="text-red-300">→</div>
              </a>

              <a
                href="/tickets/check"
                className="flex items-center justify-between rounded-lg bg-white/10 p-4 transition-all hover:bg-white/20 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-green-500/20 p-2">
                    <Award className="h-5 w-5 text-green-300" />
                  </div>
                  <div>
                    <div className="font-medium">Revisar Ticket</div>
                    <div className="text-sm text-gray-300">Verifica tus números</div>
                  </div>
                </div>
                <div className="text-green-300">→</div>
              </a>

              <a
                href="/predictions"
                className="flex items-center justify-between rounded-lg bg-white/10 p-4 transition-all hover:bg-white/20 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-purple-500/20 p-2">
                    <Zap className="h-5 w-5 text-purple-300" />
                  </div>
                  <div>
                    <div className="font-medium">Predicciones</div>
                    <div className="text-sm text-gray-300">Análisis inteligente</div>
                  </div>
                </div>
                <div className="text-purple-300">→</div>
              </a>
            </div>
          </section>

          {/* Upcoming Draws */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Próximos Sorteos</h3>
            <div className="space-y-4">
              {upcomingLotteries.map((lottery) => {
                const nextDraw = new Date();
                nextDraw.setHours(19, 0, 0, 0); // Example time
                if (nextDraw < new Date()) {
                  nextDraw.setDate(nextDraw.getDate() + 1);
                }
                
                return (
                  <div
                    key={lottery.id}
                    className="flex items-center justify-between rounded-lg border border-gray-100 p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: lottery.color }}
                      >
                        {lottery.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{lottery.name}</div>
                        <div className="text-sm text-gray-500">{lottery.drawTime}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">En 2h 30m</div>
                      <div className="text-sm text-gray-500">Hoy</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Call to Action */}
      <section className="rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-8 border border-blue-100">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            ¿Necesitas resultados históricos?
          </h2>
          <p className="mb-8 text-lg text-gray-600">
            Accede a más de 10 años de datos completos de todas las loterías dominicanas. 
            Analiza patrones, tendencias y mejora tus estrategias.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl">
              Explorar Histórico Completo
            </button>
            <button className="rounded-xl border border-gray-300 bg-white px-8 py-3 font-semibold text-gray-900 transition-all hover:bg-gray-50">
              Ver Tutorial
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}