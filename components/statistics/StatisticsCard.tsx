'use client';

import { TrendingUp, TrendingDown, Minus, BarChart3, Target, Clock } from 'lucide-react';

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
    },
    {
      title: 'Número menos frecuente',
      value: '87',
      change: '-8%',
      trend: 'down' as const,
      description: 'Últimos 30 días',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Promedio de aparición',
      value: '7.2',
      change: '+1.5%',
      trend: 'up' as const,
      description: 'Por sorteo',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Días sin salir',
      value: '42',
      change: '0%',
      trend: 'neutral' as const,
      description: 'Número 99',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
    },
  ];

  const hotNumbers = [
    { number: '15', frequency: 42 },
    { number: '23', frequency: 38 },
    { number: '07', frequency: 35 },
    { number: '45', frequency: 33 },
    { number: '12', frequency: 31 },
  ];

  const coldNumbers = [
    { number: '87', frequency: 8 },
    { number: '99', frequency: 9 },
    { number: '64', frequency: 11 },
    { number: '92', frequency: 12 },
    { number: '71', frequency: 13 },
  ];

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className={`rounded-lg p-4 ${stat.bgColor}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{stat.title}</span>
              {stat.trend === 'up' && <TrendingUp size={16} className="text-green-600" />}
              {stat.trend === 'down' && <TrendingDown size={16} className="text-red-600" />}
              {stat.trend === 'neutral' && <Minus size={16} className="text-gray-600" />}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              <span className={`text-sm font-semibold ${stat.color}`}>{stat.change}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Hot & Cold Numbers */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Target size={18} />
            Números Calientes
          </h3>
          <button className="text-sm font-medium text-red-600 hover:text-red-700">
            Ver todos →
          </button>
        </div>
        
        <div className="grid grid-cols-5 gap-2">
          {hotNumbers.map((item) => (
            <div key={item.number} className="text-center">
              <div className="rounded-lg bg-gradient-to-br from-red-500 to-red-600 p-3 text-white">
                <div className="text-lg font-bold">{item.number}</div>
              </div>
              <div className="mt-1 text-xs text-gray-600">
                {item.frequency} veces
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Clock size={18} />
            Números Fríos
          </h3>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
            Ver todos →
          </button>
        </div>
        
        <div className="grid grid-cols-5 gap-2">
          {coldNumbers.map((item) => (
            <div key={item.number} className="text-center">
              <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-3 text-white">
                <div className="text-lg font-bold">{item.number}</div>
              </div>
              <div className="mt-1 text-xs text-gray-600">
                {item.frequency} veces
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analysis */}
      <div className="pt-4 border-t">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 size={18} className="text-gray-700" />
          <h4 className="font-medium text-gray-900">Análisis del Día</h4>
        </div>
        <div className="space-y-2 text-sm text-gray-600">
          <p>• El número <span className="font-semibold text-red-600">15</span> ha salido 3 veces esta semana</p>
          <p>• Los números pares tienen un 58% de frecuencia hoy</p>
          <p>• Mayor jackpot acumulado: <span className="font-semibold">RD$ 15M</span> en Lotería Nacional</p>
          <p>• Tiempo promedio entre repeticiones: <span className="font-semibold">7.2 días</span></p>
        </div>
        <button className="mt-4 w-full py-2 text-sm font-medium text-white bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg hover:opacity-90 transition-opacity">
          Análisis Avanzado
        </button>
      </div>
    </div>
  );
}