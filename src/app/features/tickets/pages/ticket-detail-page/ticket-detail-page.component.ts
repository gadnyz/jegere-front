import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';
import { SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { TicketPreviewComponent } from '../../../../shared/components/ticket-preview/ticket-preview.component';
import { previewTicket } from '../../../../shared/theme/kashala-mocks';

@Component({
  selector: 'app-ticket-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, AppButtonComponent, TicketPreviewComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="print"
        eyebrow="Operations"
        title="Apercu billet"
        description="Preparation impression thermique POS."
        [chips]="[
          { icon: 'badge', label: ticket.id, tone: 'primary' },
          { icon: 'payments', label: ticket.total, tone: 'success' }
        ]"
        [hasProjectedActions]="true"
      >
        <a
          subtopbar-actions
          routerLink="/tickets"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <span class="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour billets
        </a>
      </app-subtopbar>

      <div class="grid gap-6 xl:grid-cols-[420px_1fr]">
        <app-ticket-preview [data]="ticket" />

        <div class="space-y-4">
          <section class="k-card p-6">
            <h2 class="text-xl font-semibold text-slate-950">Actions d'impression</h2>
            <p class="mt-2 text-sm text-slate-500">Verifiez les informations avant impression. Le ticket est prepare pour une imprimante thermique POS 80mm.</p>

            <div class="mt-6 space-y-3">
              <label class="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <input type="checkbox" checked class="h-4 w-4 rounded border-slate-300 text-blue-600" />
                <div>
                  <p class="text-sm font-semibold text-slate-900">Format ticket thermique</p>
                  <p class="text-xs text-slate-500">Optimise pour imprimantes POS</p>
                </div>
              </label>
              <label class="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <input type="checkbox" checked class="h-4 w-4 rounded border-slate-300 text-blue-600" />
                <div>
                  <p class="text-sm font-semibold text-slate-900">Inclure le code QR</p>
                  <p class="text-xs text-slate-500">Preparation export PDF futur et validation mobile</p>
                </div>
              </label>
            </div>

            <div class="mt-6 grid gap-3 md:grid-cols-2">
              <app-button variant="secondary" icon="print">Imprimer le billet</app-button>
              <app-button variant="ghost" icon="mail">Envoyer par email / SMS</app-button>
            </div>
          </section>

          <section class="rounded-xl border border-slate-200 bg-slate-950 p-6 text-white">
            <div class="flex items-start gap-3">
              <span class="material-symbols-outlined text-emerald-300">verified_user</span>
              <div>
                <h3 class="text-sm font-bold uppercase tracking-[0.08em] text-emerald-300">Authentification securisee</h3>
                <p class="mt-2 text-sm leading-6 text-slate-300">
                  Chaque billet dispose d'une signature unique enregistree dans le systeme central KASHALA pour prevenir toute fraude.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  `
})
export class TicketDetailPageComponent {
  readonly ticket = previewTicket;
}
