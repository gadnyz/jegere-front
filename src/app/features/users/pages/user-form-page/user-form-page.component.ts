import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';

import { User } from '../../../../core/models/user.model';
import { UserApiService } from '../../../../core/services/user-api.service';
import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { mockUsers, userRoleOptions } from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-user-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AppButtonComponent, LoadingSpinnerComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="person_edit"
        eyebrow="Administration"
        [title]="isEditMode ? 'Edition utilisateur' : 'Nouvel utilisateur'"
        [description]="isEditMode ? 'Mise a jour du profil utilisateur.' : 'Creation d un compte operateur.'"
        [chips]="modeChips"
        [hasProjectedActions]="true"
      >
        <a
          subtopbar-actions
          routerLink="/users"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <span class="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour liste
        </a>
      </app-subtopbar>

      <div class="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <section class="k-card p-4 sm:p-5">
          @if (loading()) {
            <app-loading-spinner label="Chargement du profil..." />
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Prenom</label>
                  <input class="k-input" formControlName="firstName" />
                </div>
                <div>
                  <label class="mb-2 block k-label">Nom</label>
                  <input class="k-input" formControlName="lastName" />
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Adresse email</label>
                  <input class="k-input" formControlName="email" type="email" />
                </div>
                <div>
                  <label class="mb-2 block k-label">Telephone</label>
                  <input class="k-input" formControlName="phone" />
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Role</label>
                  <select class="k-select" formControlName="role">
                    @for (role of roles; track role) {
                      <option [value]="role">{{ role }}</option>
                    }
                  </select>
                </div>
                <div>
                  <label class="mb-2 block k-label">Statut</label>
                  <select class="k-select" formControlName="active">
                    <option [ngValue]="true">Actif</option>
                    <option [ngValue]="false">Inactif</option>
                  </select>
                </div>
              </div>

              <div class="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">
                <a routerLink="/users" class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Annuler
                </a>
                <app-button type="submit" [disabled]="form.invalid || submitting()">
                  {{ isEditMode ? 'Enregistrer les modifications' : 'Creer le compte' }}
                </app-button>
              </div>
            </form>
          }
        </section>

        <aside class="space-y-4">
          <section class="k-card p-4 sm:p-5">
            <h2 class="text-lg font-semibold text-slate-950">Profils utilisateurs</h2>
            <div class="mt-4 space-y-3">
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Admin</p>
                <p class="mt-2 text-sm text-slate-700">Pilotage global de la plateforme, des parametres et du suivi agence.</p>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Manager</p>
                <p class="mt-2 text-sm text-slate-700">Pilotage des operations, validation et supervision terrain.</p>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Agent / Driver</p>
                <p class="mt-2 text-sm text-slate-700">Execution quotidienne, suivi des trajets et traitement des reservations.</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </section>
  `
})
export class UserFormPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly userApi = inject(UserApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly roles = userRoleOptions;
  readonly loading = signal(false);
  readonly submitting = signal(false);
  readonly userId = Number(this.route.snapshot.paramMap.get('id') ?? 0) || null;
  readonly isEditMode = this.userId !== null;
  readonly modeChips: SubtopbarChip[] = this.isEditMode
    ? [
        { icon: 'edit_square', label: 'Mode edition', tone: 'primary' },
        { icon: 'badge', label: 'Profil defini', tone: 'success' }
      ]
    : [
        { icon: 'person_add', label: 'Mode creation', tone: 'primary' },
        { icon: 'badge', label: 'Profil defini', tone: 'success' }
      ];

  readonly form = this.formBuilder.nonNullable.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    role: ['AGENT' as User['role'], [Validators.required]],
    active: [true]
  });

  constructor() {
    if (this.userId !== null) {
      this.loadUser(this.userId);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();
    this.submitting.set(true);

    const request$ =
      this.userId !== null
        ? this.userApi.update(this.userId, payload)
        : this.userApi.create(payload);

    request$
      .pipe(
        catchError(() =>
          of({
            success: true,
            message: 'fallback',
            data: {
              id: this.userId ?? Date.now(),
              ...payload
            } as User
          })
        ),
        finalize(() => this.submitting.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        void this.router.navigate(['/users']);
      });
  }

  private loadUser(userId: number): void {
    this.loading.set(true);

    this.userApi
      .getById(userId)
      .pipe(
        catchError(() => {
          const user = mockUsers.find((item) => item.id === userId) ?? mockUsers[0];
          return of({ success: true, message: 'fallback', data: user });
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((response) => {
        this.form.patchValue({
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          email: response.data.email,
          phone: response.data.phone ?? '',
          role: response.data.role,
          active: response.data.active
        });
      });
  }
}
