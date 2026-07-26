import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component'; // Ensure "AppComponent" is imported here

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
