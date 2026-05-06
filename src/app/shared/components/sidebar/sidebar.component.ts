import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { NavigationItem } from '../../theme/kashala-theme';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="flex h-full flex-col border-r border-slate-200 bg-white text-slate-900">
      <div class="border-b border-slate-200 px-4 py-5">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
            <span class="material-symbols-outlined">apps</span>
          </div>
          <div>
            <p class="text-base font-semibold tracking-tight">{{ brand }}</p>
            <p class="mt-1 text-[11px] uppercase tracking-[0.18em] text-slate-500">{{ subtitle }}</p>
          </div>
        </div>
      </div>

      <nav class="flex-1 space-y-1 p-3">
        @for (item of items; track item.label) {
          @if (item.children?.length) {
            <div class="rounded-lg border border-slate-200 bg-slate-50 p-2">
              <div class="flex items-center gap-3 px-2 py-2 text-sm font-semibold" [class.text-blue-700]="isItemActive(item)" [class.text-slate-700]="!isItemActive(item)">
                <span class="material-symbols-outlined text-[20px]">{{ item.icon }}</span>
                <span>{{ item.label }}</span>
              </div>

              <div class="mt-1 space-y-1 pl-3">
                @for (child of item.children; track child.label) {
                  <a
                    [routerLink]="child.path || '/'"
                    routerLinkActive="bg-blue-50 text-blue-700"
                    (click)="itemSelected.emit()"
                    class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-slate-900"
                  >
                    <span class="material-symbols-outlined text-[18px]">{{ child.icon }}</span>
                    <span>{{ child.label }}</span>
                  </a>
                }
              </div>
            </div>
          } @else {
            <a
              [routerLink]="item.path || '/'"
              routerLinkActive="bg-blue-50 text-blue-700"
              [routerLinkActiveOptions]="{ exact: item.path === '/dashboard/admin' }"
              (click)="itemSelected.emit()"
              class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              <span class="material-symbols-outlined text-[20px]">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </a>
          }
        }
      </nav>

      <div class="border-t border-slate-200 px-4 py-4">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-700">KT</div>
          <div>
            <p class="text-sm font-semibold">{{ footerTitle }}</p>
            <p class="text-[11px] uppercase tracking-[0.08em] text-slate-500">{{ footerSubtitle }}</p>
          </div>
        </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  private readonly router = inject(Router);

  @Input({ required: true }) items!: NavigationItem[];
  @Input() brand = 'KASHALA Trans';
  @Input() subtitle = 'Gestion transport';
  @Input() footerTitle = 'Admin Console';
  @Input() footerSubtitle = 'v4.2.0 stable';
  @Output() readonly itemSelected = new EventEmitter<void>();

  isItemActive(item: NavigationItem): boolean {
    if (item.path) {
      return this.router.url === item.path || this.router.url.startsWith(`${item.path}/`);
    }

    return item.children?.some((child) => this.isItemActive(child)) ?? false;
  }
}
