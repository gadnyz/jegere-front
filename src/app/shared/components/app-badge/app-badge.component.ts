import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

import { BadgeTone } from '../../theme/kashala-theme';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      class="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]"
      [ngClass]="classes"
    >
      {{ label }}
    </span>
  `
})
export class AppBadgeComponent {
  @Input({ required: true }) label!: string;
  @Input() tone: BadgeTone | string = 'neutral';

  get classes(): string {
    const map: Record<BadgeTone, string> = {
      success: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
      pending: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
      cancelled: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
      paid: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
      neutral: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
      active: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
      warning: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
      draft: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
      reserved: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
      boarded: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
      inactive: 'bg-slate-100 text-slate-500 ring-1 ring-slate-200',
      scheduled: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
      completed: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
    };

    const normalized = String(this.tone).toLowerCase();
    const aliases: Record<string, BadgeTone> = {
      active: 'active',
      success: 'success',
      confirmed: 'success',
      pending: 'pending',
      reserved: 'reserved',
      draft: 'draft',
      paid: 'paid',
      boarded: 'boarded',
      cancelled: 'cancelled',
      canceled: 'cancelled',
      inactive: 'inactive',
      warning: 'warning',
      scheduled: 'scheduled',
      completed: 'completed',
      in_progress: 'active'
    };

    return map[aliases[normalized] ?? 'neutral'];
  }
}
