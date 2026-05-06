import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-customer-form-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Customers"
      title="Fiche client"
      description="Point d’extension pour créer ou mettre à jour un client via CustomerApiService."
      [highlights]="highlights"
    />
  `
})
export class CustomerFormPageComponent {
  readonly highlights = [
    { label: 'Champs', value: 'Nom • Téléphone • Email' },
    { label: 'Mode', value: 'Create / Update' },
    { label: 'Sortie', value: 'Customer payload' }
  ];
}
