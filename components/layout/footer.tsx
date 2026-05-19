import Link from 'next/link';
import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-blue-600">
                <span className="text-xl font-bold text-white">HL</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">History Loto</h2>
                <p className="text-sm text-gray-500">Resultados Dominicanos</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Plataforma líder de resultados de loterías dominicanas. 
              Consulta resultados en vivo, histórico completo y estadísticas.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors">
                Instagram
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/results" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                  Resultados en Vivo
                </Link>
              </li>
              <li>
                <Link href="/statistics" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                  Estadísticas
                </Link>
              </li>
              <li>
                <Link href="/tickets" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                  Revisar Tickets
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                  Noticias
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                  Acerca de
                </Link>
              </li>
            </ul>
          </div>

          {/* Loterías */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Loterías</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/lottery/lotería-nacional" className="text-sm text-gray-600 hover:text-red-600 transition-colors">
                  Lotería Nacional
                </Link>
              </li>
              <li>
                <Link href="/lottery/leidsa" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  Leidsa
                </Link>
              </li>
              <li>
                <Link href="/lottery/loteka" className="text-sm text-gray-600 hover:text-green-600 transition-colors">
                  Loteka
                </Link>
              </li>
              <li>
                <Link href="/lottery/la-primera" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                  La Primera
                </Link>
              </li>
              <li>
                <Link href="/lottery/real" className="text-sm text-gray-600 hover:text-yellow-600 transition-colors">
                  Real
                </Link>
              </li>
              <li>
                <Link href="/lottery/americana" className="text-sm text-gray-600 hover:text-pink-600 transition-colors">
                  Americana
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Email: info@historyloto.com</li>
              <li>Teléfono: (809) 555-1234</li>
              <li>WhatsApp: (809) 555-5678</li>
              <li className="pt-4">
                <p className="text-xs text-gray-500">
                  Soporte disponible 24/7
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              © {currentYear} History Loto. Todos los derechos reservados.
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-red-600 transition-colors">
                Privacidad
              </Link>
              <Link href="/terms" className="hover:text-red-600 transition-colors">
                Términos
              </Link>
              <Link href="/disclaimer" className="hover:text-red-600 transition-colors">
                Descargo
              </Link>
              <Link href="/sitemap" className="hover:text-red-600 transition-colors">
                Mapa del sitio
              </Link>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Heart size={16} className="text-red-500" />
              <span>Hecho con pasión en República Dominicana</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}