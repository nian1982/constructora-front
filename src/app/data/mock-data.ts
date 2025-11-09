// Datos de ejemplo para desarrollo

export const mockData = {
  materiales: [
    {
      id: 1,
      nombre: 'Cemento Portland',
      descripcion: 'Cemento de alta calidad para construcción general',
      precio: 25.50,
      unidad: 'saco 25kg',
      stock: 150,
      categoria: 'Cemento',
      proveedor: 'Cementos del Norte',
      activo: true
    },
    {
      id: 2,
      nombre: 'Hierro de construcción',
      descripcion: 'Varilla de acero corrugado de 12mm x 12m',
      precio: 45.75,
      unidad: 'barra 12m',
      stock: 80,
      categoria: 'Acero',
      proveedor: 'Aceros del Sur',
      activo: true
    },
    {
      id: 3,
      nombre: 'Arena fina',
      descripcion: 'Arena lavada y cribada para mortero',
      precio: 18.30,
      unidad: 'm³',
      stock: 25,
      categoria: 'Áridos',
      proveedor: 'Canteras La Montaña',
      activo: true
    },
    {
      id: 4,
      nombre: 'Ladrillo hueco',
      descripcion: 'Ladrillo cerámico hueco para tabiquería',
      precio: 0.45,
      unidad: 'unidad',
      stock: 1200,
      categoria: 'Cerámica',
      proveedor: 'Fábrica Los Ladrillos',
      activo: true
    },
    {
      id: 5,
      nombre: 'Teja colonial',
      descripcion: 'Teja de barro cocido color colonial',
      precio: 1.25,
      unidad: 'unidad',
      stock: 800,
      categoria: 'Cerámica',
      proveedor: 'Tejas Artesanales',
      activo: false
    }
  ],

  construcciones: [
    {
      id: 1,
      nombre: 'Edificio Residencial Plaza Mayor',
      direccion: 'Calle Mayor 123, Centro',
      tipoConstruccion: 'Residencial',
      fechaInicio: '2024-01-15',
      fechaFinEstimada: '2024-12-15',
      presupuesto: 500000,
      costoActual: 350000,
      estado: 'en_progreso',
      arquitecto: 'Arq. María González',
      cliente: 'Inmobiliaria urbana S.L.',
      porcentajeCompletado: 70
    },
    {
      id: 2,
      nombre: 'Centro Comercial Los Rosales',
      direccion: 'Avenida de los Rosales 45',
      tipoConstruccion: 'Comercial',
      fechaInicio: '2023-09-01',
      fechaFinEstimada: '2024-03-01',
      fechaFinReal: '2024-02-15',
      presupuesto: 1200000,
      costoActual: 1180000,
      estado: 'completada',
      arquitecto: 'Arq. Carlos Mendoza',
      cliente: 'Desarrollos Comerciales S.A.',
      porcentajeCompletado: 100
    },
    {
      id: 3,
      nombre: 'Escuela Primaria San José',
      direccion: 'Calle Educación 78',
      tipoConstruccion: 'Educativo',
      fechaInicio: '2024-03-01',
      fechaFinEstimada: '2024-10-30',
      presupuesto: 750000,
      costoActual: 180000,
      estado: 'en_progreso',
      arquitecto: 'Arq. Ana Ruiz',
      cliente: 'Consejería de Educación',
      porcentajeCompletado: 25
    }
  ],

  'tipo-construccion': [
    {
      id: 1,
      nombre: 'Casa Unifamiliar',
      descripcion: 'Construcción de casa unifamiliar de 1-2 plantas con jardín',
      categoria: 'Residencial',
      complejidad: 'media',
      tiempoEstimado: 180,
      costoBase: 150000,
      materialesRequeridos: ['Cemento', 'Hierro', 'Ladrillo', 'Teja'],
      normativas: ['CTE', 'NBE'],
      activo: true
    },
    {
      id: 2,
      nombre: 'Edificio de Viviendas',
      descripcion: 'Edificio de hasta 4 plantas con múltiples viviendas',
      categoria: 'Residencial',
      complejidad: 'alta',
      tiempoEstimado: 365,
      costoBase: 850000,
      materialesRequeridos: ['Cemento', 'Hierro', 'Ladrillo', 'Aislamiento'],
      normativas: ['CTE', 'NBE', 'Seguridad contra incendios'],
      activo: true
    },
    {
      id: 3,
      nombre: 'Nave Industrial',
      descripcion: 'Construcción de nave para uso industrial o almacén',
      categoria: 'Industrial',
      complejidad: 'baja',
      tiempoEstimado: 90,
      costoBase: 120000,
      materialesRequeridos: ['Perfilería metálica', 'Chapa', 'Cemento'],
      normativas: ['CTE', 'Normativa industrial'],
      activo: true
    },
    {
      id: 4,
      nombre: 'Centro Comercial',
      descripcion: 'Complejo comercial de una o varias plantas',
      categoria: 'Comercial',
      complejidad: 'alta',
      tiempoEstimado: 540,
      costoBase: 1500000,
      materialesRequeridos: ['Hormigón', 'Acero', 'Vidrio', 'Aislamiento'],
      normativas: ['CTE', 'Seguridad', 'Accesibilidad'],
      activo: true
    }
  ],

  solicitudes: [
    {
      id: 1,
      cliente: 'Juan Pérez García',
      email: 'juan.perez@email.com',
      telefono: '+34 666 123 456',
      tipoSolicitud: 'Consulta presupuesto',
      descripcion: 'Necesito presupuesto para construcción de casa unifamiliar de 150m² en parcela de 500m²',
      fechaSolicitud: '2024-11-01',
      fechaEstimadaRespuesta: '2024-11-08',
      estado: 'pendiente',
      prioridad: 'media'
    },
    {
      id: 2,
      cliente: 'María Fernández López',
      email: 'maria.fernandez@empresa.com',
      telefono: '+34 666 789 012',
      tipoSolicitud: 'Licitación pública',
      descripcion: 'Construcción de centro escolar para 300 alumnos en municipio de 15.000 habitantes',
      fechaSolicitud: '2024-10-28',
      fechaEstimadaRespuesta: '2024-11-15',
      estado: 'en_revision',
      prioridad: 'alta',
      asignadoA: 'Arq. Carlos Mendoza'
    },
    {
      id: 3,
      cliente: 'Inmobiliaria Costa Azul S.L.',
      email: 'proyectos@costazul.com',
      telefono: '+34 666 345 678',
      tipoSolicitud: 'Proyecto complejo',
      descripcion: 'Desarrollo de complejo residencial de 50 viviendas con zonas comunes',
      fechaSolicitud: '2024-10-25',
      fechaEstimadaRespuesta: '2024-11-20',
      estado: 'pendiente',
      prioridad: 'urgente',
      notas: 'Cliente estratégico, requiere respuesta rápida y detallada'
    },
    {
      id: 4,
      cliente: 'Roberto Silva Martín',
      email: 'roberto.silva@gmail.com',
      telefono: '+34 666 901 234',
      tipoSolicitud: 'Reforma',
      descripcion: 'Reforma integral de vivienda existente: cocina, baños y salón',
      fechaSolicitud: '2024-10-20',
      fechaEstimadaRespuesta: '2024-10-27',
      estado: 'aprobada',
      prioridad: 'baja',
      asignadoA: 'Arq. Ana Ruiz',
      notas: 'Trabajo de pequeña envergadura, delegated'
    }
  ]
};