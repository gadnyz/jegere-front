import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-ticket-list-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Tickets"
      title="Billetterie"
      description="Suivi des tickets émis, utilisés ou annulés ainsi que leurs références."
      [highlights]="highlights"
    />
  `
})
export class TicketListPageComponent {
  readonly highlights = [
    { label: 'Tickets émis', value: '512' },
    { label: 'Utilisés', value: '443' },
    { label: 'Annulés', value: '11' }
  ];
}
