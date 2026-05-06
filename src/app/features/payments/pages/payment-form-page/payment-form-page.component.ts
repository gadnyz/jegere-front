import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-payment-form-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Payments"
      title="Enregistrement de paiement"
      description="Page prévue pour la saisie ou la régularisation d’un règlement."
      [highlights]="highlights"
    />
  `
})
export class PaymentFormPageComponent {
  readonly highlights = [
    { label: 'Méthodes', value: 'Cash • Card • Mobile Money' },
    { label: 'Référence', value: 'Reservation liée' },
    { label: 'Service', value: 'PaymentApiService' }
  ];
}
