import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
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

  // Updated to hit: /api/v1/courses/{courseId}/enrollments
  getAll(courseId: number = 1): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.baseUrl}/courses/${courseId}/enrollments`);
  }

  // Updated to match backend PATCH route: /api/v1/courses/{courseId}/enrollments/{id}/status
  approve(id: string, courseId: number = 1): Observable<EnrollmentResponseDto> {
    return this.updateStatus(courseId, Number(id), 1); // 1 = Approved status enum
  }

  updateStatus(courseId: number, id: number, status: number): Observable<EnrollmentResponseDto> {
    return this.http.patch<EnrollmentResponseDto>(
      `${this.baseUrl}/courses/${courseId}/enrollments/${id}/status`,
      status
    );
  }
}