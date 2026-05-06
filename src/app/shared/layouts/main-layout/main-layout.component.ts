import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { TopbarComponent } from '../../components/topbar/topbar.component';
import { KASHALA_NAVIGATION } from '../../theme/kashala-theme';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, TopbarComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly navigation = KASHALA_NAVIGATION;
  readonly mobileSidebarOpen = signal(false);
  readonly showChrome = signal(true);

  constructor() {
    this.updateChromeState();
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => this.updateChromeState());
  }

  toggleSidebar(): void {
    this.mobileSidebarOpen.update((value) => !value);
  }

  closeSidebar(): void {
    this.mobileSidebarOpen.set(false);
  }

  private updateChromeState(): void {
    let snapshot = this.router.routerState.snapshot.root;

    while (snapshot.firstChild) {
      snapshot = snapshot.firstChild;
    }

    const hideChrome = snapshot.data['hideChrome'] === true;
    this.showChrome.set(!hideChrome);

    if (hideChrome) {
      this.closeSidebar();
    }
  }
}
