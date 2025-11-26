import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';


//login
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authHttpInterceptor } from './app/core/auth.interceptor';
import { routes } from './app/app.routes';



// bootstrapApplication(App, appConfig)
//   .catch((err) => console.error(err));


  
bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authHttpInterceptor]))
  ]
}).catch(err => console.error(err));