import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IdentityStore } from '@shared/components';
import { filter, firstValueFrom } from 'rxjs';
import { toObservable } from '@angular/core/rxjs-interop';

export const authResolver: ResolveFn<boolean> = async () => {
  const identityStore = inject(IdentityStore);
  try {
    const isLoaded = await firstValueFrom(
      toObservable(identityStore.isLoaded).pipe(
        filter((loaded) => loaded === true)
      )
    );

    return isLoaded;
  } catch {
    return true;
  }
};
