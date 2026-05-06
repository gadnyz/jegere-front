import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { NavigationItem } from '../../theme/kashala-theme';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div class="mx-auto flex h-12 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-3">
          <button type="button" class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" (click)="menuToggle.emit()">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <span class="material-symbols-outlined text-blue-600">apps</span>
          <p class="text-sm font-semibold text-slate-950">{{ brand }}</p>

          <nav class="ml-4 hidden items-center lg:flex">
            @for (item of items; track item.label) {
              @if (item.children?.length) {
                <div class="group relative flex h-12 items-stretch">
                  <button
                    type="button"
                    class="flex h-12 items-center gap-1 border-b-2 px-3 text-sm font-medium transition"
                    [class.border-blue-600]="isItemActive(item)"
                    [class.text-blue-600]="isItemActive(item)"
                    [class.border-transparent]="!isItemActive(item)"
                    [class.text-slate-500]="!isItemActive(item)"
                  >
                    {{ item.label }}
                    <span class="material-symbols-outlined text-[16px]">expand_more</span>
                  </button>

                  <div class="invisible absolute left-0 top-full z-50 mt-2 min-w-[220px] rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-panel transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    @for (child of item.children; track child.label) {
                      <a
                        [routerLink]="child.path || '/'"
                        routerLinkActive="bg-blue-50 text-blue-600"
                        class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                      >
                        <span class="material-symbols-outlined text-[18px]">{{ child.icon }}</span>
                        {{ child.label }}
                      </a>
                    }
                  </div>
                </div>
              } @else {
                <a
                  [routerLink]="item.path || '/'"
                  routerLinkActive="border-blue-600 text-blue-600"
                  [routerLinkActiveOptions]="{ exact: item.path === '/dashboard/admin' }"
                  class="flex h-12 items-center border-b-2 border-transparent px-3 text-sm font-medium text-slate-500 transition hover:text-slate-900"
                >
                  {{ item.label }}
                </a>
              }
            }
          </nav>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
          <div class="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 md:flex">
            <span class="material-symbols-outlined text-[16px]">location_on</span>
            <span>{{ siteLabel }}</span>
          </div>
          <div class="hidden min-w-[240px] max-w-sm items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 xl:flex">
            <span class="material-symbols-outlined text-[18px] text-slate-400">search</span>
            <input class="w-full border-none bg-transparent text-sm text-slate-700 outline-none" [placeholder]="searchPlaceholder" />
          </div>
          <button type="button" class="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <span class="material-symbols-outlined">notifications</span>
          </button>
          <button type="button" class="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <span class="material-symbols-outlined">settings</span>
          </button>
          <div class="hidden h-6 w-px bg-slate-200 sm:block"></div>
          <div class="hidden items-center gap-2 sm:flex">
            <div class="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-700">KT</div>
            <span class="text-sm font-medium text-slate-700">Admin</span>
          </div>
        </div>
      </div>
    </header>
  `
})
export class TopbarComponent {
  private readonly router = inject(Router);

  @Input({ required: true }) items: NavigationItem[] = [];
  @Input() brand = 'KASHALA Trans';
  @Input() searchPlaceholder = 'Rechercher un bus, trajet ou billet...';
  @Input() siteLabel = 'Site: Lubumbashi';
  @Output() readonly menuToggle = new EventEmitter<void>();

  isItemActive(item: NavigationItem): boolean {
    if (item.path) {
      return this.router.url === item.path || this.router.url.startsWith(`${item.path}/`);
    }

    return item.children?.some((child) => this.isItemActive(child)) ?? false;
  }
}
