'use client';

import { useState } from 'react';
import { Search, Calendar, TrendingUp, Clock, Award, BarChart3 } from 'lucide-react';
import { useLotteries, useLiveResults } from '@/hooks/useLottery';
import { LOTTERIES } from '@/lib/types';
import LiveResultsCard from '@/components/results/LiveResultsCard';
import LotteryCard from '@/components/lottery/LotteryCard';
import StatisticsCard from '@/components/statistics/StatisticsCard';
import NewsCard from '@/components/news/NewsCard';

export default function HomePage() {
  const { data: lotteries = LOTTERIES, isLoading: loadingLotteries } = useLotteries();
  const { data: liveResults, isLoading: loadingLiveResults } = useLiveResults();
  const [searchQuery, setSearchQuery] = useState('');

  const featuredLotteries = lotteries.slice(0, 3);
  const recentResults = Object.values(liveResults || {}).slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="rounded-2xl bg-gradient-to-r from-red-600 via-blue-600 to-purple-600 p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Resultados de Loterías Dominicanas en Tiempo Real
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Consulta resultados históricos, estadísticas y noticias de todas las loterías dominicanas
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por número, fecha o lotería..."
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white text-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Buscar
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Sorteos Hoy</p>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>
            <Calendar className="text-red-500" size={32} />
          </div>
          <p className="text-sm text-gray-500 mt-2">+2 vs ayer</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Jackpot Total</p>
              <p className="text-3xl font-bold text-gray-900">RD$ 25M</p>
            </div>
            <TrendingUp className="text-green-500" size={32} />
          </div>
          <p className="text-sm text-gray-500 mt-2">Acumulado activo</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Próximo Sorteo</p>
              <p className="text-3xl font-bold text-gray-900">19:00</p>
            </div>
            <Clock className="text-blue-500" size={32} />
          </div>
          <p className="text-sm text-gray-500 mt-2">Leidsa - En 2h 15m</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Ganadores Hoy</p>
              <p className="text-3xl font-bold text-gray-900">48</p>
            </div>
            <Award className="text-yellow-500" size={32} />
          </div>
          <p className="text-sm text-gray-500 mt-2">+15% vs semana pasada</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Live Results */}
        <div className="lg:col-span-2 space-y-8">
          {/* Live Results */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                Resultados en Vivo
              </h2>
              <button className="text-sm font-medium text-red-600 hover:text-red-700">
                Ver todos →
              </button>
            </div>
            
            {loadingLiveResults ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-20 bg-gray-200 rounded-lg"></div>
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
              <div className="text-center py-8 text-gray-500">
                <BarChart3 size={48} className="mx-auto mb-4 text-gray-300" />
                <p>No hay resultados disponibles en este momento</p>
              </div>
            )}
          </div>

          {/* Featured Lotteries */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Loterías Destacadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {loadingLotteries ? (
                [1, 2, 3].map((i) => (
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
          </div>
        </div>

        {/* Right Column - Stats & News */}
        <div className="space-y-8">
          {/* Quick Statistics */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Estadísticas Rápidas</h2>
            <StatisticsCard />
          </div>

          {/* Latest News */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Últimas Noticias</h2>
              <button className="text-sm font-medium text-red-600 hover:text-red-700">
                Ver todas →
              </button>
            </div>
            <div className="space-y-4">
              <NewsCard 
                title="Nuevo récord en jackpot de Lotería Nacional"
                excerpt="El premio mayor alcanza los RD$ 50 millones, el más alto en la historia"
                date="Hace 2 horas"
                category="lottery"
              />
              <NewsCard 
                title="Leidsa anuncia cambios en horarios de sorteos"
                excerpt="A partir del próximo mes, nuevos horarios para sorteos vespertinos"
                date="Hace 1 día"
                category="announcement"
              />
              <NewsCard 
                title="Ganador millonario comparte su historia"
                excerpt="Un dominicano gana RD$ 25 millones y planea ayudar a su comunidad"
                date="Hace 3 días"
                category="winner"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl shadow-sm p-6 text-white">
            <h3 className="text-xl font-bold mb-4">Accesos Rápidos</h3>
            <div className="space-y-3">
              <a href="/results/today" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span>Resultados de Hoy</span>
                <Calendar size={16} />
              </a>
              <a href="/statistics/hot-numbers" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span>Números Calientes</span>
                <TrendingUp size={16} />
              </a>
              <a href="/tickets/check" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span>Revisar Ticket</span>
                <Award size={16} />
              </a>
              <a href="/predictions" className="flex items-center justify-between p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <span>Predicciones</span>
                <BarChart3 size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-blue-50 to-red-50 rounded-xl p-8 border border-blue-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¿Buscas resultados históricos?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Accede a más de 10 años de resultados de todas las loterías dominicanas. 
            Filtra por fecha, número o lotería y encuentra patrones estadísticos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors">
              Explorar Histórico Completo
            </button>
            <button className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
              Ver Tutorial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}