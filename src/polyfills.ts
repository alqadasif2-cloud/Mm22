// Lightweight runtime polyfills for older Android WebViews & iOS Safari browsers
(function applyLegacyPolyfills() {
  if (typeof globalThis === 'undefined') {
    var globalObj: Record<string, unknown> =
      typeof window !== 'undefined'
        ? (window as unknown as Record<string, unknown>)
        : typeof self !== 'undefined'
        ? (self as unknown as Record<string, unknown>)
        : {};
    globalObj.globalThis = globalObj;
  }

  if (typeof Promise !== 'undefined' && typeof Promise.allSettled !== 'function') {
    Promise.allSettled = function <T extends readonly unknown[] | []>(values: T) {
      return Promise.all(
        Array.from(values as Iterable<unknown>).map((p) =>
          Promise.resolve(p).then(
            (value) => ({ status: 'fulfilled' as const, value }),
            (reason) => ({ status: 'rejected' as const, reason })
          )
        )
      ) as Promise<{ -readonly [P in keyof T]: PromiseSettledResult<Awaited<T[P]>> }>;
    };
  }

  if (typeof Object.fromEntries !== 'function') {
    Object.fromEntries = function (entries: Iterable<readonly [PropertyKey, unknown]>) {
      const obj: Record<PropertyKey, unknown> = {};
      for (const [key, val] of entries) {
        obj[key] = val;
      }
      return obj;
    } as typeof Object.fromEntries;
  }

  if (typeof String.prototype.replaceAll !== 'function') {
    // eslint-disable-next-line no-extend-native
    String.prototype.replaceAll = function (
      search: string | RegExp,
      replacement: string | ((substring: string, ...args: unknown[]) => string)
    ) {
      if (search instanceof RegExp) {
        if (!search.global) {
          throw new TypeError('replaceAll must be called with a global RegExp');
        }
        return this.replace(search, replacement as string);
      }
      return this.split(search).join(
        typeof replacement === 'function' ? replacement(search) : replacement
      );
    };
  }

  if (typeof Array.prototype.at !== 'function') {
    // eslint-disable-next-line no-extend-native
    Array.prototype.at = function (index: number) {
      const len = this.length;
      const n = Math.trunc(index) || 0;
      const k = n >= 0 ? n : len + n;
      if (k < 0 || k >= len) return undefined;
      return this[k];
    };
  }

  if (typeof Math.hypot !== 'function') {
    Math.hypot = function (...args: number[]) {
      let y = 0;
      for (let i = 0; i < args.length; i++) {
        if (args[i] === Infinity || args[i] === -Infinity) return Infinity;
        y += args[i] * args[i];
      }
      return Math.sqrt(y);
    };
  }
})();
