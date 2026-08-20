import { Component, effect, inject, viewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

import { Enrollment } from '../../models/enrollment.model';
import { EnrollmentStore } from '../../store/enrollment.store';

@Component({
  selector: 'tms-enrollment-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatSortModule],
  templateUrl: './enrollment-list.html',
  styleUrl: './enrollment-list.scss',
})
export class EnrollmentListComponent {
  readonly store = inject(EnrollmentStore);

  readonly displayedColumns: string[] = ['studentName', 'courseName', 'status', 'actions'];

  // MatTableDataSource bridges store data into Material's rendering pipeline
  readonly dataSource = new MatTableDataSource<Enrollment>();

  // Signal-based viewChild queries
  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);

  constructor() {
    // Load enrollments on component creation
    this.store.loadEnrollments();

    // Effect 1: Sync store entities with the table data source whenever they update
    effect(() => {
      this.dataSource.data = this.store.entities();
    });

    // Effect 2: Wire paginator and sort controls once Angular resolves the template queries
    effect(() => {
      this.dataSource.paginator = this.paginator();
      this.dataSource.sort = this.sort();
    });
  }

  onApprove(id: string): void {
    this.store.approveEnrollment(id);
  }
}