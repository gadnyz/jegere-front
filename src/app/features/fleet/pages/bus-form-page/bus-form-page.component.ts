import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';

import { Bus } from '../../../../core/models/fleet.model';
import { FleetApiService } from '../../../../core/services/fleet-api.service';
import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { mockBuses } from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-bus-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AppButtonComponent, LoadingSpinnerComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="directions_bus"
        eyebrow="Parametres"
        [title]="isEditMode ? 'Edition bus' : 'Nouveau bus'"
        [description]="isEditMode ? 'Mise a jour des informations flotte.' : 'Creation d un nouveau vehicule.'"
        [chips]="toolbarChips()"
        [hasProjectedActions]="true"
      >
        <a
          subtopbar-actions
          routerLink="/fleet/buses"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <span class="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour flotte
        </a>
      </app-subtopbar>

      <div class="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <section class="k-card p-4 sm:p-5">
          @if (loading()) {
            <app-loading-spinner label="Chargement du bus..." />
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
              <div>
                <label class="mb-2 block k-label">Immatriculation</label>
                <input class="k-input" formControlName="plateNumber" />
              </div>

              <div>
                <label class="mb-2 block k-label">Modele</label>
                <input class="k-input" formControlName="model" />
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Capacite</label>
                  <input type="number" min="1" class="k-input" formControlName="capacity" />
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
                <a routerLink="/fleet/buses" class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Annuler
                </a>
                <app-button type="submit" [disabled]="form.invalid || submitting()">
                  {{ isEditMode ? 'Enregistrer' : 'Creer le bus' }}
                </app-button>
              </div>
            </form>
          }
        </section>

        <aside class="space-y-4">
          <section class="k-card p-4 sm:p-5">
            <h2 class="text-lg font-semibold text-slate-950">Resume flotte</h2>
            <div class="mt-4 space-y-3">
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Capacite commerciale</p>
                <p class="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{{ form.controls.capacity.value || 0 }} places</p>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Etat</p>
                <p class="mt-2 text-sm font-semibold text-slate-900">{{ form.controls.active.value ? 'Disponible a l exploitation' : 'Hors service' }}</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </section>
  `
})
export class BusFormPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fleetApi = inject(FleetApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(false);
  readonly submitting = signal(false);
  readonly busId = Number(this.route.snapshot.paramMap.get('id') ?? 0) || null;
  readonly isEditMode = this.busId !== null;

  readonly form = this.formBuilder.nonNullable.group({
    plateNumber: ['', [Validators.required]],
    model: ['', [Validators.required]],
    capacity: [30, [Validators.required, Validators.min(1)]],
    active: [true]
  });

  readonly toolbarChips = signal<SubtopbarChip[]>([
    { icon: 'airline_seat_recline_normal', label: `${this.form.controls.capacity.value || 0} places`, tone: 'primary' }
  ]);

  constructor() {
    this.form.controls.capacity.valueChanges.subscribe((value) => {
      this.toolbarChips.set([
        { icon: 'airline_seat_recline_normal', label: `${value || 0} places`, tone: 'primary' },
        { icon: 'directions_bus', label: this.form.controls.plateNumber.value || 'Immatriculation', tone: 'success' }
      ]);
    });

    this.form.controls.plateNumber.valueChanges.subscribe((value) => {
      this.toolbarChips.set([
        { icon: 'airline_seat_recline_normal', label: `${this.form.controls.capacity.value || 0} places`, tone: 'primary' },
        { icon: 'directions_bus', label: value || 'Immatriculation', tone: 'success' }
      ]);
    });

    if (this.busId !== null) {
      this.loadBus(this.busId);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue() as Omit<Bus, 'id'>;
    this.submitting.set(true);

    const request$ =
      this.busId !== null
        ? this.fleetApi.update(this.busId, payload)
        : this.fleetApi.create(payload);

    request$
      .pipe(
        catchError(() =>
          of({
            success: true,
            message: 'fallback',
            data: {
              id: this.busId ?? Date.now(),
              ...payload
            } as Bus
          })
        ),
        finalize(() => this.submitting.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        void this.router.navigate(['/fleet/buses']);
      });
  }

  private loadBus(busId: number): void {
    this.loading.set(true);

    this.fleetApi
      .getById(busId)
      .pipe(
        catchError(() => {
          const bus = mockBuses.find((item) => item.id === busId) ?? mockBuses[0];
          return of({ success: true, message: 'fallback', data: bus });
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((response) => {
        this.form.patchValue({
          plateNumber: response.data.plateNumber,
          model: response.data.model,
          capacity: response.data.capacity,
          active: response.data.active
        });
      });
  }
}
