import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

import { TicketPreviewData } from '../../theme/kashala-theme';

@Component({
  selector: 'app-ticket-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="mx-auto w-full max-w-[380px] rounded-sm border border-slate-200 bg-white p-6 shadow-panel">
      <div class="text-center">
        <h3 class="text-2xl font-extrabold uppercase tracking-tight text-slate-950">KASHALA TRANS</h3>
        <p class="text-[11px] uppercase tracking-[0.2em] text-slate-500">Transport & Logistique</p>
        <p class="mt-1 text-[10px] text-slate-500">Lubumbashi, RD Congo</p>
      </div>

      <div class="my-4 flex items-end justify-between border-b border-dashed border-slate-300 pb-4">
        <div>
          <p class="text-[10px] uppercase text-slate-500">N° Billet</p>
          <p class="text-sm font-bold">{{ data.id }}</p>
        </div>
        <div class="text-right">
          <p class="text-[10px] uppercase text-slate-500">Date / Heure</p>
          <p class="text-sm">{{ data.issuedAt }}</p>
        </div>
      </div>

      <div class="space-y-4">
        <div>
          <p class="text-[10px] uppercase text-slate-500">Passager</p>
          <p class="text-lg font-bold">{{ data.passenger }}</p>
        </div>

        <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-lg bg-slate-100 p-4">
          <div class="text-center">
            <p class="text-[10px] font-bold uppercase text-emerald-700">De</p>
            <p class="text-sm font-bold">{{ data.from }}</p>
          </div>
          <span class="material-symbols-outlined text-emerald-600">trending_flat</span>
          <div class="text-center">
            <p class="text-[10px] font-bold uppercase text-emerald-700">À</p>
            <p class="text-sm font-bold">{{ data.to }}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <p class="text-[10px] uppercase text-slate-500">Siège</p>
            <p class="text-sm font-bold">{{ data.seat }}</p>
          </div>
          <div class="text-right">
            <p class="text-[10px] uppercase text-slate-500">Classe</p>
            <p class="text-sm font-bold">{{ data.classLabel }}</p>
          </div>
        </div>
      </div>

      <div class="my-6">
        <div class="flex h-12 gap-px overflow-hidden bg-black p-1">
          @for (segment of barcodeSegments; track $index) {
            <span class="h-full bg-white" [style.flex]="segment"></span>
          }
        </div>
        <p class="mt-1 text-center text-[9px] tracking-[4px] text-slate-700">{{ data.barcode }}</p>
      </div>

      <div class="space-y-2 border-t border-dashed border-slate-300 pt-4">
        @for (line of data.lines; track line.label) {
          <div class="flex justify-between text-sm" [class.text-emerald-700]="line.tone === 'success'">
            <span>{{ line.label }}</span>
            <span>{{ line.value }}</span>
          </div>
        }
      </div>

      <div class="mt-4 flex items-center justify-between">
        <span class="text-base font-bold">Total Final</span>
        <span class="text-2xl font-bold text-slate-950">{{ data.total }}</span>
      </div>

      @if (data.footer) {
        <p class="mt-6 text-center text-[10px] italic text-slate-500">{{ data.footer }}</p>
      }
    </article>
  `
})
export class TicketPreviewComponent {
  @Input({ required: true }) data!: TicketPreviewData;

  readonly barcodeSegments = [1, 0.5, 2, 0.2, 1.5, 0.8, 3, 0.5, 2, 0.2, 1.5];
}
