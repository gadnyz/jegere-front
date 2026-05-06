import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-bus-occupancy-report-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Reports"
      title="Occupation par bus"
      description="Rapport prévu pour comparer le remplissage réel de la flotte."
      [highlights]="highlights"
    />
  `
})
export class BusOccupancyReportPageComponent {
  readonly highlights = [
    { label: 'Taux moyen', value: '78%' },
    { label: 'Bus leader', value: 'BUS-014' },
    { label: 'Source', value: 'Bus occupancy API' }
  ];
}
