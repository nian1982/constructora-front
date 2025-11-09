# 🚀 Gestión App - Sistema de Gestión de Construcción

Una aplicación Angular moderna y profesional para la gestión de materiales, construcciones, tipos de construcción y solicitudes.

## ✨ Características Principales

- **Interfaz moderna y responsiva** con diseño minimalista profesional
- **Barra lateral navegable** con 4 secciones principales
- **Tablas dinámicas** que se adaptan a diferentes tipos de datos
- **Navegación por routing** con Angular Router
- **Servicios HTTP** para comunicación con APIs REST
- **Datos de ejemplo** realistas para desarrollo sin servidor
- **Diseño responsive** optimizado para móvil y escritorio
- **Sistema de tipos TypeScript** con tipado estricto

## 🏃‍♂️ Inicio Rápido

### Instalación Simple
```bash
# Opción 1: Script automático
chmod +x install-local.sh && ./install-local.sh

# Opción 2: Manual
npm install --no-save --legacy-peer-deps
npm run start

# Opción 3: Con npx (sin instalación global)
npm install
npx ng serve
```

### URLs de la Aplicación
- **Principal**: http://localhost:4200
- **Materiales**: http://localhost:4200/materiales
- **Construcciones**: http://localhost:4200/construcciones
- **Tipos de Construcción**: http://localhost:4200/tipo-construccion
- **Solicitudes**: http://localhost:4200/solicitudes

## 📋 Secciones

1. **Materiales** - Gestión completa de materiales de construcción
2. **Construcciones** - Control de proyectos de construcción
3. **Tipo Construcciones** - Catálogo de tipos de construcción
4. **Solicitudes** - Gestión de solicitudes de clientes

## 🔧 Requisitos

- **Node.js** (versión 18 o superior)
- **npm** (incluido con Node.js)
- **Angular CLI** (opcional, se puede usar npx)

## 🎨 Sistema de Diseño

### Colores
- **Primario**: Azul profesional (#007AFF)
- **Fondo**: Gris claro (#F8F9FA)
- **Superficies**: Blanco (#FFFFFF)
- **Éxito**: Verde (#28A745)
- **Advertencia**: Amarillo (#FFC107)
- **Error**: Rojo (#DC3545)

### Tipografía
- **Fuente**: Inter (Google Fonts)
- **Jerarquía**: H1 (32px), H2 (24px), Body (15px), Small (13px)
- **Pesos**: 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)

## 🏗️ Arquitectura

### Componentes Principales
- **AppComponent**: Layout principal con header y navegación
- **SidebarComponent**: Barra lateral responsiva
- **TableComponent**: Tabla genérica reutilizable con ordenamiento
- **DashboardComponent**: Contenedor para las vistas de datos

### Servicios
- **MaterialesService**: CRUD para materiales
- **ConstruccionesService**: CRUD para construcciones
- **TipoConstruccionService**: CRUD para tipos de construcción
- **SolicitudesService**: CRUD para solicitudes

### Estructura
```
src/app/
├── components/
│   ├── sidebar/         # Navegación lateral
│   ├── table/           # Tabla genérica
│   └── dashboard/       # Vistas de datos
├── services/            # Servicios HTTP
├── types/              # Tipos TypeScript
├── data/               # Datos de ejemplo
└── environments/       # Configuraciones
```

## 🔌 APIs y Configuración

### APIs Esperadas
- `http://localhost:8080/materiales`
- `http://localhost:8080/construcciones`
- `http://localhost:8080/tipo-construccion`
- `http://localhost:8080/solicitudes`

### Variables de Entorno
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080'
};
```

## 📱 Diseño Responsive

- **Móvil** (< 768px): Menú hamburguesa, tabla adaptativa
- **Tableta** (768px-1024px): Sidebar colapsado
- **Escritorio** (> 1024px): Layout completo

## ✅ Funcionalidades

- ✅ Navegación lateral con estados activos
- ✅ Tablas dinámicas con ordenamiento
- ✅ Formato automático (fechas, monedas, porcentajes)
- ✅ Estados de carga y manejo de errores
- ✅ Datos de ejemplo realistas
- ✅ Diseño responsivo completo
- ✅ Acciones por fila (editar, eliminar)
- ✅ Tipado TypeScript estricto
- ✅ Servicios HTTP con RxJS

## 🔄 Funcionalidad de Datos

La aplicación incluye dos modos de operación:

1. **Modo API**: Conecta a las APIs especificadas
2. **Modo Demo**: Carga datos de ejemplo automáticamente

El cambio es automático - si las APIs no responden, se cargan los datos de ejemplo.

## 🛠️ Comandos de Desarrollo

```bash
# Servidor de desarrollo
npm run start
ng serve

# Build para producción
ng build

# Testing
ng test

# Linting
ng lint
```

## 🐛 Solución de Problemas

### Error de permisos
```bash
npm install --no-save --legacy-peer-deps
```

### Error de tipos TypeScript
Verifica que Node.js sea versión 18+ y Angular CLI esté actualizado.

### Puerto en uso
```bash
ng serve --port 4201
```

## 🔮 Próximas Mejoras

- [ ] Formularios de creación/edición
- [ ] Validaciones de datos
- [ ] Paginación y filtros
- [ ] Búsqueda avanzada
- [ ] Notificaciones toast
- [ ] Autenticación
- [ ] Tests unitarios y E2E
- [ ] Internacionalización

## 📄 Licencia

Proyecto de ejemplo para demostración de desarrollo Angular.

---

**¡La aplicación está lista para usar y puede servir como base para un sistema completo de gestión de construcción!**