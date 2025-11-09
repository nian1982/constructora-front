# Gestión App - Sistema de Gestión de Construcción

Una aplicación Angular moderna para la gestión de materiales, construcciones, tipos de construcción y solicitudes.

## Características

- **Interfaz moderna y responsiva** con diseño minimalista
- **Barra lateral navegable** con 4 secciones principales
- **Tablas dinámicas** que se adaptan a diferentes tipos de datos
- **Navegación por routing** con Angular Router
- **Servicios HTTP** para comunicación con APIs REST
- **Datos de ejemplo** para desarrollo sin servidor
- **Diseño responsive** optimizado para móvil y escritorio

## Secciones

1. **Materiales** - Gestión de materiales de construcción
2. **Construcciones** - Control de proyectos de construcción
3. **Tipo Construcciones** - Catálogo de tipos de construcción
4. **Solicitudes** - Gestión de solicitudes de clientes

## Instalación

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn
- Angular CLI

### Pasos de instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Instalar Angular CLI globalmente (si no está instalado):**
   ```bash
   npm install -g @angular/cli
   ```

## Uso

### Desarrollo
```bash
ng serve
```
La aplicación estará disponible en `http://localhost:4200`

### Producción
```bash
ng build --prod
```

### Testing
```bash
ng test
```

## Configuración

### Variables de entorno
La aplicación usa las siguientes variables de entorno:

- `src/environments/environment.ts` - Configuración de desarrollo
- `src/environments/environment.prod.ts` - Configuración de producción

### APIs
La aplicación está configurada para usar las siguientes APIs:
- `http://localhost:8080/materiales`
- `http://localhost:8080/construcciones`
- `http://localhost:8080/tipo-construccion`
- `http://localhost:8080/solicitudes`

## Arquitectura

### Estructura del proyecto
```
src/
├── app/
│   ├── components/
│   │   ├── sidebar/
│   │   ├── table/
│   │   └── dashboard/
│   ├── services/
│   │   ├── materiales.service.ts
│   │   ├── construcciones.service.ts
│   │   ├── tipo-construccion.service.ts
│   │   └── solicitudes.service.ts
│   ├── app.component.*
│   └── app.module.ts
├── environments/
├── styles.scss
└── main.ts
```

### Componentes principales

- **AppComponent**: Componente raíz con layout principal
- **SidebarComponent**: Barra lateral de navegación
- **TableComponent**: Tabla genérica reutilizable
- **DashboardComponent**: Contenedor para las diferentes vistas

### Servicios

- **MaterialesService**: CRUD para materiales
- **ConstruccionesService**: CRUD para construcciones
- **TipoConstruccionService**: CRUD para tipos de construcción
- **SolicitudesService**: CRUD para solicitudes

## Características de diseño

- **Paleta de colores neutra** con azul profesional como acento
- **Tipografía Inter** para máxima legibilidad
- **Espaciado consistente** basado en sistema de 8px
- **Animaciones sutiles** para mejorar la UX
- **Estados de carga** y manejo de errores
- **Datos de ejemplo** para desarrollo sin backend

## Responsive

La aplicación está optimizada para:
- **Móvil** (< 768px): Menú hamburguesa, columnas adaptables
- **Tableta** (768px - 1024px): Sidebar colapsado
- **Escritorio** (> 1024px): Layout completo

## Próximos pasos

- Implementar formularios de creación/edición
- Añadir validaciones de datos
- Implementar paginación
- Añadir filtros y búsqueda
- Integrar con backend real
- Añadir tests unitarios y E2E