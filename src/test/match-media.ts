import { vi } from "vite-plus/test";

/** A live system-theme query, with unrelated media queries defaulting to false. */
export function mockSystemTheme(initialDark = false) {
  let dark = initialDark;
  const queries: MediaQueryList[] = [];
  vi.stubGlobal("matchMedia", (media: string): MediaQueryList => {
    const target = new EventTarget();
    const query = {
      media,
      get matches() {
        return media === "(prefers-color-scheme: dark)" && dark;
      },
      onchange: null,
      addEventListener: target.addEventListener.bind(target),
      removeEventListener: target.removeEventListener.bind(target),
      dispatchEvent: target.dispatchEvent.bind(target),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    } as MediaQueryList;
    queries.push(query);
    return query;
  });
  return {
    setDark(value: boolean) {
      dark = value;
      for (const query of queries) {
        if (query.media === "(prefers-color-scheme: dark)")
          query.dispatchEvent(new Event("change"));
      }
    },
  };
}
