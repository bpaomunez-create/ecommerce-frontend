import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../servicios/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  modo = signal<'login' | 'registro'>('login');

  // Login
  email = '';
  password = '';

  // Registro
  nombre = '';
  emailReg = '';
  passwordReg = '';

  error = signal('');

  cambiarModo(m: 'login' | 'registro') {
    this.error.set('');
    this.modo.set(m);
  }

  ingresar() {
    this.error.set('');
    this.auth.login(this.email.trim().toLowerCase(), this.password).subscribe({
      next: (res) => {
        this.auth.guardar(res);
        this.router.navigateByUrl('/catalogo');
      },
      error: (err) => {
        this.error.set(err?.error?.error || 'Email o clave incorrectos');
      },
    });
  }

  registrarse() {
    this.error.set('');

    if (!this.nombre.trim()) { this.error.set('Ingresá tu nombre'); return; }
    if (this.passwordReg.length < 8) { this.error.set('La contraseña debe tener al menos 8 caracteres'); return; }

    this.auth.registro(this.nombre.trim(), this.emailReg.trim().toLowerCase(), this.passwordReg).subscribe({
      next: () => {
        // Después de registrar, hacemos login automático
        this.auth.login(this.emailReg.trim().toLowerCase(), this.passwordReg).subscribe({
          next: (res) => {
            this.auth.guardar(res);
            this.router.navigateByUrl('/catalogo');
          },
          error: () => {
            this.error.set('Cuenta creada, pero falló el ingreso. Probá iniciar sesión.');
            this.modo.set('login');
          },
        });
      },
      error: (err) => {
        this.error.set(err?.error?.error || 'No se pudo registrar. Revisá los datos.');
      },
    });
  }
}
