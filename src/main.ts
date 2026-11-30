// Entry point. Starts the app and publishes it as `window.ohb`, the
// scripting API described in docs/dev/scripting-api.md.
import { App } from './app';

declare global {
  interface Window {
    ohb?: App;
    /** Resolves with the app once it has started, or null if it could not. */
    ohbReady: Promise<App | null>;
  }
}

window.ohbReady = App.start().then((app) => {
  if (app) window.ohb = app;
  return app;
});
