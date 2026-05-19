'use client';

import { Lottery } from '@/lib/types';
import { Clock, Calendar, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useNextDrawTime } from '@/hooks/useLottery';

interface LotteryCardProps {
  lottery: Lottery;
}

export default function LotteryCard({ lottery }: LotteryCardProps) {
  const { calculateNextDraw, formatTimeRemaining } = useNextDrawTime(lottery);
  const nextDraw = calculateNextDraw();
  const timeRemaining = formatTimeRemaining(nextDraw);

  return (
    <Link href={`/lottery/${lottery.slug}`}>
      <div 
        className="group relative overflow-hidden rounded-xl border p-6 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer"
        style={{ 
          borderColor: `${lottery.color}40`,
          backgroundColor: `${lottery.color}05`
        }}
      >
        {/* Decorative background */}
        <div 
          className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-10 transition-opacity group-hover:opacity-20"
          style={{ backgroundColor: lottery.color }}
        />
        
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{lottery.name}</h3>
              <p className="text-sm text-gray-600">{lottery.description}</p>
            </div>
            <div 
              className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: lottery.color }}
            >
              {lottery.name.charAt(0)}
            </div>
          </div>

          {/* Schedule */}
          <div className="mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Calendar size={14} />
              <span>Horario:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {lottery.schedule.map((day, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 text-xs font-medium rounded-md"
                  style={{ 
                    backgroundColor: `${lottery.color}15`,
                    color: lottery.color,
                    border: `1px solid ${lottery.color}30`
                  }}
                >
                  {day}
                </span>
              ))}
            </div>
          </div>

          {/* Next Draw */}
          <div className="mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <Clock size={14} />
              <span>Próximo sorteo:</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-bold text-gray-900">{lottery.drawTime}</div>
                <div className="text-sm text-gray-500">
                  {nextDraw.toLocaleDateString('es-DO', { weekday: 'long', day: 'numeric', month: 'long' })}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-700">Falta</div>
                <div className="text-xl font-bold" style={{ color: lottery.color }}>
                  {timeRemaining}
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <TrendingUp size={14} className="text-gray-400" />
                <span className="text-gray-600">Resultados hoy:</span>
              </div>
              <span className="font-bold text-gray-900">3</span>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6">
            <button 
              className="w-full py-2 text-sm font-medium rounded-lg transition-colors"
              style={{ 
                backgroundColor: lottery.color,
                color: 'white'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              Ver Resultados
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}