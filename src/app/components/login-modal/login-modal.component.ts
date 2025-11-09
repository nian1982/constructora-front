import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-modal',
  templateUrl: './login-modal.component.html',
  styleUrls: ['./login-modal.component.scss']
})
export class LoginModalComponent {
  @Output() loginSuccess = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  loginForm: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.error = '';

      const { username, password } = this.loginForm.value;

      this.authService.login(username, password).subscribe({
        next: (success) => {
          this.loading = false;
          if (success) {
            if (this.authService.isAdmin()) {
              this.loginSuccess.emit();
            } else {
              this.error = 'No tienes permisos de administrador para realizar esta acción.';
            }
          } else {
            this.error = 'Credenciales incorrectas. Por favor, verifica tu usuario y contraseña.';
          }
        },
        error: (err) => {
          this.loading = false;
          console.error('Error en login:', err);
          if (err.status === 401 || err.status === 403) {
            this.error = 'Credenciales incorrectas. Por favor, verifica tu usuario y contraseña.';
          } else {
            this.error = 'Error al conectar con el servidor. Por favor, intenta de nuevo.';
          }
        }
      });
    }
  }

  onClose() {
    this.close.emit();
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }
}

