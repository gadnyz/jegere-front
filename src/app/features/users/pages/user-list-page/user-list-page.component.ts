import { CommonModule } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';

import { User } from '../../../../core/models/user.model';
import { UserApiService } from '../../../../core/services/user-api.service';
import { AppModalComponent } from '../../../../shared/components/app-modal/app-modal.component';
import { DataTableComponent } from '../../../../shared/components/data-table/data-table.component';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner.component';
import { SubtopbarChip, SubtopbarComponent } from '../../../../shared/components/subtopbar/subtopbar.component';
import { DataTableAction, DataTableColumn } from '../../../../shared/theme/kashala-theme';
import { mockUsers, userRoleOptions } from '../../../../shared/theme/kashala-redesign-data';

@Component({
  selector: 'app-user-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    DataTableComponent,
    AppModalComponent,
    LoadingSpinnerComponent,
    SubtopbarComponent
  ],
  template: `
    <section class="k-page-shell">
      <app-subtopbar
        icon="group"
        eyebrow="Administration"
        title="Utilisateurs"
        description="CRUD des comptes operateurs, managers, chauffeurs et administrateurs."
        [chips]="summaryChips()"
        [hasProjectedTools]="true"
        [hasProjectedActions]="true"
      >
        <div subtopbar-tools class="k-subtopbar-field w-full sm:w-auto lg:min-w-[240px]">
          <span class="material-symbols-outlined">search</span>
          <input [value]="search()" (input)="search.set(getInputValue($event))" placeholder="Nom, email ou telephone" />
        </div>

        <label subtopbar-tools class="k-subtopbar-field w-full sm:w-auto">
          <span class="material-symbols-outlined">badge</span>
          <select [value]="roleFilter()" (change)="roleFilter.set(getRoleValue($event))">
            <option value="all">Tous les roles</option>
            @for (role of roles; track role) {
              <option [value]="role">{{ role }}</option>
            }
          </select>
        </label>

        <label subtopbar-tools class="k-subtopbar-field w-full sm:w-auto">
          <span class="material-symbols-outlined">toggle_on</span>
          <select [value]="statusFilter()" (change)="statusFilter.set(getStatusValue($event))">
            <option value="all">Tous</option>
            <option value="active">Actifs</option>
            <option value="inactive">Inactifs</option>
          </select>
        </label>

        <a
          subtopbar-actions
          routerLink="/users/new"
          class="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span class="material-symbols-outlined text-[18px]">person_add</span>
          Nouvel utilisateur
        </a>
      </app-subtopbar>

      <section class="k-card p-4 sm:p-5">
        @if (loading()) {
          <app-loading-spinner label="Chargement des utilisateurs..." />
        } @else {
          <app-data-table [columns]="columns" [rows]="tableRows()" [actions]="actions" (actionSelected)="handleAction($event)" />
        }
      </section>

      <app-modal [open]="deleteCandidate() !== null" title="Supprimer cet utilisateur" (close)="deleteCandidate.set(null)">
        <div class="space-y-4">
          <p class="text-sm text-slate-600">
            Confirmer la suppression de <span class="font-semibold text-slate-900">{{ deleteCandidateName() }}</span>.
          </p>
          <div class="flex justify-end gap-2">
            <button type="button" class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" (click)="deleteCandidate.set(null)">
              Annuler
            </button>
            <button type="button" class="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700" (click)="confirmDelete()">
              Supprimer
            </button>
          </div>
        </div>
      </app-modal>
    </section>
  `
})
export class UserListPageComponent {
  private readonly userApi = inject(UserApiService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(true);
  readonly users = signal<User[]>([]);
  readonly search = signal('');
  readonly roleFilter = signal<'all' | User['role']>('all');
  readonly statusFilter = signal<'all' | 'active' | 'inactive'>('all');
  readonly deleteCandidate = signal<User | null>(null);

  readonly roles = userRoleOptions;
  readonly columns: DataTableColumn[] = [
    { key: 'name', label: 'Utilisateur', type: 'avatar' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Telephone' },
    { key: 'role', label: 'Role', type: 'code' },
    { key: 'status', label: 'Statut', type: 'badge' }
  ];
  readonly actions: DataTableAction[] = [
    { key: 'edit', label: 'Modifier', icon: 'edit' },
    { key: 'delete', label: 'Supprimer', icon: 'delete', tone: 'danger' }
  ];

  readonly filteredUsers = computed(() => {
    const term = this.search().trim().toLowerCase();

    return this.users().filter((user) => {
      const matchesTerm =
        !term ||
        `${user.firstName} ${user.lastName}`.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        (user.phone ?? '').toLowerCase().includes(term);
      const matchesRole = this.roleFilter() === 'all' || user.role === this.roleFilter();
      const status = user.active ? 'active' : 'inactive';
      const matchesStatus = this.statusFilter() === 'all' || status === this.statusFilter();
      return matchesTerm && matchesRole && matchesStatus;
    });
  });

  readonly tableRows = computed(() =>
    this.filteredUsers().map((user) => ({
      rawId: `${user.id}`,
      name: `${user.firstName} ${user.lastName}`,
      nameInitials: `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`,
      email: user.email,
      phone: user.phone ?? '-',
      role: user.role,
      status: user.active ? 'active' : 'inactive'
    }))
  );

  readonly summaryChips = computed<SubtopbarChip[]>(() => {
    const users = this.users();
    const active = users.filter((user) => user.active).length;
    const admins = users.filter((user) => user.role === 'ADMIN').length;
    const agents = users.filter((user) => user.role === 'AGENT').length;

    return [
      { icon: 'verified_user', label: `${active} actifs`, tone: 'success' },
      { icon: 'shield_person', label: `${admins} admins`, tone: 'primary' },
      { icon: 'support_agent', label: `${agents} agents`, tone: 'warning' },
      { icon: 'badge', label: `${this.roles.length} roles`, tone: 'default' }
    ];
  });

  readonly deleteCandidateName = computed(() =>
    this.deleteCandidate() ? `${this.deleteCandidate()!.firstName} ${this.deleteCandidate()!.lastName}` : ''
  );

  constructor() {
    this.loadUsers();
  }

  handleAction(event: { action: string; row: Record<string, string> }): void {
    const userId = Number(event.row['rawId']);
    const user = this.users().find((item) => item.id === userId);

    if (!user) {
      return;
    }

    if (event.action === 'edit') {
      void this.router.navigate(['/users', userId, 'edit']);
      return;
    }

    this.deleteCandidate.set(user);
  }

  confirmDelete(): void {
    const candidate = this.deleteCandidate();

    if (!candidate) {
      return;
    }

    this.userApi
      .remove(candidate.id)
      .pipe(
        catchError(() => of({ success: true, message: 'fallback', data: undefined })),
        finalize(() => this.deleteCandidate.set(null)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.users.update((items) => items.filter((user) => user.id !== candidate.id));
      });
  }

  getInputValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  getSelectValue(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }

  getRoleValue(event: Event): 'all' | User['role'] {
    return (event.target as HTMLSelectElement).value as 'all' | User['role'];
  }

  getStatusValue(event: Event): 'all' | 'active' | 'inactive' {
    return (event.target as HTMLSelectElement).value as 'all' | 'active' | 'inactive';
  }

  private loadUsers(): void {
    this.loading.set(true);

    this.userApi
      .list()
      .pipe(
        catchError(() => of({ success: true, message: 'fallback', data: mockUsers })),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((response) => {
        this.users.set(response.data);
      });
  }
}
