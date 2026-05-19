'use client';

import { TrendingUp, TrendingDown, Minus, BarChart3, Target, Clock, Zap, TrendingUp as TrendingUpIcon } from 'lucide-react';

export default function StatisticsCard() {
  const stats = [
    {
      title: 'Número más frecuente',
      value: '15',
      change: '+12%',
      trend: 'up' as const,
      description: 'Últimos 30 días',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      icon: TrendingUp,
    },
    {
      title: 'Número menos frecuente',
      value: '87',
      change: '-8%',
      trend: 'down' as const,
      description: 'Últimos 30 días',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      icon: TrendingDown,
    },
    {
      title: 'Promedio de aparición',
      value: '7.2',
      change: '+1.5%',
      trend: 'up' as const,
      description: 'Por sorteo',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      icon: BarChart3,
    },
    {
      title: 'Días sin salir',
      value: '42',
      change: '0%',
      trend: 'neutral' as const,
      description: 'Número 99',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      icon: Clock,
    },
  ];

  const hotNumbers = [
    { number: '15', frequency: 42, trend: 'up' as const },
    { number: '23', frequency: 38, trend: 'up' as const },
    { number: '07', frequency: 35, trend: 'up' as const },
    { number: '45', frequency: 33, trend: 'up' as const },
    { number: '12', frequency: 31, trend: 'up' as const },
  ];

  const coldNumbers = [
    { number: '87', frequency: 8, trend: 'down' as const },
    { number: '99', frequency: 9, trend: 'down' as const },
    { number: '64', frequency: 11, trend: 'down' as const },
    { number: '92', frequency: 12, trend: 'down' as const },
    { number: '71', frequency: 13, trend: 'down' as const },
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={index} 
              className={`rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] ${stat.bgColor}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="rounded-lg bg-white p-2">
                  <Icon className="h-5 w-5" style={{ color: stat.color.replace('text-', '').replace('-600', '') }} />
                </div>
                {stat.trend === 'up' && <TrendingUp className="h-5 w-5 text-green-600" />}
                {stat.trend === 'down' && <TrendingDown className="h-5 w-5 text-red-600" />}
                {stat.trend === 'neutral' && <Minus className="h-5 w-5 text-gray-600" />}
              </div>
              <div className="mb-1">
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                <span className={`ml-2 text-sm font-semibold ${stat.color}`}>{stat.change}</span>
              </div>
              <p className="text-sm font-medium text-gray-700">{stat.title}</p>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Hot & Cold Numbers */}
      <div className="space-y-6">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-red-50 p-2">
                <Zap className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Números Calientes</h3>
                <p className="text-sm text-gray-500">Más frecuentes esta semana</p>
              </div>
            </div>
            <button className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
              Ver todos
            </button>
          </div>
          
          <div className="grid grid-cols-5 gap-3">
            {hotNumbers.map((item, index) => (
              <div key={item.number} className="text-center">
                <div className="relative">
                  <div className="rounded-xl bg-gradient-to-br from-red-500 to-red-600 p-4 text-white shadow-md transition-transform duration-300 hover:scale-105">
                    <div className="text-2xl font-bold">{item.number}</div>
                  </div>
                  <div className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
                    <TrendingUpIcon className="h-3 w-3 text-green-600" />
                  </div>
                </div>
                <div className="mt-2 text-sm font-medium text-gray-900">{item.frequency} veces</div>
                <div className="text-xs text-green-600">↑ {Math.floor(item.frequency / 7)}/día</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-blue-50 p-2">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Números Fríos</h3>
                <p className="text-sm text-gray-500">Menos frecuentes</p>
              </div>
            </div>
            <button className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
              Ver todos
            </button>
          </div>
          
          <div className="grid grid-cols-5 gap-3">
            {coldNumbers.map((item) => (
              <div key={item.number} className="text-center">
                <div className="relative">
                  <div className="rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-4 text-white shadow-md transition-transform duration-300 hover:scale-105">
                    <div className="text-2xl font-bold">{item.number}</div>
                  </div>
                  <div className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  </div>
                </div>
                <div className="mt-2 text-sm font-medium text-gray-900">{item.frequency} veces</div>
                <div className="text-xs text-red-600">↓ {Math.floor(item.frequency / 30)}/mes</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis Summary */}
      <div className="rounded-xl border border-gray-200 bg-gradient-to-r from-gray-50 to-white p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 p-2">
            <Target className="h-5 w-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">Análisis del Día</h4>
            <p className="text-sm text-gray-500">Tendencias y patrones</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Número más activo</span>
            <span className="font-semibold text-gray-900">15 (3 veces hoy)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Pares vs Impares</span>
            <span className="font-semibold text-gray-900">58% pares</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Mayor jackpot</span>
            <span className="font-semibold text-gray-900">RD$ 15M (LN)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Tiempo promedio</span>
            <span className="font-semibold text-gray-900">7.2 días</span>
          </div>
        </div>
        
        <button className="mt-4 w-full rounded-lg bg-gradient-to-r from-gray-800 to-gray-900 py-2.5 text-sm font-medium text-white transition-all hover:shadow-lg hover:scale-[1.02]">
          Análisis Avanzado
        </button>
      </div>
    </div>
  );
}