# Expo adapter

Use `@periscopiq/react-native` in managed or prebuild Expo apps and wrap the configured client
with `createExpoAnalytics`. The optional `@periscopiq/expo/app.plugin` is a no-op Expo config
plugin: this SDK has no native module, permissions, build setting or durable-storage requirement,
so no native project mutation is needed. Connect `observeAppState(AppState)` on the native SDK
client for lifecycle flushes. The app owns any persisted opt-out preference; the SDK remains
Zero-ID and memory-only.
