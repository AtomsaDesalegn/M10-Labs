import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Enrollment } from '../models/enrollment.model';

export interface EnrollmentResponseDto {
  id: number;
  courseId: number;
  studentId: number;
  enrolledAt: string;
  grade?: number;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:5238/api/v1';

  getAll(courseId: number = 1): Observable<Enrollment[]> {
    return this.http.get<any[]>(`${this.baseUrl}/courses/${courseId}/enrollments`).pipe(
      map(items => items.map(item => ({
        id: String(item.id),
        studentId: item.studentId,
        studentName: item.studentName || `Student ${item.studentId}`,
        courseId: item.courseId,
        courseName: item.courseName || `Course ${item.courseId}`,
        status: item.status === 1 || item.status === 'Approved' ? 'Approved' : 'Pending',
        enrolledAt: item.enrolledAt
      } as Enrollment)))
    );
  }

  approve(id: string, courseId: number = 1): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/courses/${courseId}/enrollments/${id}/status`,
      1 // 1 = Approved status enum
    );
  }
}