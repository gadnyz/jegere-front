import { CommonModule } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';

import { Bus } from '../../../../core/models/fleet.model';
import { FleetApiService } from '../../../../core/services/fleet-api.service';
import { AppModalComponent } from '../../../../shared/components/app-modal/app-modal.component';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { DataTableAction, DataTableColumn } from '../../../../shared/theme/kashala-theme';
import { mockBuses } from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-bus-list-page',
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
        icon="directions_bus"
        eyebrow="Parametres"
        title="Bus"
        description="Inventaire roulant, capacite commerciale et disponibilite de la flotte."
        [chips]="summaryChips()"
        [hasProjectedTools]="true"
        [hasProjectedActions]="true"
      >
        <div subtopbar-tools class="k-subtopbar-field w-full sm:w-auto lg:min-w-[220px]">
          <span class="material-symbols-outlined">search</span>
          <input [value]="search()" (input)="search.set(getInputValue($event))" placeholder="Immatriculation ou modele" />
        </div>

        <label subtopbar-tools class="k-subtopbar-field w-full sm:w-auto">
          <span class="material-symbols-outlined">toggle_on</span>
          <select [value]="statusFilter()" (change)="statusFilter.set(getSelectValue($event))">
            <option value="all">Tous</option>
            <option value="active">Actifs</option>
            <option value="inactive">Inactifs</option>
          </select>
        </label>

        <a
          subtopbar-actions
          routerLink="/fleet/buses/new"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span class="material-symbols-outlined text-[18px]">add_circle</span>
          Nouveau bus
        </a>
      </app-subtopbar>

      <section class="k-card p-4 sm:p-5">
        @if (loading()) {
          <app-loading-spinner label="Chargement de la flotte..." />
        } @else {
          <app-data-table [columns]="columns" [rows]="tableRows()" [actions]="actions" (actionSelected)="handleAction($event)" />
        }
      </section>

      <app-modal [open]="deleteCandidate() !== null" title="Supprimer ce bus" (close)="deleteCandidate.set(null)">
        <div class="space-y-4">
          <p class="text-sm text-slate-600">
            Confirmer la suppression du bus <span class="font-semibold text-slate-900">{{ deleteCandidate()?.plateNumber }}</span>.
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
export class BusListPageComponent {
  private readonly fleetApi = inject(FleetApiService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(true);
  readonly buses = signal<Bus[]>([]);
  readonly search = signal('');
  readonly statusFilter = signal<'all' | 'active' | 'inactive'>('all');
  readonly deleteCandidate = signal<Bus | null>(null);

  readonly columns: DataTableColumn[] = [
    { key: 'plateNumber', label: 'Immatriculation', type: 'code' },
    { key: 'model', label: 'Modele' },
    { key: 'capacity', label: 'Capacite', type: 'code', align: 'right' },
    { key: 'status', label: 'Statut', type: 'badge' }
  ];
  readonly actions: DataTableAction[] = [
    { key: 'edit', label: 'Modifier', icon: 'edit' },
    { key: 'delete', label: 'Supprimer', icon: 'delete', tone: 'danger' }
  ];

  readonly filteredBuses = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.buses().filter((bus) => {
      const matchesTerm =
        !term ||
        bus.plateNumber.toLowerCase().includes(term) ||
        bus.model.toLowerCase().includes(term);
      const status = bus.active ? 'active' : 'inactive';
      const matchesStatus = this.statusFilter() === 'all' || status === this.statusFilter();
      return matchesTerm && matchesStatus;
    });
  });

  readonly tableRows = computed(() =>
    this.filteredBuses().map((bus) => ({
      rawId: `${bus.id}`,
      plateNumber: bus.plateNumber,
      model: bus.model,
      capacity: `${bus.capacity} places`,
      status: bus.active ? 'active' : 'inactive'
    }))
  );

  readonly summaryChips = computed<SubtopbarChip[]>(() => {
    const buses = this.buses();
    const active = buses.filter((bus) => bus.active).length;
    const totalCapacity = buses.reduce((sum, bus) => sum + bus.capacity, 0);
    return [
      { icon: 'directions_bus', label: `${active} actifs`, tone: 'success' },
      { icon: 'airline_seat_recline_normal', label: `${totalCapacity} places`, tone: 'primary' },
      { icon: 'precision_manufacturing', label: `${new Set(buses.map((bus) => bus.model)).size} modeles`, tone: 'warning' }
    ];
  });

  constructor() {
    this.loadBuses();
  }

  handleAction(event: { action: string; row: Record<string, string> }): void {
    const busId = Number(event.row['rawId']);
    const bus = this.buses().find((item) => item.id === busId);

    if (!bus) {
      return;
    }

    if (event.action === 'edit') {
      void this.router.navigate(['/fleet/buses', busId, 'edit']);
      return;
    }

    this.deleteCandidate.set(bus);
  }

  confirmDelete(): void {
    const candidate = this.deleteCandidate();

    if (!candidate) {
      return;
    }

    this.fleetApi
      .remove(candidate.id)
      .pipe(
        catchError(() => of({ success: true, message: 'fallback', data: undefined })),
        finalize(() => this.deleteCandidate.set(null)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.buses.update((items) => items.filter((bus) => bus.id !== candidate.id));
      });
  }

  getInputValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  getSelectValue(event: Event): 'all' | 'active' | 'inactive' {
    return (event.target as HTMLSelectElement).value as 'all' | 'active' | 'inactive';
  }

  private loadBuses(): void {
    this.loading.set(true);

    this.fleetApi
      .list()
      .pipe(
        catchError(() => of({ success: true, message: 'fallback', data: mockBuses })),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((response) => {
        this.buses.set(response.data);
      });
  }
}
