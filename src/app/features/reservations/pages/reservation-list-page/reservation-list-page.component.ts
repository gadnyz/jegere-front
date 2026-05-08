import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import {
  AnalysisRow,
  analysisReservationColumns,
  analysisReservationRows,
  analysisTransactionColumns,
  analysisTransactionRows
} from '../../../../shared/theme/kashala-redesign-data';

type DatasetMode = 'reservations' | 'transactions';
type ViewMode = 'graph' | 'table' | 'kpi';
type GroupMode = 'bus' | 'destination' | 'day';

@Component({
  selector: 'app-reservation-list-page',
  standalone: true,
  imports: [CommonModule, DataTableComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="analytics"
        eyebrow=""
        title="Analyse"
        description="Analyse des reservations et transactions."
        [hasProjectedTools]="true"
        [hasProjectedActions]="true"
      >

        <div subtopbar-tools class="k-subtopbar-tabset">
          @for (view of viewModes; track view.key) {
            <button type="button" [class.is-active]="viewMode() === view.key" (click)="viewMode.set(view.key)">
              <span class="material-symbols-outlined text-[18px]">{{ view.icon }}</span>
              {{ view.label }}
            </button>
          }
        </div>

        <label subtopbar-tools class="k-subtopbar-field w-full sm:w-auto">
          <span class="material-symbols-outlined">pivot_table_chart</span>
          <select [value]="groupBy()" (change)="setGroupBy($event)">
            <option value="bus">Par bus</option>
            <option value="destination">Par destination</option>
            <option value="day">Par jour</option>
          </select>
        </label>

        <button
          subtopbar-actions
          type="button"
          (click)="exportToExcelCsv()"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span class="material-symbols-outlined text-[18px]">download</span>
          Exporter Excel
        </button>
      </app-subtopbar>

      @if (viewMode() === 'graph') {
        <div class="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
          <section class="k-card p-4 sm:p-5">
            <div class="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 class="text-lg font-semibold text-slate-950">Recettes par {{ groupByLabel() }}</h2>
                <p class="text-sm text-slate-500">Lecture graphique du resultat filtre.</p>
              </div>
            </div>

            <div class="flex h-72 items-end gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              @for (group of groupedRows(); track group.key) {
                <div class="group flex flex-1 flex-col items-center gap-3">
                  <div class="flex h-52 w-full items-end rounded-t-md bg-white">
                    <div class="relative w-full rounded-t-md bg-blue-600 transition group-hover:bg-blue-700" [style.height.%]="group.percentage">
                      <span class="absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-2 py-1 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                        {{ group.total }}
                      </span>
                    </div>
                  </div>
                  <span class="text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">{{ group.key }}</span>
                </div>
              }
            </div>
          </section>

          <section class="k-card p-4 sm:p-5">
            <h2 class="text-lg font-semibold text-slate-950">Analyse croisee</h2>
            <div class="mt-5 space-y-4">
              @for (group of groupedRows(); track group.key) {
                <div>
                  <div class="mb-2 flex justify-between text-sm font-semibold text-slate-700">
                    <span>{{ group.key }}</span>
                    <span>{{ group.total }}</span>
                  </div>
                  <div class="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div class="h-full rounded-full bg-slate-900" [style.width.%]="group.percentage"></div>
                  </div>
                  <p class="mt-2 text-xs text-slate-500">{{ group.count }} ligne(s) visibles</p>
                </div>
              }
            </div>
          </section>
        </div>
      }

      @if (viewMode() === 'table') {
        <section class="k-card p-4 sm:p-5">
          <div class="mb-4">
            <h2 class="text-lg font-semibold text-slate-950">Tableau analytique</h2>
            <p class="text-sm text-slate-500">Vue liste pour traitement detaille, exportable vers Excel.</p>
          </div>
          <app-data-table [columns]="activeColumns()" [rows]="filteredRows()" />
        </section>
      }

      @if (viewMode() === 'kpi') {
          <section class="k-card p-4 sm:p-5">
            <h2 class="text-lg font-semibold text-slate-950">KPI par {{ groupByLabel() }}</h2>
            <div class="mt-5 space-y-4">
              @for (group of groupedRows(); track group.key) {
                <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div class="flex items-center justify-between gap-3">
                    <div>
                      <p class="text-sm font-semibold text-slate-900">{{ group.key }}</p>
                    </div>
                    <span class="text-lg font-semibold text-slate-950">{{ group.total }}</span>
                  </div>
                  <div class="mt-3 h-2 overflow-hidden rounded-full bg-white">
                    <div class="h-full rounded-full bg-blue-600" [style.width.%]="group.percentage"></div>
                  </div>
                </div>
              }
            </div>
          </section>
      }
    </section>
  `
})
export class ReservationListPageComponent {
  private readonly document = inject(DOCUMENT);

  readonly datasetModes = [
    { key: 'reservations' as const, label: 'Reservations', icon: 'event_note' },
    { key: 'transactions' as const, label: 'Transactions', icon: 'payments' }
  ];

  readonly viewModes = [
    { key: 'graph' as const, label: 'Graphique', icon: 'bar_chart' },
    { key: 'table' as const, label: 'Tableau', icon: 'table_view' },
    { key: 'kpi' as const, label: 'KPI', icon: 'monitoring' }
  ];

  readonly datasetMode = signal<DatasetMode>('reservations');
  readonly viewMode = signal<ViewMode>('graph');
  readonly busFilter = signal('all');
  readonly destinationFilter = signal('all');
  readonly dayFilter = signal('all');
  readonly groupBy = signal<GroupMode>('destination');

  readonly activeColumns = computed(() =>
    this.datasetMode() === 'reservations' ? analysisReservationColumns : analysisTransactionColumns
  );

  readonly activeRows = computed<AnalysisRow[]>(() =>
    this.datasetMode() === 'reservations' ? analysisReservationRows : analysisTransactionRows
  );

  readonly busOptions = computed(() =>
    [...new Set(this.activeRows().map((row) => row.bus))].sort()
  );

  readonly destinationOptions = computed(() =>
    [...new Set(this.activeRows().map((row) => row.destination))].sort()
  );

  readonly dayOptions = computed(() =>
    [...new Set(this.activeRows().map((row) => row.day))]
  );

  readonly filteredRows = computed(() =>
    this.activeRows().filter((row) => {
      const busMatch = this.busFilter() === 'all' || row.bus === this.busFilter();
      const destinationMatch =
        this.destinationFilter() === 'all' || row.destination === this.destinationFilter();
      const dayMatch = this.dayFilter() === 'all' || row.day === this.dayFilter();
      return busMatch && destinationMatch && dayMatch;
    })
  );

  readonly totalAmount = computed(() => this.sumRows(this.filteredRows()));

  readonly groupedRows = computed(() => {
    const keyName = this.groupBy();
    const rows = this.filteredRows();
    const total = this.totalAmount();
    const groups = new Map<string, AnalysisRow[]>();

    for (const row of rows) {
      const key = row[keyName] || 'Non defini';
      groups.set(key, [...(groups.get(key) ?? []), row]);
    }

    return Array.from(groups.entries()).map(([key, groupRows]) => {
      const amount = this.sumRows(groupRows);
      const percentage = total > 0 ? Math.max((amount / total) * 100, 8) : 0;

      return {
        key,
        count: groupRows.length,
        total: this.formatCurrency(amount),
        percentage,
        rows: groupRows
      };
    });
  });

  readonly summaryChips = computed<SubtopbarChip[]>(() => {
    const rows = this.filteredRows();
    return [
      { icon: 'list_alt', label: `${rows.length} lignes`, tone: 'success' },
      { icon: 'payments', label: this.formatCurrency(this.totalAmount()), tone: 'warning' }
    ];
  });

  setSignal(target: { set: (value: string) => void }, event: Event): void {
    target.set((event.target as HTMLSelectElement).value);
  }

  setGroupBy(event: Event): void {
    this.groupBy.set((event.target as HTMLSelectElement).value as GroupMode);
  }

  exportToExcelCsv(): void {
    const columns = this.activeColumns();
    const rows = this.filteredRows();
    const header = columns.map((column) => column.label).join(';');
    const body = rows.map((row) =>
      columns.map((column) => `"${(row[column.key] ?? '').replaceAll('"', '""')}"`).join(';')
    );
    const csvContent = ['\uFEFF' + header, ...body].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = this.document.createElement('a');
    link.href = url;
    link.download = `analyse-${this.datasetMode()}-${this.groupBy()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  groupByLabel(): string {
    const labels: Record<GroupMode, string> = {
      bus: 'bus',
      destination: 'destination',
      day: 'jour'
    };

    return labels[this.groupBy()];
  }

  private sumRows(rows: AnalysisRow[]): number {
    return rows.reduce((sum, row) => sum + this.parseAmount(row.amount), 0);
  }

  private parseAmount(value: string): number {
    return Number(value.replace(/[^\d]/g, '')) || 0;
  }

  private formatCurrency(value: number): string {
    return `${value.toLocaleString('fr-FR')} FC`;
  }
}
