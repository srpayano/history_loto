'use client';

import { Lottery } from '@/lib/types';
import { Clock, Calendar, TrendingUp, ChevronRight } from 'lucide-react';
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
      <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer card-hover">
        {/* Gradient background */}
        <div 
          className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300"
          style={{ 
            background: `linear-gradient(135deg, ${lottery.color}20 0%, transparent 100%)`
          }}
        />
        
        <div className="relative z-10">
          {/* Header with logo and name */}
          <div className="mb-4 flex items-start justify-between">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <div 
                  className="flex h-12 w-12 items-center justify-center rounded-lg text-white font-bold text-lg shadow-md"
                  style={{ backgroundColor: lottery.color }}
                >
                  {lottery.name.split(' ').map(word => word[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{lottery.name}</h3>
                  <p className="text-sm text-gray-500">{lottery.description}</p>
                </div>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400 transition-transform group-hover:translate-x-1" />
          </div>

          {/* Schedule */}
          <div className="mb-4">
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <span>Horario:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {lottery.schedule.map((day, index) => (
                <span
                  key={index}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                >
                  {day}
                </span>
              ))}
            </div>
          </div>

          {/* Next Draw Countdown */}
          <div className="mb-6 rounded-lg bg-gradient-to-r from-gray-50 to-white p-4 border border-gray-100">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Próximo sorteo</span>
              </div>
              <span className="text-sm font-semibold" style={{ color: lottery.color }}>
                {lottery.drawTime}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900">{timeRemaining}</div>
                <div className="text-xs text-gray-500">
                  {nextDraw.toLocaleDateString('es-DO', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long' 
                  })}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-700">Falta</div>
                <div 
                  className="text-lg font-bold"
                  style={{ color: lottery.color }}
                >
                  {timeRemaining}
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">3</div>
                <div className="text-xs text-gray-500">Hoy</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">42</div>
                <div className="text-xs text-gray-500">Semana</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">168</div>
                <div className="text-xs text-gray-500">Mes</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">+12%</span>
            </div>
          </div>

          {/* CTA Button */}
          <button 
            className="mt-6 w-full rounded-lg py-3 font-medium transition-all duration-300 hover:shadow-md"
            style={{ 
              backgroundColor: lottery.color,
              color: 'white'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Ver Resultados
          </button>
        </div>
      </div>
    </Link>
  );
}