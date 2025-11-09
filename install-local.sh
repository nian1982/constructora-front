# Script alternativo de configuración para Gestión App

echo "🏗️  Configuración alternativa para Gestión App"
echo "============================================="

# Cambiar al directorio del proyecto
cd "$(dirname "$0")"

echo "📦 Instalando dependencias localmente..."
npm install --no-save --legacy-peer-deps

if [ $? -eq 0 ]; then
    echo "✅ Dependencias instaladas correctamente"
else
    echo "❌ Error al instalar dependencias"
    echo "🔧 Intentando con configuración alternativa..."
    npm install --force
fi

echo ""
echo "🎉 Configuración completada!"
echo ""
echo "Para ejecutar la aplicación:"
echo "  npm run start"
echo "  o"
echo "  ng serve"
echo ""
echo "La aplicación estará disponible en: http://localhost:4200"