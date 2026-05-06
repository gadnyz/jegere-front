import { CommonModule } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, finalize, of, startWith } from 'rxjs';

import { Trip } from '../../../../core/models/trip.model';
import { TripApiService } from '../../../../core/services/trip-api.service';
import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import {
  mockBuses,
  mockDrivers,
  mockTrips,
  siteOptions
} from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-trip-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AppButtonComponent, LoadingSpinnerComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="alt_route"
        eyebrow="Parametres"
        [title]="isEditMode ? 'Edition trajet' : 'Nouveau trajet'"
        [description]="isEditMode ? 'Modification de la planification terrain.' : 'Creation d une nouvelle programmation.'"
        [chips]="toolbarChips()"
        [hasProjectedActions]="true"
      >
        <a
          subtopbar-actions
          routerLink="/trips"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <span class="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour trajets
        </a>
      </app-subtopbar>

      <div class="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <section class="k-card p-4 sm:p-5">
          @if (loading()) {
            <app-loading-spinner label="Chargement du trajet..." />
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Site de depart</label>
                  <select class="k-select" formControlName="departureSiteId">
                    @for (site of sites; track site.id) {
                      <option [ngValue]="site.id">{{ site.label }}</option>
                    }
                  </select>
                </div>
                <div>
                  <label class="mb-2 block k-label">Site d'arrivee</label>
                  <select class="k-select" formControlName="arrivalSiteId">
                    @for (site of sites; track site.id) {
                      <option [ngValue]="site.id">{{ site.label }}</option>
                    }
                  </select>
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Bus</label>
                  <select class="k-select" formControlName="busId">
                    @for (bus of buses; track bus.id) {
                      <option [ngValue]="bus.id">{{ bus.plateNumber }} • {{ bus.model }}</option>
                    }
                  </select>
                </div>
                <div>
                  <label class="mb-2 block k-label">Chauffeur</label>
                  <select class="k-select" formControlName="driverId">
                    @for (driver of drivers; track driver.id) {
                      <option [ngValue]="driver.id">{{ driver.firstName }} {{ driver.lastName }}</option>
                    }
                  </select>
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Heure de depart</label>
                  <input type="datetime-local" class="k-input" formControlName="departureTime" />
                </div>
                <div>
                  <label class="mb-2 block k-label">Heure d'arrivee</label>
                  <input type="datetime-local" class="k-input" formControlName="arrivalTime" />
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label class="mb-2 block k-label">Places disponibles</label>
                  <input type="number" min="0" class="k-input" formControlName="availableSeats" />
                </div>
                <div>
                  <label class="mb-2 block k-label">Statut</label>
                  <select class="k-select" formControlName="status">
                    <option value="SCHEDULED">SCHEDULED</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>

              <div class="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">
                <a routerLink="/trips" class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Annuler
                </a>
                <app-button type="submit" [disabled]="form.invalid || submitting()">
                  {{ isEditMode ? 'Enregistrer' : 'Creer le trajet' }}
                </app-button>
              </div>
            </form>
          }
        </section>

        <aside class="space-y-4">
          <section class="k-card p-4 sm:p-5">
            <h2 class="text-lg font-semibold text-slate-950">Resume operationnel</h2>
            <div class="mt-4 space-y-4">
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Route</p>
                <p class="mt-2 text-sm font-semibold text-slate-900">{{ routePreview() }}</p>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Bus affecte</p>
                <p class="mt-2 text-sm font-semibold text-slate-900">{{ selectedBus()?.plateNumber ?? '-' }}</p>
                <p class="mt-1 text-xs text-slate-500">{{ selectedBus()?.model ?? 'Aucun bus selectionne' }}</p>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Capacite utile</p>
                <p class="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{{ selectedBus()?.capacity ?? 0 }} places</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </section>
  `
})
export class TripFormPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tripApi = inject(TripApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(false);
  readonly submitting = signal(false);
  readonly tripId = Number(this.route.snapshot.paramMap.get('id') ?? 0) || null;
  readonly isEditMode = this.tripId !== null;

  readonly sites = siteOptions;
  readonly buses = mockBuses;
  readonly drivers = mockDrivers;

  readonly form = this.formBuilder.nonNullable.group({
    departureSiteId: [siteOptions[0].id, [Validators.required]],
    arrivalSiteId: [siteOptions[1].id, [Validators.required]],
    busId: [mockBuses[0].id, [Validators.required]],
    driverId: [mockDrivers[0].id, [Validators.required]],
    departureTime: ['2026-05-06T08:30', [Validators.required]],
    arrivalTime: ['2026-05-06T11:30', [Validators.required]],
    availableSeats: [10, [Validators.required, Validators.min(0)]],
    status: ['SCHEDULED' as Trip['status'], [Validators.required]]
  });

  readonly formValue = toSignal(this.form.valueChanges.pipe(startWith(this.form.getRawValue())), {
    initialValue: this.form.getRawValue()
  });

  readonly selectedBus = computed(() =>
    this.buses.find((bus) => bus.id === Number(this.formValue().busId))
  );

  readonly routePreview = computed(() => {
    const value = this.formValue();
    return `${this.siteLabel(Number(value.departureSiteId))} -> ${this.siteLabel(Number(value.arrivalSiteId))}`;
  });

  readonly toolbarChips = computed<SubtopbarChip[]>(() => [
    { icon: 'swap_horiz', label: this.routePreview(), tone: 'primary' },
    { icon: 'directions_bus', label: this.selectedBus()?.plateNumber ?? 'Bus non defini', tone: 'success' }
  ]);

  constructor() {
    if (this.tripId !== null) {
      this.loadTrip(this.tripId);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue() as Omit<Trip, 'id'>;
    this.submitting.set(true);

    const request$ =
      this.tripId !== null
        ? this.tripApi.update(this.tripId, payload)
        : this.tripApi.create(payload);

    request$
      .pipe(
        catchError(() =>
          of({
            success: true,
            message: 'fallback',
            data: {
              id: this.tripId ?? Date.now(),
              ...payload
            } satisfies Trip
          })
        ),
        finalize(() => this.submitting.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        void this.router.navigate(['/trips']);
      });
  }

  siteLabel(siteId: number): string {
    return this.sites.find((site) => site.id === siteId)?.label ?? `Site ${siteId}`;
  }

  private loadTrip(tripId: number): void {
    this.loading.set(true);

    this.tripApi
      .getById(tripId)
      .pipe(
        catchError(() => {
          const trip = mockTrips.find((item) => item.id === tripId) ?? mockTrips[0];
          return of({ success: true, message: 'fallback', data: trip });
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((response) => {
        this.form.patchValue({
          departureSiteId: response.data.departureSiteId,
          arrivalSiteId: response.data.arrivalSiteId,
          busId: response.data.busId,
          driverId: response.data.driverId,
          departureTime: response.data.departureTime,
          arrivalTime: response.data.arrivalTime,
          availableSeats: response.data.availableSeats,
          status: response.data.status
        });
      });
  }
}
