import { Component, computed, input } from '@angular/core';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-analytics-chart',
  standalone: true,
  template: `
    <h2>Enrollment Analytics</h2>
    <p>Approved</p>
    <p>Pending</p>
    <p>Rejected</p>
    <p>Total records: {{ data().length }}</p>
  `,
  styleUrl: './analytics-chart.scss',
})
export class AnalyticsChartComponent {
  // Strongly typed required input signal
  data = input.required<Enrollment[]>();

  // computed() memoizes the result — the filter only re-runs when data() changes,
  // not on every change detection cycle.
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