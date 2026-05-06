import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

import { AppBadgeComponent } from '../app-badge/app-badge.component';
import { StatCardData } from '../../theme/kashala-theme';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, AppBadgeComponent],
  template: `
    <article class="k-card p-4 sm:p-5">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="k-label">{{ data.title }}</p>
          <p class="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{{ data.value }}</p>
          @if (data.subtitle) {
            <p class="mt-2 text-sm text-slate-500">{{ data.subtitle }}</p>
          }
        </div>
        <div class="rounded-lg bg-slate-100 p-3 text-slate-700">
          <span class="material-symbols-outlined">{{ data.icon }}</span>
        </div>
      </div>
      @if (data.trend) {
        <div class="mt-4">
          <app-badge [label]="data.trend" [tone]="data.tone ?? 'neutral'" />
        </div>
      }
    </article>
  `
})
export class StatCardComponent {
  @Input({ required: true }) data!: StatCardData;
}
