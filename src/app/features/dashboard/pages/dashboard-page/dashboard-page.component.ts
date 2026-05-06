import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Dashboard"
      title="Vue d’ensemble opérationnelle"
      description="Point d’entrée du back-office pour suivre les trajets, les revenus, l’occupation et la disponibilité de la flotte."
      [highlights]="highlights"
    />
  `
})
export class DashboardPageComponent {
  readonly highlights = [
    { label: 'Trajets actifs', value: '18' },
    { label: 'Réservations du jour', value: '246' },
    { label: 'Revenu estimé', value: '$12,480' }
  ];
}
