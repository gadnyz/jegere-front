import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-site-performance-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Reports"
      title="Performance par site"
      description="Analyse des ventes et de l’occupation par gare ou site d’exploitation."
      [highlights]="highlights"
    />
  `
})
export class SitePerformancePageComponent {
  readonly highlights = [
    { label: 'Meilleur site', value: 'Kinshasa Centre' },
    { label: 'Croissance', value: '+11%' },
    { label: 'Source', value: 'Site performance API' }
  ];
}
