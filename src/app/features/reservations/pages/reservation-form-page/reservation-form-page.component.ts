import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { startWith } from 'rxjs';

import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import {
  reservationRecentActivity,
  reservationTripOptions,
  seatPlanTemplate
} from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-reservation-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, RouterLinkActive, AppButtonComponent, SubtopbarComponent],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="confirmation_number"
        eyebrow="Operations"
        title="Reservation"
        description="Vente et reservation en guichet."
        [chips]="summaryChips()"
        [hasProjectedTools]="true"
        [hasProjectedActions]="true"
      >
        <div subtopbar-tools class="k-subtopbar-tabset">
          <a routerLink="/reservations/new" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">
            <span class="material-symbols-outlined text-[18px]">edit_note</span>
            Reservation
          </a>
          <a routerLink="/reservations/analysis" routerLinkActive="is-active">
            <span class="material-symbols-outlined text-[18px]">analytics</span>
            Analyse
          </a>
        </div>

        <a
          subtopbar-actions
          routerLink="/dashboard/receptionist"
          class="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <span class="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour dashboard
        </a>
      </app-subtopbar>

      <div class="grid gap-4 xl:grid-cols-12">
        <section class="k-card p-4 sm:p-5 xl:col-span-3">
          <h2 class="border-b border-slate-200 pb-3 text-lg font-semibold text-slate-950">Configuration trajet</h2>

          <form [formGroup]="form" class="mt-5 space-y-5">
            <div>
              <label class="mb-2 block k-label">Trajet</label>
              <select class="k-select" formControlName="route">
                @for (option of routeOptions; track option) {
                  <option [value]="option">{{ option }}</option>
                }
              </select>
            </div>

            <div>
              <label class="mb-2 block k-label">Arret</label>
              <select class="k-select" formControlName="stop">
                @for (option of stopOptions; track option) {
                  <option [value]="option">{{ option }}</option>
                }
              </select>
            </div>

            <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <div>
                <label class="mb-2 block k-label">Date</label>
                <input type="date" class="k-input" formControlName="date" />
              </div>
              <div>
                <label class="mb-2 block k-label">Heure</label>
                <select class="k-select" formControlName="schedule">
                  @for (option of scheduleOptions; track option) {
                    <option [value]="option">{{ option }}</option>
                  }
                </select>
              </div>
            </div>

            <div>
              <label class="mb-2 block k-label">Bus disponible</label>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-blue-600">directions_bus</span>
                    <div>
                      <p class="text-sm font-semibold text-slate-900">{{ selectedTrip().busLabel }}</p>
                      <p class="text-xs text-slate-500">{{ selectedTrip().route }}</p>
                    </div>
                  </div>
                  <span class="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-700">
                    {{ selectedTrip().remainingSeats }} places
                  </span>
                </div>
              </div>
            </div>

            <div class="border-t border-slate-200 pt-5">
              <h3 class="text-lg font-semibold text-slate-950">Client</h3>
              <div class="mt-4 space-y-4">
                <div>
                  <label class="mb-2 block k-label">Nom complet</label>
                  <input class="k-input" formControlName="passenger" placeholder="Nom complet du passager" />
                </div>
                <div>
                  <label class="mb-2 block k-label">Telephone</label>
                  <input class="k-input" formControlName="phone" placeholder="+243..." />
                </div>
              </div>
            </div>
          </form>
        </section>

        <section class="k-card p-4 sm:p-5 xl:col-span-5">
          <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-semibold text-slate-950">Plan des sieges</h2>
              <p class="text-sm text-slate-500">Selectionnez un siege libre pour finaliser la reservation.</p>
            </div>
            <div class="flex flex-wrap gap-4 text-sm text-slate-500">
              <span class="inline-flex items-center gap-2"><span class="h-4 w-4 rounded border border-slate-300 bg-white"></span> Libre</span>
              <span class="inline-flex items-center gap-2"><span class="h-4 w-4 rounded bg-amber-400"></span> Reserve</span>
              <span class="inline-flex items-center gap-2"><span class="h-4 w-4 rounded bg-emerald-500"></span> Vendu</span>
            </div>
          </div>

          <div class="mx-auto max-w-md rounded-[2rem] border-4 border-slate-300 bg-slate-100 p-5 sm:p-6">
            <div class="grid grid-cols-4 gap-3">
              <div class="col-start-4 flex items-center justify-center pb-2">
                <span class="material-symbols-outlined text-3xl text-slate-500">steering_wheel_heat</span>
              </div>

              @for (row of seatRows; track $index) {
                @for (seatNumber of row; track seatNumber ?? $index) {
                  @if (seatNumber) {
                    <button
                      type="button"
                      class="rounded-lg border p-3 text-sm font-semibold transition"
                      [ngClass]="seatClasses(seatNumber)"
                      [disabled]="seatStatus(seatNumber) !== 'free'"
                      (click)="selectedSeat.set(seatNumber)"
                    >
                      {{ seatNumber }}
                    </button>
                  } @else {
                    <div class="h-10"></div>
                  }
                }
              }

              <div class="col-start-2 col-end-4">
                <button
                  type="button"
                  class="w-full rounded-lg border p-3 text-sm font-semibold transition"
                  [ngClass]="seatClasses('17')"
                  [disabled]="seatStatus('17') !== 'free'"
                  (click)="selectedSeat.set('17')"
                >
                  17
                </button>
              </div>
            </div>
          </div>
        </section>

        <aside class="space-y-4 xl:col-span-4">
          <section class="k-card p-4 sm:p-5">
            <h2 class="border-b border-slate-200 pb-3 text-lg font-semibold text-slate-950">Recapitulatif</h2>

            <div class="mt-5 space-y-4">
              <div class="flex items-center justify-between text-sm">
                <span class="text-slate-500">Siege selectionne</span>
                <span class="font-semibold text-slate-900">#{{ selectedSeat() }}</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-slate-500">Categorie</span>
                <span class="font-semibold text-slate-900">{{ selectedTrip().route }}</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-slate-500">Bus</span>
                <span class="font-semibold text-slate-900">{{ selectedTrip().busLabel }}</span>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-slate-500">Prix standard</span>
                  <span class="font-semibold text-slate-900">{{ priceLabel() }}</span>
                </div>
              </div>
            </div>

            <div class="mt-5 rounded-xl bg-slate-100 p-4">
              <div class="flex items-end justify-between gap-4">
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Total a payer</p>
                  <p class="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{{ priceLabel() }}</p>
                </div>
                <div class="text-right">
                  <p class="text-sm text-slate-500">Places restantes</p>
                  <p class="text-xl font-semibold text-blue-600">{{ selectedTrip().remainingSeats }}</p>
                </div>
              </div>
            </div>

            <div class="mt-5 grid gap-2">
              <app-button variant="secondary" icon="bookmark" [fullWidth]="true" [disabled]="form.invalid">Reserver</app-button>
              <app-button icon="point_of_sale" [fullWidth]="true" [disabled]="form.invalid">Vendre (Ticket)</app-button>
            </div>
          </section>

          <section class="k-card p-4 sm:p-5">
            <div class="flex items-center justify-between gap-3">
              <div>
                <h2 class="text-lg font-semibold text-slate-950">Dernieres reservations</h2>
                <p class="text-sm text-slate-500">Flux immediat sur le trajet du jour.</p>
              </div>
              <a routerLink="/reservations/analysis" class="text-sm font-semibold text-blue-600 hover:underline">Analyse</a>
            </div>

            <div class="mt-4 space-y-3">
              @for (item of recentActivity; track item.passenger + item.time) {
                <article class="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <p class="text-sm font-semibold text-slate-900">{{ item.passenger }}</p>
                      <p class="mt-1 text-xs text-slate-500">{{ item.route }} • {{ item.time }}</p>
                    </div>
                    <span class="text-sm font-semibold text-slate-900">{{ item.amount }}</span>
                  </div>
                </article>
              }
            </div>
          </section>
        </aside>
      </div>
    </section>
  `
})
export class ReservationFormPageComponent {
  private readonly formBuilder = inject(FormBuilder);

  readonly tripOptions = reservationTripOptions;
  readonly routeOptions = [...new Set(this.tripOptions.map((item) => item.route))];
  readonly stopOptions = [...new Set(this.tripOptions.map((item) => item.stop))];
  readonly scheduleOptions = [...new Set(this.tripOptions.map((item) => item.schedule))];
  readonly recentActivity = reservationRecentActivity;
  readonly seats = seatPlanTemplate;
  readonly seatRows: Array<Array<string | null>> = [
    ['01', '02', null, '03'],
    ['04', '05', null, '06'],
    ['07', '08', null, '09'],
    ['10', '11', null, '12'],
    ['13', '14', '15', '16']
  ];

  readonly form = this.formBuilder.nonNullable.group({
    route: [this.tripOptions[0].route, [Validators.required]],
    stop: [this.tripOptions[0].stop, [Validators.required]],
    date: [this.tripOptions[0].date, [Validators.required]],
    schedule: [this.tripOptions[0].schedule, [Validators.required]],
    passenger: ['', [Validators.required]],
    phone: ['', [Validators.required]]
  });

  readonly formValue = toSignal(this.form.valueChanges.pipe(startWith(this.form.getRawValue())), {
    initialValue: this.form.getRawValue()
  });

  readonly selectedSeat = signal('08');

  readonly selectedTrip = computed(() => {
    const value = this.formValue();

    return (
      this.tripOptions.find(
        (item) =>
          item.route === value.route &&
          item.date === value.date &&
          item.schedule === value.schedule
      ) ?? this.tripOptions[0]
    );
  });

  readonly priceLabel = computed(() => `${this.selectedTrip().price.toLocaleString('fr-FR')} FC`);
  readonly summaryChips = computed<SubtopbarChip[]>(() => [
    { icon: 'route', label: this.selectedTrip().route, tone: 'primary' },
    { icon: 'event_available', label: `${this.selectedTrip().remainingSeats} places`, tone: 'success' },
    { icon: 'sell', label: this.priceLabel(), tone: 'warning' }
  ]);

  seatStatus(seatNumber: string): 'free' | 'reserved' | 'paid' {
    return this.seats.find((seat) => seat.number === seatNumber)?.status ?? 'free';
  }

  seatClasses(seatNumber: string): string {
    const status = this.seatStatus(seatNumber);
    const isSelected = this.selectedSeat() === seatNumber;

    if (status === 'paid') {
      return 'cursor-not-allowed border-emerald-500 bg-emerald-500 text-white';
    }

    if (status === 'reserved') {
      return 'cursor-not-allowed border-amber-400 bg-amber-400 text-slate-900';
    }

    if (isSelected) {
      return 'border-blue-600 bg-blue-600 text-white';
    }

    return 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50';
  }
}
