// Bootstrap 6 ships its JS as an ES module, so it must be imported here
// (the old angular.json "scripts" entry loads it as a classic script and fails).
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
