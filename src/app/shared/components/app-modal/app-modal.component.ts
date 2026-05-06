import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div class="fixed inset-0 z-[70] bg-slate-950/30 p-4 backdrop-blur-sm" (click)="close.emit()">
        <div
          class="mx-auto mt-8 max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-ambient sm:mt-16 sm:p-6"
          (click)="$event.stopPropagation()"
        >
          <div class="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 class="text-lg font-semibold text-slate-950">{{ title }}</h3>
            <button type="button" class="rounded-full p-2 text-slate-500 hover:bg-slate-100" (click)="close.emit()">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          <ng-content />
        </div>
      </div>
    }
  `
})
export class AppModalComponent {
  @Input() open = false;
  @Input() title = '';
  @Output() readonly close = new EventEmitter<void>();
}
