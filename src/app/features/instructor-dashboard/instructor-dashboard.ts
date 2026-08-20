import { Component, inject, OnInit } from '@angular/core';

import { EnrollmentStore } from '../../store/enrollment.store';
import { AnalyticsChartComponent } from '../../ui/analytics-chart/analytics-chart';
import { EnrollmentListComponent } from '../enrollment-list/enrollment-list';

@Component({
  selector: 'tms-instructor-dashboard',
  standalone: true,
  imports: [AnalyticsChartComponent, EnrollmentListComponent],
  templateUrl: './instructor-dashboard.html',
  styleUrl: './instructor-dashboard.scss',
})
export class InstructorDashboardComponent implements OnInit {
  readonly store = inject(EnrollmentStore);

  ngOnInit(): void {
    this.store.loadEnrollments();
  }
}