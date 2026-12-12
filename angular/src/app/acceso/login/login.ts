import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '@abp/ng.core';
import { Router } from '@angular/router';
import { ToasterService } from '@abp/ng.theme.shared';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  ngOnInit(): void {
    if (this.authService.isAuthenticated) {
      this.router.navigate(['/home']);
    }
  }
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toaster = inject(ToasterService);

  form = this.formBuilder.group({
    username: ['', [Validators.required, Validators.maxLength(100)]],
    password: ['', [Validators.required]],
  })
  iniciarSesion(): void {
    if (this.form.invalid) {
      return;
    }
    this.authService.login({
      username: this.form.value.username!,
      password: this.form.value.password!,
    }).subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.toaster.error('Usuario o contraseña incorrectos');
      }
    });
  }
}
