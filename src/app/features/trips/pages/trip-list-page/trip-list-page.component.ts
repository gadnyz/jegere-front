import { CommonModule } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';

import { Trip } from '../../../../core/models/trip.model';
import { TripApiService } from '../../../../core/services/trip-api.service';
import { AppModalComponent } from '../../../../shared/components/app-modal/app-modal.component';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { DataTableAction, DataTableColumn } from '../../../../shared/theme/kashala-theme';
import { mockBuses, mockDrivers, mockTrips, siteOptions } from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-trip-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    DataTableComponent,
    AppModalComponent,
    LoadingSpinnerComponent,
    SubtopbarComponent
  ],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="route"
        eyebrow="Parametres"
        title="Trajets"
        description="Planification, affectation flotte et suivi du remplissage."
        [chips]="summaryChips()"
        [hasProjectedTools]="true"
        [hasProjectedActions]="true"
      >
        <div subtopbar-tools class="k-subtopbar-field w-full sm:w-auto lg:min-w-[240px]">
          <span class="material-symbols-outlined">search</span>
          <input [value]="search()" (input)="search.set(getInputValue($event))" placeholder="Route, bus ou chauffeur" />
        </div>

        <label subtopbar-tools class="k-subtopbar-field w-full sm:w-auto">
          <span class="material-symbols-outlined">schedule</span>
          <select [value]="statusFilter()" (change)="statusFilter.set(getStatusValue($event))">
            <option value="all">Tous les statuts</option>
            <option value="SCHEDULED">Planifies</option>
            <option value="IN_PROGRESS">En cours</option>
            <option value="COMPLETED">Termines</option>
            <option value="CANCELLED">Annules</option>
          </select>
        </label>

        <label subtopbar-tools class="k-subtopbar-field w-full sm:w-auto">
          <span class="material-symbols-outlined">directions_bus</span>
          <select [value]="busFilter()" (change)="busFilter.set(getBusValue($event))">
            <option value="all">Tous les bus</option>
            @for (bus of busOptions; track bus.id) {
              <option [value]="bus.id">{{ bus.plateNumber }}</option>
            }
          </select>
        </label>

        <a
          subtopbar-actions
          routerLink="/trips/new"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span class="material-symbols-outlined text-[18px]">add_road</span>
          Nouveau trajet
        </a>
      </app-subtopbar>

      <section class="k-card p-4 sm:p-5">
        @if (loading()) {
          <app-loading-spinner label="Chargement des trajets..." />
        } @else {
          <app-data-table [columns]="columns" [rows]="tableRows()" [actions]="actions" (actionSelected)="handleAction($event)" />
        }
      </section>

      <app-modal [open]="deleteCandidate() !== null" title="Supprimer ce trajet" (close)="deleteCandidate.set(null)">
        <div class="space-y-4">
          <p class="text-sm text-slate-600">
            Confirmer la suppression du trajet <span class="font-semibold text-slate-900">{{ deleteCandidateLabel() }}</span>.
          </p>
          <div class="flex justify-end gap-2">
            <button type="button" class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" (click)="deleteCandidate.set(null)">
              Annuler
            </button>
            <button type="button" class="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700" (click)="confirmDelete()">
              Supprimer
            </button>
          </div>
        </div>
      </app-modal>
    </section>
  `
})
export class TripListPageComponent {
  private readonly tripApi = inject(TripApiService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(true);
  readonly trips = signal<Trip[]>([]);
  readonly search = signal('');
  readonly statusFilter = signal<'all' | Trip['status']>('all');
  readonly busFilter = signal<string>('all');
  readonly deleteCandidate = signal<Trip | null>(null);

  readonly busOptions = mockBuses;
  readonly columns: DataTableColumn[] = [
    { key: 'route', label: 'Trajet' },
    { key: 'departure', label: 'Depart' },
    { key: 'arrival', label: 'Arrivee' },
    { key: 'bus', label: 'Bus', type: 'code' },
    { key: 'driver', label: 'Chauffeur' },
    { key: 'availableSeats', label: 'Places', type: 'code', align: 'right' },
    { key: 'status', label: 'Statut', type: 'badge' }
  ];
  readonly actions: DataTableAction[] = [
    { key: 'edit', label: 'Modifier', icon: 'edit' },
    { key: 'occupancy', label: 'Occupation', icon: 'event_seat' },
    { key: 'delete', label: 'Supprimer', icon: 'delete', tone: 'danger' }
  ];

  readonly filteredTrips = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.trips().filter((trip) => {
      const route = `${this.siteLabel(trip.departureSiteId)} -> ${this.siteLabel(trip.arrivalSiteId)}`.toLowerCase();
      const bus = this.busLabel(trip.busId).toLowerCase();
      const driver = this.driverLabel(trip.driverId).toLowerCase();
      const matchesTerm = !term || route.includes(term) || bus.includes(term) || driver.includes(term);
      const matchesStatus = this.statusFilter() === 'all' || trip.status === this.statusFilter();
      const matchesBus = this.busFilter() === 'all' || `${trip.busId}` === this.busFilter();
      return matchesTerm && matchesStatus && matchesBus;
    });
  });

  readonly tableRows = computed(() =>
    this.filteredTrips().map((trip) => ({
      rawId: `${trip.id}`,
      route: `${this.siteLabel(trip.departureSiteId)} -> ${this.siteLabel(trip.arrivalSiteId)}`,
      departure: this.formatDateTime(trip.departureTime),
      arrival: this.formatDateTime(trip.arrivalTime),
      bus: this.busLabel(trip.busId),
      driver: this.driverLabel(trip.driverId),
      availableSeats: `${trip.availableSeats}`,
      status: trip.status.toLowerCase()
    }))
  );

  readonly summaryChips = computed<SubtopbarChip[]>(() => {
    const trips = this.trips();
    const scheduled = trips.filter((trip) => trip.status === 'SCHEDULED').length;
    const inProgress = trips.filter((trip) => trip.status === 'IN_PROGRESS').length;
    const seats = trips.reduce((sum, trip) => sum + trip.availableSeats, 0);
    return [
      { icon: 'event_upcoming', label: `${scheduled} planifies`, tone: 'primary' },
      { icon: 'departure_board', label: `${inProgress} en cours`, tone: 'success' },
      { icon: 'event_seat', label: `${seats} places libres`, tone: 'warning' }
    ];
  });

  readonly deleteCandidateLabel = computed(() =>
    this.deleteCandidate()
      ? `${this.siteLabel(this.deleteCandidate()!.departureSiteId)} -> ${this.siteLabel(this.deleteCandidate()!.arrivalSiteId)}`
      : ''
  );

  constructor() {
    this.loadTrips();
  }

  handleAction(event: { action: string; row: Record<string, string> }): void {
    const tripId = Number(event.row['rawId']);
    const trip = this.trips().find((item) => item.id === tripId);

    if (!trip) {
      return;
    }

    if (event.action === 'edit') {
      void this.router.navigate(['/trips', tripId, 'edit']);
      return;
    }

    if (event.action === 'occupancy') {
      void this.router.navigate(['/trips', tripId, 'occupancy']);
      return;
    }

    this.deleteCandidate.set(trip);
  }

  confirmDelete(): void {
    const candidate = this.deleteCandidate();

    if (!candidate) {
      return;
    }

    this.tripApi
      .remove(candidate.id)
      .pipe(
        catchError(() => of({ success: true, message: 'fallback', data: undefined })),
        finalize(() => this.deleteCandidate.set(null)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.trips.update((items) => items.filter((trip) => trip.id !== candidate.id));
      });
  }

  getInputValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  getStatusValue(event: Event): 'all' | Trip['status'] {
    return (event.target as HTMLSelectElement).value as 'all' | Trip['status'];
  }

  getBusValue(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }

  siteLabel(siteId: number): string {
    return siteOptions.find((site) => site.id === siteId)?.label ?? `Site ${siteId}`;
  }

  busLabel(busId: number): string {
    return mockBuses.find((bus) => bus.id === busId)?.plateNumber ?? `BUS-${busId}`;
  }

  driverLabel(driverId: number): string {
    const driver = mockDrivers.find((item) => item.id === driverId);
    return driver ? `${driver.firstName} ${driver.lastName}` : `Driver ${driverId}`;
  }

  private formatDateTime(value: string): string {
    const date = new Date(value);
    return `${date.toLocaleDateString('fr-FR')} ${date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    })}`;
  }

  private loadTrips(): void {
    this.loading.set(true);

    this.tripApi
      .list()
      .pipe(
        catchError(() => of({ success: true, message: 'fallback', data: mockTrips })),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((response) => {
        this.trips.set(response.data);
      });
  }
}
