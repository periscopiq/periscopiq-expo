export type ExpoConfig = Record<string, unknown>;

export default function withPeriscopiq(config: ExpoConfig): ExpoConfig {
  return config;
}
