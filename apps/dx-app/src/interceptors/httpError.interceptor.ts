import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError, from, of, mergeMap } from 'rxjs';

import { IdentityStore, Error4001, Error4002 } from '@shared/components';

const URL_PATTERNS = {
  PASSWORD_CHANGE: ['/Password/Auth/ChangePassword', '/ChangePassword'],
  VERIFY_USER: ['/Auth/VerifyUser', '/VerifyUser'],
  ASSETS: '/assets/',
  SVG_FILES: '.svg',
} as const;

const shouldSkipErrorInterception = (request: any): boolean => {
  const isAssetRequest =
    request.url.includes(URL_PATTERNS.ASSETS) ||
    request.url.endsWith(URL_PATTERNS.SVG_FILES);

  return isAssetRequest || request.method === 'OPTIONS';
};

const isSuspiciousActivityError = (errorCode: string): boolean => {
  return errorCode === Error4001 || errorCode === Error4002;
};

const handleSuspiciousError = (errorContext: ErrorContext) => {
  const errorCode = errorContext.errorResponse.error?.error?.code;

  if (!isSuspiciousActivityError(errorCode)) {
    return of(false);
  }

  return of(true);
};

const processErrorWithHandlers = (context: ErrorContext) => {
  return handleSuspiciousError(context).pipe(
    mergeMap((handled) => {
      if (handled) {
        return of(void 0);
      }

      // Add more error handlers here as needed

      return of(void 0);
    })
  );
};

type ErrorContext = {
  errorResponse: any;
  request: any;
  router: Router;
  identity: InstanceType<typeof IdentityStore>;
};

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  if (shouldSkipErrorInterception(req)) {
    return next(req);
  }

  const identity = inject(IdentityStore);
  const router = inject(Router);

  return next(req).pipe(
    catchError((errorResponse: any) => {
      const context: ErrorContext = {
        errorResponse,
        request: req,
        router,
        identity,
      };

      return processErrorWithHandlers(context).pipe(
        mergeMap(() => throwError(() => errorResponse as HttpEvent<unknown>))
      );
    })
  );
};
