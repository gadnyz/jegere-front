import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="flex items-center gap-3 text-sm text-slate-500">
      <span class="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600"></span>
      <span>{{ label }}</span>
    </div>
  `
})
export class LoadingSpinnerComponent {
  @Input() label = 'Chargement...';
}
