import { Component, computed, input } from '@angular/core';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-analytics-chart',
  standalone: true,
  template: `
    <div class="chart-container">
      <h2>Enrollment Analytics</h2>
      <div class="chart-bars">
        <div class="bar approved" [style.height.px]="approvedHeight()">
          Approved
        </div>
        <div class="bar pending" [style.height.px]="pendingHeight()">
          Pending
        </div>
        <div class="bar rejected" [style.height.px]="rejectedHeight()">
          Rejected
        </div>
      </div>
      <p class="chart-summary">Total records: {{ data().length }}</p>
    </div>
  `,
  styleUrl: './analytics-chart.scss',
})
export class AnalyticsChartComponent {
  // Strongly typed required input signal
  data = input.required<Enrollment[]>();

  // computed() memoizes the result — the filter only re-runs when data() changes
  approvedHeight = computed(() => {
    const count = this.data().filter(e => e.status === 'Approved').length;
    return Math.max(20, count * 3);
  });

  pendingHeight = computed(() => {
    const count = this.data().filter(e => e.status === 'Pending').length;
    return Math.max(20, count * 3);
  });

  rejectedHeight = computed(() => {
    const count = this.data().filter(e => e.status === 'Rejected').length;
    return Math.max(20, count * 3);
  });
}