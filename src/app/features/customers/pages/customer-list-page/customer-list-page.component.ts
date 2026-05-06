import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-customer-list-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Customers"
      title="Base clients"
      description="Référentiel des voyageurs, coordonnées et historique de relation."
      [highlights]="highlights"
    />
  `
})
export class CustomerListPageComponent {
  readonly highlights = [
    { label: 'Clients actifs', value: '1,284' },
    { label: 'Nouveaux ce mois', value: '142' },
    { label: 'Canal principal', value: 'Guichet' }
  ];
}
