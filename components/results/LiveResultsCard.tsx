'use client';

import { LotteryResult } from '@/lib/types';
import { Trophy, Clock, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface LiveResultsCardProps {
  result: LotteryResult;
}

export default function LiveResultsCard({ result }: LiveResultsCardProps) {
  const getLotteryName = (id: string) => {
    const names: Record<string, string> = {
      'ln': 'Lotería Nacional',
      'leidsa': 'Leidsa',
      'loteka': 'Loteka',
      'primera': 'La Primera',
      'real': 'Real',
      'americana': 'Americana',
    };
    return names[id] || id;
  };

  const getLotteryColor = (id: string) => {
    const colors: Record<string, string> = {
      'ln': 'bg-red-100 text-red-800 border-red-200',
      'leidsa': 'bg-blue-100 text-blue-800 border-blue-200',
      'loteka': 'bg-green-100 text-green-800 border-green-200',
      'primera': 'bg-purple-100 text-purple-800 border-purple-200',
      'real': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'americana': 'bg-pink-100 text-pink-800 border-pink-200',
    };
    return colors[id] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const isLive = result.status === 'pending';
  const drawDate = new Date(result.drawDate);

  return (
    <div className="rounded-lg border p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getLotteryColor(result.lotteryId)}`}>
            {getLotteryName(result.lotteryId)}
          </div>
          {isLive && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold">
              <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              EN VIVO
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock size={14} />
          <span>{result.drawTime}</span>
          <Calendar size={14} className="ml-2" />
          <span>{format(drawDate, 'dd/MM/yyyy', { locale: es })}</span>
        </div>
      </div>

      {/* Números principales */}
      <div className="flex flex-wrap gap-2 mb-3">
        {result.numbers.map((number, index) => (
          <div
            key={index}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gray-900 to-gray-700 text-white font-bold text-lg shadow-md"
          >
            {number.padStart(2, '0')}
          </div>
        ))}
        {result.specialNumbers?.map((number, index) => (
          <div
            key={`special-${index}`}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 text-white font-bold text-lg shadow-md"
          >
            {number.padStart(2, '0')}
          </div>
        ))}
      </div>

      {/* Premios */}
      <div className="space-y-2">
        {result.prizes.slice(0, 2).map((prize, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Trophy size={14} className="text-yellow-500" />
              <span className="font-medium">{prize.prize}</span>
            </div>
            <div className="text-right">
              <div className="font-bold text-gray-900">
                RD$ {prize.amount.toLocaleString('es-DO')}
              </div>
              <div className="text-xs text-gray-500">
                {prize.winners} ganador{prize.winners !== 1 ? 'es' : ''}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Jackpot */}
      {result.jackpot && (
        <div className="mt-3 pt-3 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Jackpot Acumulado</span>
            <span className="text-lg font-bold text-green-600">
              RD$ {result.jackpot.toLocaleString('es-DO')}
            </span>
          </div>
        </div>
      )}

      {/* Acciones */}
      <div className="mt-4 flex gap-2">
        <button className="flex-1 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors">
          Ver Detalles
        </button>
        <button className="flex-1 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
          Estadísticas
        </button>
        <button className="flex-1 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors">
          Compartir
        </button>
      </div>
    </div>
  );
}