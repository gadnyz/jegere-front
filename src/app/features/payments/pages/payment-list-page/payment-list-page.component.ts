import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-payment-list-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Payments"
      title="Suivi des paiements"
      description="Vision consolidée des paiements, statuts d’encaissement et canaux de règlement."
      [highlights]="highlights"
    />
  `
})
export class PaymentListPageComponent {
  readonly highlights = [
    { label: 'Transactions du jour', value: '189' },
    { label: 'Montant encaissé', value: '$8,940' },
    { label: 'Échecs', value: '2' }
  ];
}
