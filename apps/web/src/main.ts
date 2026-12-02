// Bootstrap 6 ships its JS as an ES module, so it must be imported here
// (the old angular.json "scripts" entry loads it as a classic script and fails).
// This registers the data-API (data-bs-toggle="..."). The components in
// app/components/ui lazily `import('bootstrap')` the same module instance.
import 'bootstrap';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
