import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-site-list-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Sites"
      title="Référentiel des sites"
      description="Gestion des gares, hubs et points de départ. La page sert de point d’ancrage au domaine sites."
      [highlights]="highlights"
    />
  `
})
export class SiteListPageComponent {
  readonly highlights = [
    { label: 'Sites actifs', value: '12' },
    { label: 'Villes couvertes', value: '8' },
    { label: 'Synchronisation', value: 'API centralisée' }
  ];
}
