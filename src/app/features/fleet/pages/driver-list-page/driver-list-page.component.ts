import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-driver-list-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Fleet"
      title="Gestion des chauffeurs"
      description="Suivi des profils chauffeurs, pièces, licences et affectations."
      [highlights]="highlights"
    />
  `
})
export class DriverListPageComponent {
  readonly highlights = [
    { label: 'Chauffeurs actifs', value: '41' },
    { label: 'Licences valides', value: '100%' },
    { label: 'Affectations', value: 'Temps réel' }
  ];
}
