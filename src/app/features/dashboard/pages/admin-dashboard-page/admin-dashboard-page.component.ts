import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import {
  dashboardKpis,
  dashboardReservationColumns,
  dashboardReservationRows,
  dashboardSiteBoards
} from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-admin-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink, DataTableComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="dashboard"
        eyebrow="Operations"
        title="Dashboard"
        description="Vue centrale des flux reservations et exploitation."
        [chips]="summaryChips"
        [hasProjectedActions]="true"
      >
        <a
          subtopbar-actions
          routerLink="/reservations/new"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span class="material-symbols-outlined text-[18px]">add_circle</span>
          Creer
        </a>
      </app-subtopbar>

      <div class="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <section class="k-card overflow-hidden">
          <div class="flex items-center justify-between border-b border-slate-200 px-4 py-4 sm:px-5">
            <div>
              <h2 class="text-lg font-semibold text-slate-950">Dernieres reservations</h2>
              <p class="text-sm text-slate-500">Vue rapide des ventes et reservations du jour.</p>
            </div>
            <a routerLink="/reservations/analysis" class="text-sm font-semibold text-blue-600 hover:underline">Voir tout</a>
          </div>
          <app-data-table [columns]="reservationColumns" [rows]="reservationRows" />
        </section>

        <section class="space-y-4">
          <div class="px-1">
            <h2 class="text-lg font-semibold text-slate-950">Vue rapide par site</h2>
          </div>

          @for (board of siteBoards; track board.site) {
            <article class="rounded-xl bg-slate-200/70 p-3">
              <div class="mb-3 flex items-center justify-between px-1">
                <h3 class="text-base font-semibold text-slate-900">{{ board.site }}</h3>
                <span class="material-symbols-outlined text-[18px] text-slate-500">more_horiz</span>
              </div>

              <div class="space-y-3">
                @for (item of board.items; track item.title) {
                  <div class="k-card p-4" [class.opacity-70]="item.tone === 'pending' && item.occupancy < 40">
                    <div class="mb-2 flex items-start justify-between gap-3">
                      <p class="text-sm font-semibold text-slate-900">{{ item.title }}</p>
                      <span class="mt-1 h-2.5 w-2.5 rounded-full" [class.bg-emerald-500]="item.tone === 'success'" [class.bg-amber-500]="item.tone === 'pending'"></span>
                    </div>
                    <p class="text-sm text-slate-500">{{ item.departure }}</p>
                    <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                      <div class="h-full rounded-full bg-slate-900" [style.width.%]="item.occupancy"></div>
                    </div>
                    <div class="mt-2 flex justify-between text-sm text-slate-500">
                      <span>Occupation</span>
                      <span class="font-medium text-slate-900">{{ item.summary }}</span>
                    </div>
                  </div>
                }
              </div>

              <a routerLink="/fleet/buses" class="mt-3 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white/60">
                <span class="material-symbols-outlined text-[18px]">add</span>
                Ajouter bus
              </a>
            </article>
          }
        </section>
      </div>
    </section>
  `
})
export class AdminDashboardPageComponent {
  readonly reservationColumns = dashboardReservationColumns;
  readonly reservationRows = dashboardReservationRows;
  readonly siteBoards = dashboardSiteBoards;
  readonly summaryChips: SubtopbarChip[] = dashboardKpis.map((kpi, index) => ({
    icon: kpi.icon,
    label: `${kpi.label}: ${kpi.value}`,
    tone: index === 0 ? 'primary' : index === 1 ? 'success' : index === 2 ? 'warning' : 'default'
  }));
}
