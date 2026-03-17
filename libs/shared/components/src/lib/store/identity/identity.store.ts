import { signalStore, withState } from '@ngrx/signals';

const INITIAL_STATE = {
  user: null,
  token: null,
  isLoaded: false,
};

export const IdentityStore = signalStore(
  { providedIn: 'root' },

  withState(INITIAL_STATE)
);
