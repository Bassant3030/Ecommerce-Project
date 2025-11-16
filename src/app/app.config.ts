import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';  
import { authInterceptor } from './interceptor/auth.interceptor';
import { SearchPipe } from './pipes/search.pipe';
import { SliceTitlePipe } from './pipes/slice-title.pipe';
import { AddEGPSkipTestsPipe } from './pipes/add-egp.pipe';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]), withFetch()), 
    SearchPipe,
    SliceTitlePipe,
    AddEGPSkipTestsPipe
  ]
};
