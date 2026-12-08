import "@testing-library/jest-dom/vitest";

// Node 22 expose un `localStorage` global qui vaut `undefined` sans
// `--localstorage-file`, et il masque celui de jsdom. Les composants qui lisent
// le consentement GA4 (`localStorage.sd-consent`) ont donc besoin de ce repli
// mémoire pour être testables.
if (typeof window !== "undefined" && !window.localStorage) {
  const store = new Map<string, string>();
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, String(value)),
      removeItem: (key: string) => void store.delete(key),
      clear: () => store.clear(),
      key: (index: number) => Array.from(store.keys())[index] ?? null,
      get length() {
        return store.size;
      },
    },
  });
}
