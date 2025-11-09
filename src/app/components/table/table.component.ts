import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

export interface TableColumn {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'currency' | 'percentage' | 'status';
  sortable?: boolean;
  width?: string;
}

export interface TableAction {
  label: string;
  icon: string;
  action: 'edit' | 'delete' | 'view';
  color?: 'primary' | 'secondary' | 'danger';
}

export interface TableData {
  [key: string]: any;
}

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {
  @Input() data: TableData[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() title = '';
  @Input() actions: TableAction[] = [
    { label: 'Editar', icon: 'edit', action: 'edit', color: 'primary' },
    { label: 'Eliminar', icon: 'delete', action: 'delete', color: 'danger' }
  ];
  @Input() loading = false;
  @Input() emptyMessage = 'No hay datos disponibles';

  @Output() actionClick = new EventEmitter<{ action: string, item: any }>();
  @Output() sort = new EventEmitter<{ column: string, direction: 'asc' | 'desc' }>();
  @Output() addNew = new EventEmitter<void>();

  sortedData: TableData[] = [];
  sortColumn = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  // Paginación
  currentPage = 1;
  pageSize = 10;
  pageSizeOptions = [5, 8, 10, 15, 20, 25, 50];
  paginatedData: TableData[] = [];
  totalPages = 1;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.sortedData = [...this.data];
    this.updatePagination();
  }

  ngOnChanges() {
    this.sortedData = [...this.data];
    this.currentPage = 1; // Reset a la primera página cuando cambian los datos
    this.updatePagination();
  }

  onActionClick(action: string, item: any) {
    this.actionClick.emit({ action, item });
  }

  onSort(column: TableColumn) {
    if (!column.sortable) return;

    if (this.sortColumn === column.key) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column.key;
      this.sortDirection = 'asc';
    }

    this.sortedData.sort((a, b) => {
      const aVal = a[column.key];
      const bVal = b[column.key];

      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;

      let comparison = 0;
      switch (column.type) {
        case 'number':
        case 'currency':
        case 'percentage':
          comparison = Number(aVal) - Number(bVal);
          break;
        case 'date':
          comparison = new Date(aVal).getTime() - new Date(bVal).getTime();
          break;
        case 'boolean':
          comparison = String(aVal).localeCompare(String(bVal));
          break;
        default:
          comparison = String(aVal).localeCompare(String(bVal));
      }

      return this.sortDirection === 'asc' ? comparison : -comparison;
    });

    this.currentPage = 1; // Reset a la primera página al ordenar
    this.updatePagination();
    this.sort.emit({ column: column.key, direction: this.sortDirection });
  }

  formatValue(value: any, type: string): string {
    if (value === null || value === undefined) return '-';

    switch (type) {
      case 'currency':
        return new Intl.NumberFormat('es-ES', {
          style: 'currency',
          currency: 'EUR'
        }).format(Number(value));
      
      case 'percentage':
        return `${Number(value).toFixed(1)}%`;
      
      case 'date':
        return new Date(value).toLocaleDateString('es-ES');
      
      case 'boolean':
        return value ? 'Sí' : 'No';
      
      default:
        return String(value);
    }
  }

  getStatusClass(value: any, type: string): string {
    if (type !== 'status') return '';

    const statusValue = String(value).toLowerCase();
    
    if (statusValue.includes('activo') || statusValue.includes('completada') || 
        statusValue.includes('aprobada') || statusValue.includes('aprobado')) {
      return 'status-success';
    }
    
    if (statusValue.includes('pendiente') || statusValue.includes('revision') || 
        statusValue.includes('planificada') || statusValue.includes('en progreso')) {
      return 'status-warning';
    }
    
    if (statusValue.includes('cancelada') || statusValue.includes('rechazada') || 
        statusValue.includes('inactivo')) {
      return 'status-error';
    }

    return 'status-default';
  }

  getActionIcon(iconName: string): SafeHtml {
    const icons: { [key: string]: string } = {
      'edit': '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',
      'delete': '<path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>'
    };
    return this.sanitizer.bypassSecurityTrustHtml(icons[iconName] || icons['edit']);
  }

  trackByFn(index: number, item: any): any {
    return item.id || index;
  }

  // Métodos de paginación
  updatePagination() {
    this.totalPages = Math.ceil(this.sortedData.length / this.pageSize);
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedData = this.sortedData.slice(startIndex, endIndex);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  get shouldShowPagination(): boolean {
    return this.sortedData.length > this.pageSize;
  }

  onPageSizeChange(newSize: number) {
    this.pageSize = newSize;
    this.currentPage = 1; // Reset a la primera página al cambiar el tamaño
    this.updatePagination();
  }

  get startIndex(): number {
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get endIndex(): number {
    return Math.min(this.currentPage * this.pageSize, this.sortedData.length);
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5; // Máximo de números de página visibles
    
    if (this.totalPages <= maxVisible) {
      // Si hay pocas páginas, mostrar todas
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Si hay muchas páginas, mostrar páginas alrededor de la actual
      let start = Math.max(1, this.currentPage - 2);
      let end = Math.min(this.totalPages, start + maxVisible - 1);
      
      // Ajustar el inicio si estamos cerca del final
      if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1);
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  }
}