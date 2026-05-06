import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { ticketGroupColumns, ticketGroups } from '../../../../shared/theme/kashala-mocks';

@Component({
  selector: 'app-tickets-by-schedule-page',
  standalone: true,
  imports: [CommonModule, RouterLink, DataTableComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="local_activity"
        eyebrow="Operations"
        title="Billets par horaire"
        description="Liste des billets groupes par depart."
        [chips]="kpiChips"
        [hasProjectedActions]="true"
      >
        <a
          subtopbar-actions
          routerLink="/tickets/list"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <span class="material-symbols-outlined text-[18px]">filter_list</span>
          Filtrer
        </a>
      </app-subtopbar>

      <div class="space-y-6">
        @for (group of groups; track group.time) {
          <section class="k-card overflow-hidden">
            <div class="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
              <div class="flex items-center gap-4">
                <span class="rounded-md bg-slate-900 px-3 py-1 text-xs font-semibold tracking-[0.08em] text-white">{{ group.time }}</span>
                <div>
                  <h2 class="text-lg font-semibold text-slate-950">{{ group.route }}</h2>
                  <p class="text-sm text-slate-500">{{ group.countLabel }}</p>
                </div>
              </div>
            </div>
            <app-data-table [columns]="columns" [rows]="group.rows" />
          </section>
        }
      </div>
    </section>
  `
})
export class TicketsBySchedulePageComponent {
  readonly columns = ticketGroupColumns;
  readonly groups = ticketGroups;
  readonly kpiChips: SubtopbarChip[] = [
    { icon: 'schedule', label: '08:30 Kolwezi', tone: 'primary' },
    { icon: 'confirmation_number', label: '142 billets', tone: 'success' },
    { icon: 'groups', label: '88% occupation', tone: 'warning' },
    { icon: 'warning', label: '3 annulations', tone: 'danger' }
  ];
}
