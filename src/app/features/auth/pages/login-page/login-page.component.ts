import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthStateService } from '../../../../core/services/auth-state.service';
import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AppButtonComponent],
  template: `
    <div class="flex flex-col items-center">
      <div class="mb-8 text-center">
        <div class="mb-3 flex items-center justify-center">
          <span class="material-symbols-outlined text-[40px] text-blue-600" style="font-variation-settings: 'FILL' 1">local_shipping</span>
        </div>
        <h1 class="text-3xl font-semibold tracking-tight text-slate-950">KASHALA Trans</h1>
        <p class="mt-2 text-sm text-slate-500">Portail de gestion logistique</p>
      </div>

      <div class="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-panel sm:p-8">
        <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
          <div>
            <label class="mb-2 block text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">Adresse email</label>
            <input type="email" formControlName="email" class="k-input" placeholder="nom@kashalatrans.com" />
          </div>

          <div>
            <div class="mb-2 flex items-center justify-between">
              <label class="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">Mot de passe</label>
              <a class="text-xs font-medium text-blue-600 hover:underline" href="#">Mot de passe oublie ?</a>
            </div>
            <input type="password" formControlName="password" class="k-input" placeholder="••••••••" />
          </div>

          <app-button type="submit" [disabled]="form.invalid" [fullWidth]="true">
            Se connecter
          </app-button>
        </form>
      </div>

      <div class="mt-8 flex flex-col items-center gap-4">
        <div class="grid grid-cols-2 gap-4 opacity-20">
          <div class="h-20 w-32 rounded-lg border border-slate-300 bg-slate-200"></div>
          <div class="h-20 w-32 rounded-lg border border-slate-300 bg-slate-200"></div>
        </div>
        <p class="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">System v1.4.0 • secured access</p>
      </div>
    </div>
  `
})
export class LoginPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);

  readonly form = this.formBuilder.nonNullable.group({
    email: ['admin@kashala.test', [Validators.required, Validators.email]],
    password: ['password', [Validators.required, Validators.minLength(6)]]
  });

  submit(): void {
    this.authState.signIn('demo-jwt-token', {
      id: 1,
      firstName: 'Admin',
      lastName: 'Kashala',
      email: this.form.getRawValue().email,
      role: 'ADMIN',
      active: true
    });

    void this.router.navigate(['/dashboard/admin']);
  }
}
