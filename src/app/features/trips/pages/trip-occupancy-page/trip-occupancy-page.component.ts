import { CommonModule } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';

import { TripApiService } from '../../../../core/services/trip-api.service';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { mockBuses, mockTrips, siteOptions } from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-trip-occupancy-page',
  standalone: true,
  imports: [CommonModule, RouterLink, LoadingSpinnerComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="event_seat"
        eyebrow="Parametres"
        title="Occupation trajet"
        description="Suivi du remplissage par depart."
        [chips]="summaryChips()"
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

      @if (loading()) {
        <section class="k-card p-4 sm:p-5">
          <app-loading-spinner label="Chargement de l'occupation..." />
        </section>
      } @else {
        <section class="k-card p-4 sm:p-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-semibold text-slate-950">{{ tripLabel() }}</h2>
              <p class="text-sm text-slate-500">{{ busLabel() }}</p>
            </div>
            <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-700">
              {{ occupiedSeats() }}/{{ totalSeats() }} places
            </span>
          </div>

          <div class="mt-6">
            <div class="mb-2 flex justify-between text-sm">
              <span class="text-slate-500">Occupation</span>
              <span class="font-semibold text-slate-900">{{ occupancyRate() }}%</span>
            </div>
            <div class="h-3 overflow-hidden rounded-full bg-slate-100">
              <div class="h-full rounded-full bg-blue-600" [style.width.%]="occupancyRate()"></div>
            </div>
          </div>
        </section>
      }
    </section>
  `
})
export class TripOccupancyPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tripApi = inject(TripApiService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(true);
  readonly tripId = Number(this.route.snapshot.paramMap.get('id') ?? 0);
  readonly occupiedSeats = signal(0);
  readonly availableSeats = signal(0);
  readonly trip = signal(mockTrips.find((item) => item.id === this.tripId) ?? mockTrips[0]);

  readonly totalSeats = computed(() => this.occupiedSeats() + this.availableSeats());
  readonly occupancyRate = computed(() =>
    this.totalSeats() > 0 ? Math.round((this.occupiedSeats() / this.totalSeats()) * 100) : 0
  );
  readonly summaryChips = computed<SubtopbarChip[]>(() => [
    { icon: 'chair', label: `${this.occupiedSeats()} occupees`, tone: 'primary' },
    { icon: 'event_available', label: `${this.availableSeats()} libres`, tone: 'success' },
    { icon: 'percent', label: `${this.occupancyRate()}% remplissage`, tone: 'warning' }
  ]);

  constructor() {
    this.loadOccupancy();
  }

  tripLabel(): string {
    const trip = this.trip();
    return `${this.siteLabel(trip.departureSiteId)} -> ${this.siteLabel(trip.arrivalSiteId)}`;
  }

  busLabel(): string {
    const bus = mockBuses.find((item) => item.id === this.trip().busId);
    return bus ? `${bus.plateNumber} • ${bus.model}` : `Bus ${this.trip().busId}`;
  }

  private siteLabel(siteId: number): string {
    return siteOptions.find((site) => site.id === siteId)?.label ?? `Site ${siteId}`;
  }

  private loadOccupancy(): void {
    this.loading.set(true);

    this.tripApi
      .occupancy(this.tripId)
      .pipe(
        catchError(() => {
          const bus = mockBuses.find((item) => item.id === this.trip().busId);
          const available = this.trip().availableSeats;
          const occupied = Math.max((bus?.capacity ?? available) - available, 0);
          return of({
            success: true,
            message: 'fallback',
            data: { occupiedSeats: occupied, availableSeats: available }
          });
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((response) => {
        this.occupiedSeats.set(response.data.occupiedSeats);
        this.availableSeats.set(response.data.availableSeats);
      });
  }
}
