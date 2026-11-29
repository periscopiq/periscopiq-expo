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
});
const analytics = createExpoAnalytics(native);
native.observeAppState(AppState);

analytics.view("home");
```

When the host app builds the React Native client without an explicit `locale`, the RN SDK
defaults to the device locale: language plus region when the OS provides an alpha-2 region.

The adapter has no native module, and the optional `@periscopiq/expo/app.plugin` config plugin
is a no-op. The SDK uses no durable storage; events are kept in memory only, and the app persists
any opt-out preference. Never send personal data or identifiers in event names or params.

## Store-label contribution (draft; pending legal review)

This describes **this SDK's contribution only** and is a **draft pending legal review**; the host
app must assess its complete data practices. Apple: **Product Interaction** (and **Diagnostics**
only when enabled), **Not Linked to You**, and **Not used for tracking**; no device, advertising, or
vendor identifiers are read or sent. Google Play: **App activity → App interactions** (and
**Diagnostics** only when enabled), collected and not shared, with no identifiers. Do not interpret
this as “Data Not Collected.”

- [Apple privacy labels](https://docs.periscopiq.com/privacy/privacy-labels/)
- [Google Play data safety](https://docs.periscopiq.com/privacy/google-play-data-safety/)

## Development

```sh
npm install
npm test   # builds, then runs node:test smoke tests
```

## Licence

MIT, see [LICENSE](LICENSE).
