import Link from 'next/link';
import { Heart, Shield, Clock, Award } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Brand and description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">History Loto</h2>
                <p className="text-sm text-gray-600">Resultados Dominicanos</p>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed">
              Plataforma líder para consultar resultados de loterías dominicanas. 
              Información confiable, actualizada y completa.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-green-600" />
                <span>100% Confiable</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4 text-blue-600" />
                <span>Tiempo Real</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/results" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Resultados en Vivo
                </Link>
              </li>
              <li>
                <Link href="/statistics" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Estadísticas Avanzadas
                </Link>
              </li>
              <li>
                <Link href="/predictions" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Predicciones Inteligentes
                </Link>
              </li>
              <li>
                <Link href="/tickets" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Revisar Tickets
                </Link>
              </li>
              <li>
                <Link href="/historical" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Histórico Completo
                </Link>
              </li>
            </ul>
          </div>

          {/* Lotteries */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Loterías</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/lottery/lotería-nacional" className="text-gray-600 hover:text-red-600 transition-colors">
                  Lotería Nacional
                </Link>
              </li>
              <li>
                <Link href="/lottery/leidsa" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Leidsa
                </Link>
              </li>
              <li>
                <Link href="/lottery/loteka" className="text-gray-600 hover:text-green-600 transition-colors">
                  Loteka
                </Link>
              </li>
              <li>
                <Link href="/lottery/la-primera" className="text-gray-600 hover:text-purple-600 transition-colors">
                  La Primera
                </Link>
              </li>
              <li>
                <Link href="/lottery/real" className="text-gray-600 hover:text-yellow-600 transition-colors">
                  Real
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact and legal */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Contacto</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="font-medium">Email:</span>
                <a href="mailto:info@historyloto.com" className="hover:text-blue-600 transition-colors">
                  info@historyloto.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium">Soporte:</span>
                <a href="mailto:soporte@historyloto.com" className="hover:text-blue-600 transition-colors">
                  soporte@historyloto.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium">WhatsApp:</span>
                <span>(809) 555-1234</span>
              </li>
              <li className="pt-4">
                <p className="text-sm text-gray-500">
                  Soporte disponible 24/7 para consultas y asistencia.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-200" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-gray-500">
            © {currentYear} History Loto. Todos los derechos reservados.
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="text-gray-500 hover:text-gray-900 transition-colors">
              Privacidad
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-gray-900 transition-colors">
              Términos
            </Link>
            <Link href="/disclaimer" className="text-gray-500 hover:text-gray-900 transition-colors">
              Descargo
            </Link>
            <Link href="/sitemap" className="text-gray-500 hover:text-gray-900 transition-colors">
              Mapa del sitio
            </Link>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Heart className="h-4 w-4 text-red-500" />
            <span>Hecho con pasión en República Dominicana</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400 max-w-2xl mx-auto">
            History Loto es una plataforma informativa. Los resultados mostrados son obtenidos de fuentes oficiales. 
            Juega responsablemente. El juego puede ser adictivo. Prohibida la venta a menores de edad.
          </p>
        </div>
      </div>
    </footer>
  );
}