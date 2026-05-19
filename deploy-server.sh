#!/bin/bash

# Script de instalación de History Loto en servidor
# Uso: ./deploy-server.sh

set -e

echo "🚀 Iniciando despliegue de History Loto..."

# 1. Actualizar sistema
echo "📦 Actualizando sistema..."
apt update && apt upgrade -y

# 2. Instalar Node.js 18+
echo "📦 Instalando Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# 3. Instalar PM2
echo "📦 Instalando PM2..."
npm install -g pm2

# 4. Instalar Nginx
echo "📦 Instalando Nginx..."
apt install -y nginx

# 5. Crear usuario de aplicación
echo "👤 Creando usuario de aplicación..."
if ! id "historyloto" &>/dev/null; then
    adduser --disabled-password --gecos "" historyloto
fi

# 6. Configurar directorio de aplicación
echo "📁 Configurando directorio..."
mkdir -p /home/historyloto/app
chown -R historyloto:historyloto /home/historyloto/app

# 7. Clonar repositorio
echo "📥 Clonando repositorio..."
cd /home/historyloto/app
if [ -d "history_loto" ]; then
    echo "⚠️  Directorio ya existe, actualizando..."
    cd history_loto
    sudo -u historyloto git pull origin main
else
    sudo -u historyloto git clone https://github.com/srpayano/history_loto.git
    cd history_loto
fi

# 8. Instalar dependencias
echo "📦 Instalando dependencias..."
sudo -u historyloto npm install

# 9. Configurar variables de entorno
echo "⚙️  Configurando variables de entorno..."
if [ ! -f ".env.local" ]; then
    sudo -u historyloto cp .env.example .env.local
    echo "✅ Archivo .env.local creado. Por favor configúralo manualmente."
fi

# 10. Construir aplicación
echo "🏗️  Construyendo aplicación..."
sudo -u historyloto npm run build

# 11. Configurar PM2
echo "⚙️  Configurando PM2..."
cat > /home/historyloto/app/history_loto/ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'history-loto',
    script: 'npm',
    args: 'start',
    cwd: '/home/historyloto/app/history_loto',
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
EOF

# 12. Iniciar aplicación con PM2
echo "🚀 Iniciando aplicación..."
cd /home/historyloto/app/history_loto
sudo -u historyloto pm2 start ecosystem.config.js
sudo -u historyloto pm2 save

# 13. Configurar PM2 para iniciar con el sistema
echo "⚙️  Configurando inicio automático..."
sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u historyloto --hp /home/historyloto

# 14. Configurar Nginx
echo "🌐 Configurando Nginx..."
cat > /etc/nginx/sites-available/history-loto << 'EOF'
server {
    listen 80;
    server_name _;
    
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
}
EOF

# 15. Habilitar sitio
ln -sf /etc/nginx/sites-available/history-loto /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# 16. Verificar configuración Nginx
echo "🔍 Verificando configuración Nginx..."
nginx -t

# 17. Reiniciar Nginx
echo "🔄 Reiniciando Nginx..."
systemctl restart nginx

# 18. Configurar firewall
echo "🔥 Configurando firewall..."
ufw allow ssh
ufw allow http
ufw allow https
ufw --force enable

# 19. Crear script de actualización
echo "📝 Creando script de actualización..."
cat > /home/historyloto/update-app.sh << 'EOF'
#!/bin/bash
set -e
echo "🔄 Actualizando History Loto..."
cd /home/historyloto/app/history_loto
sudo -u historyloto git pull origin main
sudo -u historyloto npm install
sudo -u historyloto npm run build
sudo -u historyloto pm2 restart history-loto
echo "✅ ¡Actualización completada!"
EOF

chmod +x /home/historyloto/update-app.sh

# 20. Verificar instalación
echo "🔍 Verificando instalación..."
sleep 3
curl -f http://localhost:3000 || echo "⚠️  La aplicación no responde inmediatamente, pero el proceso está en marcha."

echo ""
echo "=========================================="
echo "✅ ¡Instalación completada!"
echo "=========================================="
echo ""
echo "📊 Estado de la aplicación:"
sudo -u historyloto pm2 status
echo ""
echo "🌐 La aplicación debería estar disponible en:"
echo "   http://$(curl -s ifconfig.me)"
echo ""
echo "📋 Comandos útiles:"
echo "   Ver logs: pm2 logs history-loto"
echo "   Reiniciar: pm2 restart history-loto"
echo "   Actualizar: /home/historyloto/update-app.sh"
echo ""
echo "⚠️  Recuerda configurar las variables de entorno en:"
echo "   /home/historyloto/app/history_loto/.env.local"
echo ""
echo "🔒 Para SSL (HTTPS), instala Certbot:"
echo "   apt install -y certbot python3-certbot-nginx"
echo "   certbot --nginx -d tu-dominio.com"
echo "=========================================="