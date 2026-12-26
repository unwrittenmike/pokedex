import { afterEach, expect, test, vi } from "vitest";
import { commandPokedex } from "./command_pokedex.ts";

afterEach(() => {
  vi.restoreAllMocks();
});

test("lists the name of every caught pokemon", async () => {
  const log = vi.spyOn(console, "log");
  const state = {
    pokedex: new Map([
      ["pikachu", {}],
      ["squirtle", {}],
    ]),
  } as any;

  await commandPokedex(state);

  expect(log).toHaveBeenCalledWith("Your Pokedex:");
  expect(log).toHaveBeenCalledWith("- pikachu");
  expect(log).toHaveBeenCalledWith("- squirtle");
});
