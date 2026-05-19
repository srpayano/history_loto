'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Search, Bell, User, Calendar, BarChart3 } from 'lucide-react';
import { useLotteries } from '@/hooks/useLottery';
import { LOTTERIES } from '@/lib/types';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: lotteries = LOTTERIES } = useLotteries();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-blue-600">
                <span className="text-xl font-bold text-white">HL</span>
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-gray-900">History Loto</h1>
                <p className="text-xs text-gray-500">Resultados Dominicanos</p>
              </div>
            </Link>
          </div>

          {/* Navegación Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
              Inicio
            </Link>
            <Link href="/results" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
              Resultados
            </Link>
            <Link href="/statistics" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
              Estadísticas
            </Link>
            <Link href="/tickets" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
              Tickets
            </Link>
            <Link href="/news" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
              Noticias
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">
              Acerca de
            </Link>
          </nav>

          {/* Acciones */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
              <Calendar size={16} />
              <span>Hoy: {new Date().toLocaleDateString('es-DO')}</span>
            </button>
            
            <button className="rounded-full p-2 hover:bg-gray-100 transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            
            <button className="rounded-full p-2 hover:bg-gray-100 transition-colors relative" aria-label="Notifications">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                3
              </span>
            </button>
            
            <button className="rounded-full p-2 hover:bg-gray-100 transition-colors" aria-label="User profile">
              <User size={20} />
            </button>
          </div>
        </div>

        {/* Navegación Mobile */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col gap-4">
              <Link href="/" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors py-2">
                Inicio
              </Link>
              <Link href="/results" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors py-2">
                Resultados
              </Link>
              <Link href="/statistics" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors py-2">
                Estadísticas
              </Link>
              <Link href="/tickets" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors py-2">
                Tickets
              </Link>
              <Link href="/news" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors py-2">
                Noticias
              </Link>
              <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors py-2">
                Acerca de
              </Link>
              
              {/* Loterías en mobile */}
              <div className="pt-4 border-t">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Loterías
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {lotteries.slice(0, 4).map((lottery) => (
                    <Link
                      key={lottery.id}
                      href={`/lottery/${lottery.slug}`}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-gray-100 transition-colors"
                      style={{ borderLeft: `4px solid ${lottery.color}` }}
                    >
                      <div className="font-medium">{lottery.name}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Barra de loterías */}
        <div className="hidden md:flex items-center gap-4 py-3 border-t">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
            <BarChart3 size={16} />
            <span>Loterías:</span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {lotteries.map((lottery) => (
              <Link
                key={lottery.id}
                href={`/lottery/${lottery.slug}`}
                className="flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-100"
                style={{ 
                  backgroundColor: `${lottery.color}15`,
                  color: lottery.color,
                  border: `1px solid ${lottery.color}30`
                }}
              >
                <div 
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: lottery.color }}
                />
                {lottery.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}