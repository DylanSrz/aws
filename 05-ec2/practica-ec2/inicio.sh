#!/bin/bash
export DEBIAN_FRONTEND=noninteractive

# Actualizar paquetes
apt-get update -y

# Instalar Apache y herramientas
apt-get install -y apache2 unzip curl

# Habilitar e iniciar Apache
systemctl enable --now apache2

# Crear la página HTML
echo "<h1>Hola desde la instancia de Dylan</h1>" > /var/www/html/index.html

# Instalar AWS CLI v2
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o /tmp/awscliv2.zip
unzip -q /tmp/awscliv2.zip -d /tmp
/tmp/aws/install
EOF