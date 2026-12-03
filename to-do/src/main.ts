import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// here we bootstrap the application by calling the bootstrapApplication function and passing in the root component and the application configuration
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
