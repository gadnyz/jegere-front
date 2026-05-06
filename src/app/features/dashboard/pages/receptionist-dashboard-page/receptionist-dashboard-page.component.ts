import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { dashboardKpis, dashboardReservationColumns, dashboardReservationRows } from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-receptionist-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink, DataTableComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="point_of_sale"
        eyebrow="Guichet"
        title="Dashboard guichet"
        description="Suivi des departs imminents, ventes du jour et flux passagers."
        [chips]="summaryChips"
        [hasProjectedActions]="true"
      >
        <a
          subtopbar-actions
          routerLink="/reservations/new"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span class="material-symbols-outlined text-[18px]">add_circle</span>
          Nouvelle reservation
        </a>
      </app-subtopbar>

      <div class="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <section class="k-card overflow-hidden">
          <div class="flex items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-5">
            <div>
              <h2 class="text-lg font-semibold text-slate-950">Reservations recentes</h2>
              <p class="text-sm text-slate-500">Vue de caisse et embarquement du jour.</p>
            </div>
            <a routerLink="/tickets" class="text-sm font-semibold text-blue-600 hover:underline">Billets par horaire</a>
          </div>
          <app-data-table [columns]="columns" [rows]="rows" />
        </section>

        <section class="k-card overflow-hidden">
          <div class="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <p class="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">Prochain depart</p>
            <div class="mt-3 flex items-center gap-4">
              <span class="material-symbols-outlined text-4xl text-blue-600">directions_bus</span>
              <div>
                <p class="text-4xl font-semibold tracking-tight text-slate-950">14:30</p>
                <p class="text-sm text-slate-500">Lubumbashi -> Kolwezi</p>
              </div>
            </div>
            <div class="mt-4">
              <div class="mb-2 flex justify-between text-sm">
                <span class="text-slate-500">Places vendues</span>
                <span class="font-semibold text-slate-900">42/50</span>
              </div>
              <div class="h-2 overflow-hidden rounded-full bg-slate-200">
                <div class="h-full w-[84%] rounded-full bg-blue-600"></div>
              </div>
            </div>
          </div>

          <div class="p-5">
            <h3 class="text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">Alertes operationnelles</h3>
            <div class="mt-4 space-y-3">
              <div class="rounded-lg border border-rose-200 bg-rose-50 p-3">
                <p class="text-sm font-semibold text-rose-700">Retard bus #102</p>
                <p class="mt-1 text-xs text-slate-500">Arrivee prevue decalee de 20 min.</p>
              </div>
              <div class="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                <p class="text-sm font-semibold text-emerald-700">Maintenance terminee</p>
                <p class="mt-1 text-xs text-slate-500">Bus #205 est pret pour le service.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  `
})
export class ReceptionistDashboardPageComponent {
  readonly columns = dashboardReservationColumns;
  readonly rows = dashboardReservationRows;
  readonly summaryChips: SubtopbarChip[] = dashboardKpis.slice(0, 4).map((kpi, index) => ({
    icon: kpi.icon,
    label: `${kpi.label}: ${kpi.value}`,
    tone: index === 0 ? 'primary' : index === 1 ? 'success' : index === 2 ? 'warning' : 'default'
  }));
}
