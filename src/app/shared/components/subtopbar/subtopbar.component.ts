import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface SubtopbarChip {
  icon: string;
  label: string;
  tone?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

@Component({
  selector: 'app-subtopbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="k-subtopbar">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        <div class="flex min-w-0 items-center gap-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <span class="material-symbols-outlined">{{ icon }}</span>
          </div>

          <div class="min-w-0">
            <div class="flex min-w-0 flex-wrap items-center gap-2">
              @if (eyebrow) {
                <span class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">{{ eyebrow }}</span>
                <span class="text-slate-300">/</span>
              }
              <h1 class="truncate text-lg font-semibold tracking-tight text-slate-950">{{ title }}</h1>
            </div>

            @if (description) {
              <p class="mt-1 text-sm text-slate-500 lg:hidden">{{ description }}</p>
            }
          </div>
        </div>

        @if (chips.length || hasProjectedTools || hasProjectedActions) {
          <div class="flex min-w-0 flex-1 flex-col gap-3 lg:flex-row lg:items-center lg:justify-end lg:gap-3">
            @if (chips.length || hasProjectedTools) {
              <div class="flex min-w-0 flex-wrap items-center gap-2 lg:flex-1 lg:flex-nowrap lg:justify-end lg:overflow-x-auto">
                @for (chip of chips; track chip.label) {
                  <span class="k-subtopbar-chip" [ngClass]="chipClass(chip.tone)">
                    <span class="material-symbols-outlined">{{ chip.icon }}</span>
                    <span>{{ chip.label }}</span>
                  </span>
                }
                <ng-content select="[subtopbar-tools]"></ng-content>
              </div>
            }

            @if (hasProjectedActions) {
              <div class="flex flex-wrap items-center gap-2 lg:flex-nowrap">
                <ng-content select="[subtopbar-actions]"></ng-content>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class SubtopbarComponent {
  @Input() icon = 'tune';
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() description = '';
  @Input() chips: SubtopbarChip[] = [];
  @Input() hasProjectedTools = false;
  @Input() hasProjectedActions = false;

  chipClass(tone: SubtopbarChip['tone'] = 'default'): string {
    const map = {
      default: '',
      primary: 'is-primary',
      success: 'is-success',
      warning: 'is-warning',
      danger: 'is-danger'
    };

    return map[tone];
  }
}
