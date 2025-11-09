import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SolicitudesService } from '../../services/solicitudes.service';
import { ConstruccionesService } from '../../services/construcciones.service';

@Component({
  selector: 'app-create-solicitud-modal',
  templateUrl: './create-solicitud-modal.component.html',
  styleUrls: ['./create-solicitud-modal.component.scss']
})
export class CreateSolicitudModalComponent implements OnInit {
  @Input() show = false;
  @Output() close = new EventEmitter<void>();
  @Output() created = new EventEmitter<void>();

  solicitudForm: FormGroup;
  loading = false;
  error = '';
  construcciones: any[] = [];

  constructor(
    private fb: FormBuilder,
    private solicitudesService: SolicitudesService,
    private construccionesService: ConstruccionesService
  ) {
    this.solicitudForm = this.fb.group({
      coordenadaX: ['', [Validators.required, Validators.pattern(/^-?\d+\.?\d*$/)]],
      coordenadaY: ['', [Validators.required, Validators.pattern(/^-?\d+\.?\d*$/)]],
      fechaSolicitud: ['', [Validators.required]],
      construccionId: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.loadConstrucciones();
  }

  loadConstrucciones() {
    this.construccionesService.getConstrucciones().subscribe({
      next: (data) => {
        this.construcciones = data;
      },
      error: () => {
        this.error = 'Error al cargar las construcciones disponibles.';
      }
    });
  }

  onSubmit() {
    if (this.solicitudForm.valid) {
      this.loading = true;
      this.error = '';

      const formValue = this.solicitudForm.value;
      const solicitudData = {
        coordenadaX: parseFloat(formValue.coordenadaX),
        coordenadaY: parseFloat(formValue.coordenadaY),
        fechaSolicitud: formValue.fechaSolicitud,
        construccion: {
          id: parseInt(formValue.construccionId)
        }
      };

      this.solicitudesService.createSolicitud(solicitudData as any).subscribe({
        next: () => {
          this.loading = false;
          this.created.emit();
          this.onClose();
        },
        error: (err) => {
          this.loading = false;
          this.error = err.error?.message || 'Error al crear la solicitud. Por favor, intenta de nuevo.';
        }
      });
    }
  }

  onClose() {
    this.solicitudForm.reset();
    this.error = '';
    this.close.emit();
  }

  get coordenadaX() {
    return this.solicitudForm.get('coordenadaX');
  }

  get coordenadaY() {
    return this.solicitudForm.get('coordenadaY');
  }

  get fechaSolicitud() {
    return this.solicitudForm.get('fechaSolicitud');
  }

  get construccionId() {
    return this.solicitudForm.get('construccionId');
  }
}

