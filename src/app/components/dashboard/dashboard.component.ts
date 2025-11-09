import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { MaterialesService } from '../../services/materiales.service';
import { ConstruccionesService } from '../../services/construcciones.service';
import { TipoConstruccionService } from '../../services/tipo-construccion.service';
import { SolicitudesService } from '../../services/solicitudes.service';
import { AuthService } from '../../services/auth.service';
import { TableColumn } from '../table/table.component';
import { mockData } from '../../data/mock-data';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  currentType = '';
  data: any[] = [];
  columns: TableColumn[] = [];
  loading = false;
  error = '';

  // Modales
  showLoginModal = false;
  showCreateModal = false;

  // Configuraciones de tabla para cada tipo
  tableConfigs = {
    materiales: {
      title: 'Gestión de Materiales',
      columns: [
        { key: 'id', label: 'ID', type: 'number', sortable: true },
        { key: 'nombre', label: 'Nombre', type: 'text', sortable: true },
        { key: 'cantidad', label: 'Cantidad', type: 'number', sortable: true }
      ]
    },
    construcciones: {
      title: 'Gestión de Construcciones',
      columns: [
        { key: 'id', label: 'ID', type: 'number', sortable: true },
        { key: 'tipo', label: 'Tipo', type: 'text', sortable: true },
        { key: 'tiempo', label: 'Tiempo', type: 'number', sortable: true }
      ]
    },
    'tipo-construccion': {
      title: 'Gestión de Tipos de Construcción',
      columns: [
        { key: 'id', label: 'ID', type: 'number', sortable: true, width: '80px' },
        { key: 'nombre', label: 'Nombre', type: 'text', sortable: true },
        { key: 'descripcion', label: 'Descripción', type: 'text', sortable: false },
        { key: 'categoria', label: 'Categoría', type: 'text', sortable: true },
        { key: 'complejidad', label: 'Complejidad', type: 'text', sortable: true },
        { key: 'tiempoEstimado', label: 'Tiempo (días)', type: 'number', sortable: true },
        { key: 'costoBase', label: 'Costo Base', type: 'currency', sortable: true },
        { key: 'activo', label: 'Activo', type: 'boolean', sortable: true }
      ]
    },
    solicitudes: {
      title: 'Gestión de Solicitudes',
      columns: [
        { key: 'id', label: 'ID', type: 'number', sortable: true, width: '80px' },
        { key: 'tipoConstruccion', label: 'Tipo de Construcción', type: 'text', sortable: true },
        { key: 'fechaSolicitud', label: 'Fecha Solicitud', type: 'date', sortable: true },
        { key: 'fechaInicio', label: 'Fecha Inicio', type: 'date', sortable: true },
        { key: 'fechaFinalizacion', label: 'Fecha Finalización', type: 'date', sortable: true },
        { key: 'estado', label: 'Estado', type: 'status', sortable: true }
      ]
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private materialesService: MaterialesService,
    private construccionesService: ConstruccionesService,
    private tipoConstruccionService: TipoConstruccionService,
    private solicitudesService: SolicitudesService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.data.pipe(takeUntil(this.destroy$)).subscribe((data: any) => {
      this.currentType = data.type;
      this.loadData();
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadData() {
    this.loading = true;
    this.error = '';

    try {
      // Intentar cargar desde el servicio
      this.loadFromService();
    } catch (error) {
      console.error('Error loading data:', error);
      this.error = 'Error al cargar los datos. Verifique que el servidor esté funcionando.';
      this.loadMockData();
    }
  }

  private loadFromService() {
    // Resetear columnas dinámicas al cambiar de tipo
    if (this.currentType !== 'tipo-construccion') {
      this.columns = [];
    }

    switch (this.currentType) {
      case 'materiales':
        this.materialesService.getMateriales().subscribe({
          next: (data) => {
            this.data = data;
            this.loading = false;
          },
          error: () => {
            this.loadMockData();
          }
        });
        break;
      case 'construcciones':
        this.construccionesService.getConstrucciones().subscribe({
          next: (data) => {
            this.data = data;
            this.loading = false;
          },
          error: () => {
            this.loadMockData();
          }
        });
        break;
      case 'tipo-construccion':
        this.tipoConstruccionService.getTiposConstruccion().subscribe({
          next: (data) => {
            this.data = this.transformTipoConstruccionData(data);
            this.columns = this.generateTipoConstruccionColumns(data);
            this.loading = false;
          },
          error: () => {
            this.loadMockData();
          }
        });
        break;
      case 'solicitudes':
        this.solicitudesService.getSolicitudes().subscribe({
          next: (data) => {
            this.data = this.transformSolicitudesData(data);
            this.loading = false;
          },
          error: () => {
            this.loadMockData();
          }
        });
        break;
      default:
        this.router.navigate(['/materiales']);
        break;
    }
  }

  private loadMockData() {
    // Datos de ejemplo para desarrollo sin servidor
    switch (this.currentType) {
      case 'materiales':
        this.data = mockData.materiales;
        break;
      case 'construcciones':
        this.data = mockData.construcciones;
        break;
      case 'tipo-construccion':
        this.data = mockData['tipo-construccion'];
        break;
      case 'solicitudes':
        this.data = mockData.solicitudes;
        break;
    }
    
    this.loading = false;
  }

  onActionClick(event: { action: string, item: any }) {
    console.log('Action clicked:', event.action, event.item);
    // Aquí implementar la lógica para editar, eliminar, etc.
  }

  onAddNew() {
    // Solo permitir crear si es administrador
    if (this.authService.isAdmin()) {
      // Si solo es para solicitudes, mostrar modal de creación
      if (this.currentType === 'solicitudes') {
        this.showCreateModal = true;
      } else {
        console.log('Add new item - Modal de creación pendiente para:', this.currentType);
      }
    } else {
      // Si no está autenticado o no es admin, mostrar modal de login
      this.showLoginModal = true;
    }
  }

  onLoginSuccess() {
    this.showLoginModal = false;
    // Después del login exitoso, mostrar el modal de creación si es admin
    if (this.authService.isAdmin() && this.currentType === 'solicitudes') {
      this.showCreateModal = true;
    }
  }

  onLoginClose() {
    this.showLoginModal = false;
  }

  onCreateClose() {
    this.showCreateModal = false;
  }

  onSolicitudCreated() {
    // Recargar los datos después de crear una solicitud
    this.loadData();
  }

  get currentConfig() {
    return this.tableConfigs[this.currentType as keyof typeof this.tableConfigs];
  }

  /**
   * Devuelve las columnas a usar: dinámicas para tipo-construccion, estáticas para el resto
   */
  getColumns(): TableColumn[] {
    if (this.currentType === 'tipo-construccion' && this.columns.length > 0) {
      return this.columns;
    }
    return (this.currentConfig?.columns as TableColumn[]) || [];
  }

  /**
   * Transforma los datos de tipo-construccion de formato largo a formato ancho
   * Agrupa por tipo de construcción y crea columnas dinámicas por material
   */
  private transformTipoConstruccionData(data: any[]): any[] {
    // Obtener todos los materiales únicos
    const materialesUnicos = new Set<string>();
    data.forEach(item => {
      if (item.materialResponse?.nombre) {
        materialesUnicos.add(item.materialResponse.nombre);
      }
    });

    // Agrupar por tipo de construcción
    const agrupadoPorConstruccion = new Map<string, any>();

    data.forEach(item => {
      const tipoConstruccion = item.construccionResponse?.tipo || 'Sin tipo';
      const materialNombre = item.materialResponse?.nombre || '';
      const cantidad = item.cantidadMaterial || 0;

      if (!agrupadoPorConstruccion.has(tipoConstruccion)) {
        // Crear objeto base para esta construcción
        const construccionData: any = {
          tipoConstruccion: tipoConstruccion,
          id: item.construccionResponse?.id || 0
        };
        
        // Inicializar todas las columnas de materiales en 0
        materialesUnicos.forEach(material => {
          construccionData[material] = 0;
        });

        agrupadoPorConstruccion.set(tipoConstruccion, construccionData);
      }

      // Asignar la cantidad al material correspondiente
      const construccionData = agrupadoPorConstruccion.get(tipoConstruccion);
      if (materialNombre) {
        construccionData[materialNombre] = cantidad;
      }
    });

    return Array.from(agrupadoPorConstruccion.values());
  }

  /**
   * Genera columnas dinámicas para tipo-construccion basadas en los materiales únicos
   */
  private generateTipoConstruccionColumns(data: any[]): TableColumn[] {
    const columnas: TableColumn[] = [
      { key: 'tipoConstruccion', label: 'Tipo de Construcción', type: 'text', sortable: true }
    ];

    // Obtener materiales únicos y ordenarlos
    const materialesUnicos = new Set<string>();
    data.forEach(item => {
      if (item.materialResponse?.nombre) {
        materialesUnicos.add(item.materialResponse.nombre);
      }
    });

    // Agregar una columna por cada material
    Array.from(materialesUnicos).sort().forEach(material => {
      columnas.push({
        key: material,
        label: material,
        type: 'number' as const,
        sortable: true
      });
    });

    return columnas;
  }

  /**
   * Transforma los datos de solicitudes para aplanar el objeto construccion
   * y extraer el tipo de construcción como campo directo
   */
  private transformSolicitudesData(data: any[]): any[] {
    return data.map(item => ({
      ...item,
      tipoConstruccion: item.construccion?.tipo || 'Sin tipo'
    }));
  }
}