'use client';

import { Clock, ExternalLink } from 'lucide-react';

interface NewsCardProps {
  title: string;
  excerpt: string;
  date: string;
  category: 'lottery' | 'announcement' | 'winner' | 'sports' | 'entertainment';
}

export default function NewsCard({ title, excerpt, date, category }: NewsCardProps) {
  const getCategoryColor = (cat: string) => {
    const colors: Record<string, string> = {
      lottery: 'bg-red-100 text-red-800',
      announcement: 'bg-blue-100 text-blue-800',
      winner: 'bg-green-100 text-green-800',
      sports: 'bg-purple-100 text-purple-800',
      entertainment: 'bg-yellow-100 text-yellow-800',
    };
    return colors[cat] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryLabel = (cat: string) => {
    const labels: Record<string, string> = {
      lottery: 'Lotería',
      announcement: 'Anuncio',
      winner: 'Ganador',
      sports: 'Deportes',
      entertainment: 'Entretenimiento',
    };
    return labels[cat] || cat;
  };

  return (
    <div className="group cursor-pointer">
      <div className="rounded-lg border p-4 hover:shadow-md transition-all hover:border-gray-300">
        <div className="flex items-start justify-between mb-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(category)}`}>
            {getCategoryLabel(category)}
          </span>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock size={12} />
            <span>{date}</span>
          </div>
        </div>
        
        <h4 className="font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
          {title}
        </h4>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <button className="text-sm font-medium text-red-600 hover:text-red-700 flex items-center gap-1">
            Leer más
            <ExternalLink size={14} />
          </button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-gray-300 to-gray-400"></div>
            <div className="text-xs">
              <div className="font-medium text-gray-900">History Loto</div>
              <div className="text-gray-500">Equipo editorial</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}