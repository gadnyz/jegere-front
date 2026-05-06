import { Component } from '@angular/core';

import { FeatureShellComponent } from '../../../../shared/components/feature-shell/feature-shell.component';

@Component({
  selector: 'app-sales-report-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      eyebrow="Reports"
      title="Rapport des ventes"
      description="Synthèse des ventes et revenus, prête à être branchée sur ReportApiService.sales()."
      [highlights]="highlights"
    />
  `
})
export class SalesReportPageComponent {
  readonly highlights = [
    { label: 'Période', value: 'Mensuelle' },
    { label: 'Croissance', value: '+8.4%' },
    { label: 'Source', value: 'Sales endpoint' }
  ];
}
