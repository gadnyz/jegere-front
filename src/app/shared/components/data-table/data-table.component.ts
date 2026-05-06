import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { AppBadgeComponent } from '../app-badge/app-badge.component';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { DataTableAction, DataTableColumn } from '../../theme/kashala-theme';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, AppBadgeComponent, EmptyStateComponent],
  template: `
    @if (rows.length) {
      <div class="hidden md:block k-table-scroll">
        <table class="min-w-full border-collapse text-left">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50/70">
              @for (column of columns; track column.key) {
                <th class="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500" [class.text-right]="column.align === 'right'" [class.text-center]="column.align === 'center'">
                  {{ column.label }}
                </th>
              }
              @if (actions.length) {
                <th class="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">Actions</th>
              }
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            @for (row of rows; track $index) {
              <tr class="hover:bg-slate-50/80">
                @for (column of columns; track column.key) {
                  <td class="px-4 py-3 text-sm text-slate-700" [class.text-right]="column.align === 'right'" [class.text-center]="column.align === 'center'">
                    @switch (column.type) {
                      @case ('badge') {
                        <app-badge [label]="formatStatus(row[column.key])" [tone]="row[column.key]" />
                      }
                      @case ('code') {
                        <span class="font-medium tracking-[0.04em] text-slate-900">{{ row[column.key] }}</span>
                      }
                      @case ('currency') {
                        <span class="font-semibold text-slate-900">{{ row[column.key] }}</span>
                      }
                      @case ('avatar') {
                        <div class="flex items-center gap-3">
                          <div class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-800">
                            {{ getAvatarInitials(row, column.key) }}
                          </div>
                          <span>{{ row[column.key] }}</span>
                        </div>
                      }
                      @default {
                        {{ row[column.key] }}
                      }
                    }
                  </td>
                }
                @if (actions.length) {
                  <td class="px-4 py-3">
                    <div class="flex justify-end gap-1">
                      @for (action of actions; track action.key) {
                        <button
                          type="button"
                          class="inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-xs font-semibold transition"
                          [ngClass]="actionClasses(action)"
                          (click)="actionSelected.emit({ action: action.key, row })"
                        >
                          <span class="material-symbols-outlined text-[16px]">{{ action.icon }}</span>
                          {{ action.label }}
                        </button>
                      }
                    </div>
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="grid gap-3 md:hidden">
        @for (row of rows; track $index) {
          <article class="rounded-lg border border-slate-200 bg-white p-4 shadow-panel">
            <div class="space-y-3">
              @for (column of columns; track column.key) {
                <div class="flex items-start justify-between gap-4">
                  <span class="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">{{ column.label }}</span>
                  <div class="max-w-[65%] text-right text-sm text-slate-700">
                    @switch (column.type) {
                      @case ('badge') {
                        <app-badge [label]="formatStatus(row[column.key])" [tone]="row[column.key]" />
                      }
                      @case ('avatar') {
                        <div class="inline-flex items-center justify-end gap-2">
                          <span>{{ row[column.key] }}</span>
                          <span class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-700">
                            {{ getAvatarInitials(row, column.key) }}
                          </span>
                        </div>
                      }
                      @case ('code') {
                        <span class="font-medium text-slate-900">{{ row[column.key] }}</span>
                      }
                      @case ('currency') {
                        <span class="font-semibold text-slate-900">{{ row[column.key] }}</span>
                      }
                      @default {
                        {{ row[column.key] }}
                      }
                    }
                  </div>
                </div>
              }
            </div>

            @if (actions.length) {
              <div class="mt-4 flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-3">
                @for (action of actions; track action.key) {
                  <button
                    type="button"
                    class="inline-flex items-center gap-1 rounded-md px-3 py-2 text-xs font-semibold transition"
                    [ngClass]="actionClasses(action)"
                    (click)="actionSelected.emit({ action: action.key, row })"
                  >
                    <span class="material-symbols-outlined text-[16px]">{{ action.icon }}</span>
                    {{ action.label }}
                  </button>
                }
              </div>
            }
          </article>
        }
      </div>
    } @else {
      <app-empty-state [title]="emptyTitle" [description]="emptyDescription" />
    }
  `
})
export class DataTableComponent {
  @Input({ required: true }) columns!: DataTableColumn[];
  @Input({ required: true }) rows!: Array<Record<string, string>>;
  @Input() actions: DataTableAction[] = [];
  @Input() emptyTitle = 'Aucune ligne disponible';
  @Input() emptyDescription = 'Aucune donnee ne correspond aux filtres appliques.';
  @Output() readonly actionSelected = new EventEmitter<{ action: string; row: Record<string, string> }>();

  getAvatarInitials(row: Record<string, string>, key: string): string {
    return row[`${key}Initials`] || 'KT';
  }

  formatStatus(value: string): string {
    const labels: Record<string, string> = {
      success: 'Confirme',
      pending: 'En attente',
      cancelled: 'Annule',
      paid: 'Paye',
      neutral: 'Info',
      active: 'En route',
      warning: 'Alerte',
      draft: 'Brouillon',
      reserved: 'Reserve',
      boarded: 'Embarque',
      inactive: 'Inactif',
      scheduled: 'Planifie',
      completed: 'Termine',
      in_progress: 'En cours'
    };

    return labels[String(value).toLowerCase()] ?? value;
  }

  actionClasses(action: DataTableAction): string {
    return action.tone === 'danger'
      ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
      : 'bg-slate-100 text-slate-700 hover:bg-slate-200';
  }
}
