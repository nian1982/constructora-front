# Script de instalación y configuración

echo "🏗️  Configurando Gestión App - Sistema de Gestión de Construcción"
echo "============================================================="

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js (versión 18 o superior)"
    exit 1
fi

# Verificar versión de Node.js
node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$node_version" -lt 18 ]; then
    echo "❌ Se requiere Node.js versión 18 o superior. Versión actual: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detectado"

# Instalar dependencias
echo ""
echo "📦 Instalando dependencias..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencias instaladas correctamente"
else
    echo "❌ Error al instalar dependencias"
    exit 1
fi

# Verificar Angular CLI
if ! command -v ng &> /dev/null; then
    echo ""
    echo "🔧 Angular CLI no está instalado globalmente"
    read -p "¿Instalar Angular CLI globalmente? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        npm install -g @angular/cli
        if [ $? -eq 0 ]; then
            echo "✅ Angular CLI instalado"
        else
            echo "❌ Error al instalar Angular CLI"
        fi
    fi
fi

echo ""
echo "🎉 ¡Configuración completada!"
echo ""
echo "Para ejecutar la aplicación:"
echo "  ng serve"
echo ""
echo "La aplicación estará disponible en: http://localhost:4200"
echo ""
echo "📚 Estructura del proyecto:"
echo "  - Materiales: http://localhost:4200/materiales"
echo "  - Construcciones: http://localhost:4200/construcciones"
echo "  - Tipo Construcciones: http://localhost:4200/tipo-construccion"
echo "  - Solicitudes: http://localhost:4200/solicitudes"
echo ""
echo "🔧 APIs esperadas (para desarrollo con backend):"
echo "  - http://localhost:8080/materiales"
echo "  - http://localhost:8080/construcciones"
echo "  - http://localhost:8080/tipo-construccion"
echo "  - http://localhost:8080/solicitudes"
echo ""
echo "💡 La aplicación incluye datos de ejemplo para desarrollo sin backend"