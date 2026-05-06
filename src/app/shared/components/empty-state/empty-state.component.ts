import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="k-card flex flex-col items-center justify-center gap-3 p-8 text-center sm:p-10">
      <span class="material-symbols-outlined rounded-lg bg-slate-100 p-3 text-slate-700">{{ icon }}</span>
      <h3 class="text-lg font-semibold text-slate-900">{{ title }}</h3>
      <p class="max-w-md text-sm text-slate-500">{{ description }}</p>
    </div>
  `
})
export class EmptyStateComponent {
  @Input() icon = 'inbox';
  @Input() title = 'Aucune donnee';
  @Input() description = 'Aucun element a afficher pour le moment.';
}
