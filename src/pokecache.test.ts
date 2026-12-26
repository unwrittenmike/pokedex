import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { Cache } from "./pokecache.ts";

const INTERVAL = 1000;

describe("PokeCache", () => {
  let cache: Cache;

  beforeEach(() => {
    vi.useFakeTimers();
    cache = new Cache(INTERVAL);
  });

  afterEach(() => {
    cache.stopReapLoop();
    vi.useRealTimers();
  });

  test("get returns the value that was added", () => {
    cache.add("key", { name: "pikachu" });
    expect(cache.get("key")).toEqual({ name: "pikachu" });
  });

  test("get returns undefined for a key that does not exist", () => {
    expect(cache.get("missing")).toBeUndefined();
  });

  test("add with an existing key replaces the value", () => {
    cache.add("key", "old");
    cache.add("key", "new");
    expect(cache.get("key")).toBe("new");
  });

  test("keeps an entry that is exactly as old as the interval", () => {
    cache.add("key", "value");
    vi.advanceTimersByTime(INTERVAL);
    expect(cache.get("key")).toBe("value");
  });

  test("reaps an entry older than the interval", () => {
    cache.add("key", "value");
    vi.advanceTimersByTime(INTERVAL * 2);
    expect(cache.get("key")).toBeUndefined();
  });

  test("reaps only the expired entries", () => {
    cache.add("old", 1);
    vi.advanceTimersByTime(INTERVAL * 1.5);
    cache.add("fresh", 2);
    vi.advanceTimersByTime(INTERVAL * 0.5);
    expect(cache.get("old")).toBeUndefined();
    expect(cache.get("fresh")).toBe(2);
  });

  test("re-adding a key resets its age", () => {
    cache.add("key", "old");
    vi.advanceTimersByTime(INTERVAL * 1.5);
    cache.add("key", "new");
    vi.advanceTimersByTime(INTERVAL * 0.5);
    expect(cache.get("key")).toBe("new");
  });

  test("stopReapLoop stops entries from being reaped", () => {
    cache.add("key", "value");
    cache.stopReapLoop();
    vi.advanceTimersByTime(INTERVAL * 5);
    expect(cache.get("key")).toBe("value");
  });
});

describe("PokeCache with real timers", () => {
  test("eventually reaps an expired entry", async () => {
    const cache = new Cache(20);
    try {
      cache.add("key", "value");
      expect(cache.get("key")).toBe("value");
      await expect
        .poll(() => cache.get("key"), { interval: 10, timeout: 1000 })
        .toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });
});
