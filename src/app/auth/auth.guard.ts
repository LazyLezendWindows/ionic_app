import { inject } from '@angular/core';
import { CanMatchFn, Router, UrlTree } from '@angular/router';

import { AuthService } from './auth.service';

export const authGuard: CanMatchFn = async (): Promise<boolean | UrlTree> => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const authenticated = await auth.authReady();
  return authenticated ? true : router.createUrlTree(['/login']);
};

export const publicOnlyGuard: CanMatchFn = async (): Promise<boolean | UrlTree> => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const authenticated = await auth.authReady();
  return authenticated ? router.createUrlTree(['/browse']) : true;
};
