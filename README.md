# @periscopiq/expo

Expo adapter for the PeriscopIQ React Native SDK. PeriscopIQ is privacy-first app analytics:
Zero-ID by default (no identifier is read, stored or derived), with an optional Anonymous
Cohort mode that is enabled per app on the server. This adapter supports **Zero-ID only**.

Documentation: https://docs.periscopiq.com

## Install

Not yet published to npm, and neither is its peer dependency `@periscopiq/react-native`.
Install from source:

```sh
git clone https://github.com/periscopiq/periscopiq-expo
cd periscopiq-expo && npm install && npm run build
```

Then add the built package (and `@periscopiq/react-native`, once available) to your app.

## Usage

```ts
import { AppState, Platform } from "react-native";
import { configure } from "@periscopiq/react-native";
import { createExpoAnalytics } from "@periscopiq/expo";

const native = configure({
  appId: "app_YOUR_APP_ID",
  ingestKey: "YOUR_PUBLIC_INGEST_KEY",
  appVersion: "1.0.0",
  platform: Platform.OS === "ios" ? "ios" : "android",
  osMajor: 0,
  deviceClass: "phone",
  locale: "en-US",
});
const analytics = createExpoAnalytics(native);
native.observeAppState(AppState);

analytics.view("home");
```

The adapter has no native module, and the optional `@periscopiq/expo/app.plugin` config plugin
is a no-op. Events are kept in memory only; the app persists any opt-out preference.
Never send personal data or identifiers in event names or params.

## Development

```sh
npm install
npm test   # builds, then runs node:test smoke tests
```

## Licence

MIT, see [LICENSE](LICENSE).
