export type EventOptions = { ts?: number; params?: Record<string, string | number | boolean> };

export type ReactNativeAnalytics = {
  view(name: string, options?: EventOptions): void;
  feature(name: string, options?: EventOptions): void;
  event(name: string, options?: EventOptions): void;
  value(name: string, value: number, options?: EventOptions & { unit?: string }): void;
  info(name: string, value: string | boolean, options?: { ts?: number }): void;
  flush(): Promise<void>;
  optOut(): void;
  optIn(): void;
  variant(experimentKey: string, variants: readonly { name: string; weight: number }[]): string;
  close(): void;
};

export function createExpoAnalytics(client: ReactNativeAnalytics) {
  return {
    view: client.view.bind(client),
    feature: client.feature.bind(client),
    event: client.event.bind(client),
    value: client.value.bind(client),
    info: client.info.bind(client),
    flush: client.flush.bind(client),
    optOut: client.optOut.bind(client),
    optIn: client.optIn.bind(client),
    variant: client.variant.bind(client),
    close: client.close.bind(client),
  };
}
