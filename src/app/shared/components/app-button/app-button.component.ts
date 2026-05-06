import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [attr.type]="type"
      [disabled]="disabled"
      class="inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
      [ngClass]="classes"
    >
      @if (icon) {
        <span class="material-symbols-outlined text-[18px]">{{ icon }}</span>
      }
      <ng-content />
    </button>
  `
})
export class AppButtonComponent {
  @Input() icon?: string;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() fullWidth = false;
  @Input() variant: 'primary' | 'secondary' | 'ghost' | 'danger' = 'primary';

  get classes(): string {
    const variants = {
      primary: 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700',
      secondary: 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
      ghost: 'border-transparent bg-transparent text-slate-700 hover:bg-slate-100',
      danger: 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
    };

    return `${variants[this.variant]} ${this.fullWidth ? 'w-full' : ''}`;
  }
}
