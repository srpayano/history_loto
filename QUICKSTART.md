# History Loto - Documentación Rápida

## 🚀 Inicio Rápido

### Desarrollo Local
```bash
# 1. Clonar repositorio
git clone https://github.com/srpayano/history_loto.git
cd history_loto

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local

# 4. Iniciar servidor de desarrollo
npm run dev
```

### Producción
```bash
# 1. Ejecutar script de despliegue
chmod +x deploy-server.sh
./deploy-server.sh

# 2. Configurar dominio y SSL (opcional)
# Editar /etc/nginx/sites-available/history-loto
# Ejecutar: certbot --nginx -d tu-dominio.com
```

## 📁 Estructura del Proyecto

```
history_loto/
├── app/                    # Next.js App Router
│   ├── api/               # Endpoints API
│   ├── page.tsx           # Página principal
│   └── layout.tsx         # Layout principal
├── components/            # Componentes React
│   ├── layout/           # Header, Footer, etc.
│   ├── lottery/          # Componentes de loterías
│   ├── results/          # Componentes de resultados
│   ├── statistics/       # Componentes de estadísticas
│   ├── search/           # Componentes de búsqueda
│   └── news/             # Componentes de noticias
├── lib/                  # Utilidades
│   ├── api/              # Cliente API
│   ├── types/            # TypeScript types
│   └── utils/            # Funciones helpers
├── hooks/                # Custom React hooks
├── store/                # Zustand stores
├── public/               # Assets estáticos
└── styles/               # Estilos globales
```

## 🔧 Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo
npm run build        # Construye para producción
npm start            # Ejecuta build de producción
npm run lint         # Ejecuta ESLint

# Utilidades
npm run update-app   # Actualiza aplicación (git pull + build)
```

## 🌐 Endpoints API

### GET `/api/lotteries`
```json
[
  {
    "id": "ln",
    "name": "Lotería Nacional",
    "slug": "lotería-nacional",
    "description": "Sorteo tradicional...",
    "schedule": ["Lunes", "Miércoles", "Viernes", "Sábado"],
    "drawTime": "21:00",
    "color": "#DC2626",
    "logo": "/images/lotteries/ln.png",
    "isActive": true
  }
]
```

### GET `/api/results/live`
```json
{
  "ln": {
    "id": "1",
    "lotteryId": "ln",
    "drawDate": "2024-01-15T21:00:00.000Z",
    "drawTime": "21:00",
    "numbers": ["12", "34", "56", "78", "90"],
    "prizes": [
      {"prize": "Primer Premio", "amount": 5000000, "winners": 1}
    ],
    "jackpot": 5000000,
    "status": "completed"
  }
}
```

## 🎨 Componentes Principales

### `LiveResultsCard`
Muestra resultados en vivo con:
- Números del sorteo
- Premios y jackpot
- Estado (pendiente/completado)
- Acciones rápidas

### `LotteryCard`
Tarjeta de lotería con:
- Información de la lotería
- Horario de sorteos
- Tiempo restante para próximo sorteo
- Estadísticas rápidas

### `StatisticsCard`
Estadísticas en tiempo real:
- Números más frecuentes
- Números fríos/calientes
- Análisis del día

## 📊 Base de Datos

### Esquema Principal
```sql
-- Loterías
CREATE TABLE lotteries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  schedule TEXT[],
  draw_time VARCHAR(20),
  color VARCHAR(7),
  logo_url VARCHAR(255),
  is_active BOOLEAN DEFAULT true
);

-- Resultados
CREATE TABLE lottery_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lottery_id VARCHAR(50) REFERENCES lotteries(id),
  draw_date DATE NOT NULL,
  draw_time VARCHAR(20),
  numbers VARCHAR(2)[] NOT NULL,
  special_numbers VARCHAR(2)[],
  prizes JSONB,
  jackpot DECIMAL(15, 2),
  status VARCHAR(20) DEFAULT 'pending'
);
```

## 🔒 Seguridad

### Variables de Entorno Críticas
- `NEXTAUTH_SECRET`: Mínimo 32 caracteres aleatorios
- `DATABASE_URL`: URL de conexión a PostgreSQL
- No commitear `.env.local` al repositorio

### Recomendaciones
1. Usar HTTPS en producción
2. Implementar rate limiting
3. Validar inputs del usuario
4. Usar prepared statements para SQL
5. Configurar CORS apropiadamente

## 📱 Responsive Design

El diseño es completamente responsive:
- **Mobile**: 100% optimizado para pantallas pequeñas
- **Tablet**: Layout adaptativo
- **Desktop**: Experiencia completa

## 🚀 Despliegue en Vercel (Recomendado)

1. Conectar repositorio GitHub a Vercel
2. Configurar variables de entorno en dashboard
3. Deploy automático con cada push

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/srpayano/history_loto)

## 🐳 Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📈 Monitoreo

### PM2
```bash
pm2 status              # Ver estado
pm2 logs history-loto   # Ver logs
pm2 monit               # Monitor en tiempo real
```

### Nginx
```bash
# Logs de acceso
tail -f /var/log/nginx/access.log

# Logs de error
tail -f /var/log/nginx/error.log
```

## 🆘 Troubleshooting

### La aplicación no inicia
```bash
# Ver logs de PM2
pm2 logs history-loto --lines 100

# Verificar puerto
netstat -tlnp | grep :3000

# Verificar variables de entorno
echo $NODE_ENV
```

### Error de base de datos
```bash
# Verificar que PostgreSQL está corriendo
sudo systemctl status postgresql

# Probar conexión
psql -U historyloto -d history_loto -h localhost
```

### Error de permisos
```bash
# Corregir permisos
chown -R historyloto:historyloto /home/historyloto/app
chmod -R 755 /home/historyloto/app
```

## 🤝 Contribuir

1. Fork el repositorio
2. Crear rama de feature (`git checkout -b feature/amazing-feature`)
3. Commit cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abrir Pull Request

## 📄 Licencia

MIT - Ver [LICENSE](LICENSE) para más detalles.

## 📞 Soporte

- **Issues**: [GitHub Issues](https://github.com/srpayano/history_loto/issues)
- **Email**: info@historyloto.com
- **Documentación**: [Wiki del proyecto](https://github.com/srpayano/history_loto/wiki)