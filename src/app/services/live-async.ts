import { Injectable, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subject } from 'rxjs';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

export interface EnrollmentStatusEvent {
  id: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

@Injectable({
  providedIn: 'root'
})
export class LiveSyncService {
  private platformId = inject(PLATFORM_ID);
  private connection: HubConnection | null = null;
  private eventsSubject = new Subject<EnrollmentStatusEvent>();

  // Expose events as an observable for stores/components
  events$ = this.eventsSubject.asObservable();

  // Connection state signal for UI status feedback
  connectionState = signal<'connected' | 'reconnecting' | 'disconnected'>('disconnected');

  connect(): void {
    // Guard against duplicate connections
    if (this.connection) return;

    // Skip during Server-Side Rendering (SSR)
    if (!isPlatformBrowser(this.platformId)) return;

    this.connection = new HubConnectionBuilder()
      .withUrl('http://localhost:5238/hubs/tms') // Use full URL or proxy path '/hubs/tms'
      .withAutomaticReconnect([0, 2000, 10000, 30000])
      .build();

    // Listen to event sent by backend ITmsHubClient
    this.connection.on(
      'ReceiveEnrollmentStatusApproved', // Match exact backend method name from ITmsHubClient
      (enrollmentId: number | string, status: string) => {
        this.eventsSubject.next({
          id: enrollmentId.toString(),
          status: status as 'Pending' | 'Approved' | 'Rejected'
        });
      }
    );

    this.connection.onreconnecting(() => this.connectionState.set('reconnecting'));
    this.connection.onreconnected(() => this.connectionState.set('connected'));
    this.connection.onclose(() => this.connectionState.set('disconnected'));

    this.connection
      .start()
      .then(() => this.connectionState.set('connected'))
      .catch(err => console.error('SignalR connection error:', err));
  }
}