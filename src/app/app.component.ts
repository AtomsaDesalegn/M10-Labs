import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnrollmentStore } from './store/enrollment.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  private store = inject(EnrollmentStore);
  ngOnInit(){
    this.store.loadEnrollments();
    this.store.listenForLiveUpdates();
  }
  title = 'tms-client';
}