'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Bell, User, Menu, X, Calendar, TrendingUp, Trophy } from 'lucide-react';
import { useLotteries } from '@/hooks/useLottery';
import { LOTTERIES } from '@/lib/types';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { data: lotteries = LOTTERIES } = useLotteries();

  const today = new Date();
  const formattedDate = today.toLocaleDateString('es-DO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500">
                <span className="text-xs font-bold text-white">!</span>
              </div>
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold tracking-tight text-transparent">
                History Loto
              </h1>
              <p className="text-xs text-gray-500">Resultados Dominicanos</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Inicio
            </Link>
            <Link href="/results" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Resultados
            </Link>
            <Link href="/statistics" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Estadísticas
            </Link>
            <Link href="/predictions" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Predicciones
            </Link>
            <Link href="/tickets" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Tickets
            </Link>
            <Link href="/news" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
              Noticias
            </Link>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden md:flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar números, fechas..."
                className="bg-transparent text-sm outline-none placeholder:text-gray-400 w-48"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Date */}
            <div className="hidden lg:flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">{formattedDate}</span>
            </div>

            {/* Notifications */}
            <button className="relative rounded-full p-2 hover:bg-gray-100 transition-colors">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                3
              </span>
            </button>

            {/* User */}
            <button className="rounded-full p-2 hover:bg-gray-100 transition-colors">
              <User className="h-5 w-5 text-gray-600" />
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden rounded-lg p-2 hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 text-gray-600" />
              ) : (
                <Menu className="h-5 w-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Lottery quick access */}
        <div className="hidden md:flex items-center justify-between border-t border-gray-100 py-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-gray-700">En vivo ahora:</span>
            </div>
            <div className="flex items-center gap-2">
              {lotteries.slice(0, 3).map((lottery) => (
                <Link
                  key={lottery.id}
                  href={`/lottery/${lottery.slug}`}
                  className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all hover:scale-105"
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
          
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-xs text-gray-500">Actualizado hace 2 min</span>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              {/* Mobile search */}
              <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-3">
                <Search className="h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar números, fechas..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Mobile navigation */}
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/"
                  className="rounded-lg bg-gray-50 p-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Inicio
                </Link>
                <Link
                  href="/results"
                  className="rounded-lg bg-gray-50 p-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Resultados
                </Link>
                <Link
                  href="/statistics"
                  className="rounded-lg bg-gray-50 p-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Estadísticas
                </Link>
                <Link
                  href="/predictions"
                  className="rounded-lg bg-gray-50 p-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Predicciones
                </Link>
                <Link
                  href="/tickets"
                  className="rounded-lg bg-gray-50 p-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Tickets
                </Link>
                <Link
                  href="/news"
                  className="rounded-lg bg-gray-50 p-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Noticias
                </Link>
              </div>

              {/* Mobile lotteries */}
              <div className="pt-4 border-t">
                <h3 className="mb-3 text-sm font-semibold text-gray-700">Loterías</h3>
                <div className="grid grid-cols-3 gap-2">
                  {lotteries.map((lottery) => (
                    <Link
                      key={lottery.id}
                      href={`/lottery/${lottery.slug}`}
                      className="flex flex-col items-center gap-1 rounded-lg p-2 text-center transition-colors hover:bg-gray-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div
                        className="h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: lottery.color }}
                      >
                        {lottery.name.charAt(0)}
                      </div>
                      <span className="text-xs font-medium text-gray-700">{lottery.name.split(' ')[0]}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}