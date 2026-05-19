# History Loto - Deployment Guide

## Servidor: 101.44.186.101

### 1. Configuración Inicial del Servidor

```bash
# Conectarse al servidor
sshpass -p '9njq8ffm37TR6fgu' ssh root@101.44.186.101

# Actualizar sistema
apt update && apt upgrade -y

# Instalar Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Instalar PM2 para process management
npm install -g pm2

# Instalar Nginx
apt install -y nginx

# Instalar PostgreSQL (opcional, para producción)
apt install -y postgresql postgresql-contrib

# Crear usuario para la aplicación
adduser --disabled-password --gecos "" historyloto
```

### 2. Clonar y Configurar la Aplicación

```bash
# Como usuario historyloto
su - historyloto

# Clonar repositorio
git clone https://github.com/srpayano/history_loto.git
cd history_loto

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus configuraciones
```

### 3. Configuración de Base de Datos (PostgreSQL)

```bash
# Como postgres user
sudo -u postgres psql

-- Crear base de datos
CREATE DATABASE history_loto;
CREATE USER historyloto WITH PASSWORD 'tu_password_seguro';
GRANT ALL PRIVILEGES ON DATABASE history_loto TO historyloto;

-- Salir
\q
```

### 4. Configuración de Nginx

```bash
# Crear configuración de sitio
sudo nano /etc/nginx/sites-available/history-loto

# Contenido:
server {
    listen 80;
    server_name historyloto.com www.historyloto.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    
    # SSL (opcional, después de configurar certificado)
    # listen 443 ssl;
    # ssl_certificate /etc/letsencrypt/live/historyloto.com/fullchain.pem;
    # ssl_certificate_key /etc/letsencrypt/live/historyloto.com/privkey.pem;
}

# Habilitar sitio
sudo ln -s /etc/nginx/sites-available/history-loto /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Configuración de PM2

```bash
# Como usuario historyloto
cd ~/history_loto

# Crear ecosystem file
nano ecosystem.config.js

# Contenido:
module.exports = {
  apps: [{
    name: 'history-loto',
    script: 'npm',
    args: 'start',
    cwd: '/home/historyloto/history_loto',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
};

# Iniciar aplicación con PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup

# Configurar PM2 para iniciar con el sistema
sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u historyloto --hp /home/historyloto
sudo systemctl enable pm2-historyloto
```

### 6. Configuración de SSL (Opcional)

```bash
# Instalar Certbot
apt install -y certbot python3-certbot-nginx

# Obtener certificado SSL
certbot --nginx -d historyloto.com -d www.historyloto.com

# Configurar renovación automática
echo "0 12 * * * /usr/bin/certbot renew --quiet" | sudo crontab -
```

### 7. Configuración de Firewall

```bash
# Configurar UFW
ufw allow ssh
ufw allow http
ufw allow https
ufw enable
```

### 8. Monitoreo y Mantenimiento

```bash
# Ver logs de la aplicación
pm2 logs history-loto

# Ver estado
pm2 status

# Reiniciar aplicación
pm2 restart history-loto

# Actualizar aplicación
cd ~/history_loto
git pull
npm install
npm run build
pm2 restart history-loto
```

### 9. Variables de Entorno (.env.local)

```env
# Base de datos
DATABASE_URL=postgresql://historyloto:tu_password_seguro@localhost:5432/history_loto

# Next.js
NEXTAUTH_URL=https://historyloto.com
NEXTAUTH_SECRET=tu_secreto_muy_largo_y_complejo_aqui
NEXT_PUBLIC_API_URL=https://historyloto.com/api

# Otros
NODE_ENV=production
PORT=3000
```

### 10. Scripts de Utilidad

Crear `scripts/deploy.sh`:

```bash
#!/bin/bash
set -e

echo "🔄 Actualizando código..."
cd /home/historyloto/history_loto
git pull origin main

echo "📦 Instalando dependencias..."
npm install

echo "🏗️  Construyendo aplicación..."
npm run build

echo "🔄 Reiniciando aplicación..."
pm2 restart history-loto

echo "✅ ¡Despliegue completado!"
```

### 11. Backup de Base de Datos

```bash
#!/bin/bash
# backup.sh
BACKUP_DIR="/home/historyloto/backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/history_loto_$DATE.sql"

mkdir -p $BACKUP_DIR
pg_dump -U historyloto history_loto > $BACKUP_FILE
gzip $BACKUP_FILE

# Mantener solo últimos 7 días
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete
```

### 12. Troubleshooting

**Problema: Aplicación no inicia**
```bash
# Ver logs
pm2 logs history-loto --lines 100

# Verificar puerto
netstat -tlnp | grep :3000

# Verificar variables de entorno
echo $NODE_ENV
```

**Problema: Nginx no sirve la aplicación**
```bash
# Verificar configuración Nginx
sudo nginx -t

# Ver logs de Nginx
sudo tail -f /var/log/nginx/error.log

# Verificar que la app está corriendo
curl http://localhost:3000
```

**Problema: Base de datos no conecta**
```bash
# Verificar que PostgreSQL está corriendo
sudo systemctl status postgresql

# Probar conexión
psql -U historyloto -d history_loto -h localhost
```

### 13. Escalabilidad

Para alto tráfico:

1. **Aumentar instancias PM2:**
```bash
pm2 scale history-loto 4
```

2. **Configurar load balancer:**
```nginx
upstream history_loto_backend {
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
    server 127.0.0.1:3003;
}
```

3. **Configurar Redis para cache:**
```bash
apt install -y redis-server
```

### 14. Monitoreo con PM2

```bash
# Instalar monitor web
pm2 install pm2-web

# Acceder al dashboard en http://localhost:9615
```

### 15. Actualización Automática con Webhooks

Crear `scripts/webhook.js` para GitHub webhooks y configurar en repositorio.

---

**Nota:** Este deployment está optimizado para producción. Para desarrollo local, usar `npm run dev` en lugar de PM2.