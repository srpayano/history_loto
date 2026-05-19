# History Loto - Plataforma de Resultados de Loterías Dominicanas

Plataforma web moderna para mostrar resultados de todas las loterías dominicanas en tiempo real, con histórico completo, estadísticas y noticias.

## Características

- **Resultados en vivo** de todas las loterías dominicanas
- **Histórico completo** desde el inicio de cada lotería
- **Estadísticas avanzadas** y análisis de números
- **Sistema de predicciones** basado en histórico
- **Diseño responsive** y moderno
- **API REST** para integración con otros sistemas
- **Dashboard administrativo** para gestión de datos

## Loterías Soportadas

- Lotería Nacional
- Leidsa
- Loteka
- La Primera
- Real
- Americana
- Y más...

## Stack Tecnológico

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Estado**: Zustand + React Query
- **UI Components**: Radix UI + Lucide React
- **Gráficos**: Recharts
- **API**: Next.js API Routes
- **Base de datos**: PostgreSQL (producción) / SQLite (desarrollo)
- **Autenticación**: NextAuth.js
- **Despliegue**: Vercel / Docker

## Estructura del Proyecto

```
history_loto/
├── app/                    # Next.js App Router
│   ├── api/               # Endpoints API
│   │   ├── lotteries/     # API de loterías
│   │   ├── results/       # API de resultados
│   │   ├── statistics/    # API de estadísticas
│   │   └── news/          # API de noticias
│   ├── lottery/           # Páginas por lotería
│   ├── results/           # Páginas de resultados
│   ├── statistics/        # Páginas de estadísticas
│   └── page.tsx           # Página principal
├── components/            # Componentes React
│   ├── layout/           # Layout components
│   ├── lottery/          # Components de loterías
│   ├── results/          # Components de resultados
│   ├── statistics/       # Components de estadísticas
│   ├── search/           # Components de búsqueda
│   ├── news/             # Components de noticias
│   └── ui/               # UI components genéricos
├── lib/                  # Utilidades y configuraciones
│   ├── api/              # Cliente API
│   ├── types/            # TypeScript types
│   └── utils/            # Funciones utilitarias
├── hooks/                # Custom React hooks
├── store/                # Zustand stores
├── public/               # Assets estáticos
└── styles/               # Estilos globales
```

## API Endpoints

### Loterías
- `GET /api/lotteries` - Lista todas las loterías
- `GET /api/lotteries/:id` - Obtiene una lotería específica

### Resultados
- `GET /api/results/live` - Resultados en vivo
- `GET /api/results/lottery/:id` - Resultados por lotería
- `GET /api/results/date/:date` - Resultados por fecha
- `GET /api/results/search` - Búsqueda avanzada

### Estadísticas
- `GET /api/statistics/lottery/:id` - Estadísticas por lotería
- `GET /api/statistics/number-frequency/:lotteryId/:number` - Frecuencia de número

### Noticias
- `GET /api/news` - Lista de noticias
- `GET /api/news/featured` - Noticias destacadas

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/srpayano/history_loto.git
cd history_loto
```

2. Instalar dependencias:
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env.local
```

4. Ejecutar en desarrollo:
```bash
npm run dev
```

5. Abrir en el navegador: http://localhost:3000

## Variables de Entorno

```env
DATABASE_URL=postgresql://user:password@localhost:5432/history_loto
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Despliegue

### Vercel (Recomendado)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/srpayano/history_loto)

### Docker
```bash
docker build -t history-loto .
docker run -p 3000:3000 history-loto
```

### Servidor Propio
```bash
npm run build
npm start
```

## Scripts Disponibles

- `npm run dev` - Desarrollo con hot reload
- `npm run build` - Build para producción
- `npm start` - Ejecutar build de producción
- `npm run lint` - Ejecutar ESLint
- `npm run type-check` - Verificar tipos TypeScript

## Base de Datos

### Esquema Principal
```sql
CREATE TABLE lotteries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  schedule TEXT[],
  draw_time VARCHAR(20),
  color VARCHAR(7),
  logo_url VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE lottery_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lottery_id VARCHAR(50) REFERENCES lotteries(id),
  draw_date DATE NOT NULL,
  draw_time VARCHAR(20),
  numbers VARCHAR(2)[] NOT NULL,
  special_numbers VARCHAR(2)[],
  prizes JSONB,
  jackpot DECIMAL(15, 2),
  total_sales DECIMAL(15, 2),
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(lottery_id, draw_date, draw_time)
);

CREATE INDEX idx_lottery_results_draw_date ON lottery_results(draw_date DESC);
CREATE INDEX idx_lottery_results_lottery_id ON lottery_results(lottery_id);
```

### Migración de Datos
```bash
npm run db:migrate
npm run db:seed
```

## Características Futuras

- [ ] App móvil nativa (React Native)
- [ ] Notificaciones push
- [ ] Sistema de usuarios y favoritos
- [ ] API pública para desarrolladores
- [ ] Widgets embebibles
- [ ] Análisis predictivo con ML
- [ ] Integración con redes sociales
- [ ] Sistema de suscripciones premium

## Contribuir

1. Fork el repositorio
2. Crear una rama (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## Licencia

MIT

## Contacto

- **Email**: info@historyloto.com
- **Website**: https://historyloto.com
- **GitHub**: [@srpayano](https://github.com/srpayano)

## Agradecimientos

- Inspirado en "El Boleto Ganador"
- Comunidad de loterías dominicanas
- Contribuidores y testers