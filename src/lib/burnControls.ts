interface BurnStore {
  progress: number;
  active: boolean;
  invalidateFn: (() => void) | null;
  headlineListeners: Set<(forward: boolean) => void>;
}

const g = globalThis as unknown as { __PORTFOLIO_BURN_STORE__?: BurnStore };

const store: BurnStore = (g.__PORTFOLIO_BURN_STORE__ ??= {
  progress: 0,
  active: false,
  invalidateFn: null,
  headlineListeners: new Set(),
});

export const burnControls = {
  setProgress(p: number) {
    store.progress = p;
  },
  getProgress() {
    return store.progress;
  },
  setInvalidate(fn: (() => void) | null) {
    store.invalidateFn = fn;
  },
  invalidate() {
    store.invalidateFn?.();
  },
  setActive(a: boolean) {
    if (store.active === a) return;
    store.active = a;
    store.invalidateFn?.();
  },
  getActive() {
    return store.active;
  },
  fireHeadline(forward: boolean) {
    store.headlineListeners.forEach((listener) => listener(forward));
  },
  onHeadline(listener: (forward: boolean) => void) {
    store.headlineListeners.add(listener);
    return () => {
      store.headlineListeners.delete(listener);
    };
  },
};
