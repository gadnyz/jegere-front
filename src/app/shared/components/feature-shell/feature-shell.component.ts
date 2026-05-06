import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SubtopbarChip, SubtopbarComponent } from '../subtopbar/subtopbar.component';

@Component({
  selector: 'app-feature-shell',
  standalone: true,
  imports: [CommonModule, RouterLink, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="widgets"
        [eyebrow]="eyebrow"
        [title]="title"
        [description]="description"
        [chips]="highlightChips"
        [hasProjectedActions]="!!(actionLabel && actionLink)"
      >
        @if (actionLabel && actionLink) {
          <a
            subtopbar-actions
            [routerLink]="actionLink"
            class="inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {{ actionLabel }}
          </a>
        }
      </app-subtopbar>

      <section class="k-card p-5">
        <p class="text-sm text-slate-500">{{ description }}</p>
      </section>
    </section>
  `
})
export class FeatureShellComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) description!: string;
  @Input() eyebrow = 'Module';
  @Input() actionLabel?: string;
  @Input() actionLink?: string;
  @Input() highlights: Array<{ label: string; value: string }> = [];

  get highlightChips(): SubtopbarChip[] {
    return this.highlights.map((item) => ({
      icon: 'fiber_manual_record',
      label: `${item.label}: ${item.value}`
    }));
  }
}
