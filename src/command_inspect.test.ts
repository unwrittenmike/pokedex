import { afterEach, expect, test, vi } from "vitest";
import { commandInspect } from "./command_inspect.ts";

const pikachu = {
  name: "pikachu",
  height: 4,
  weight: 60,
  stats: [{ base_stat: 35, stat: { name: "hp" } }],
  types: [{ type: { name: "electric" } }],
};

afterEach(() => {
  vi.restoreAllMocks();
});

test("prints the details of a caught pokemon", async () => {
  const log = vi.spyOn(console, "log");
  const state = { pokedex: new Map([["pikachu", pikachu]]) } as any;

  await commandInspect(state, "pikachu");

  expect(log).toHaveBeenCalledWith("Name: pikachu");
  expect(log).toHaveBeenCalledWith("Height: 4");
  expect(log).toHaveBeenCalledWith("Weight: 60");
  expect(log).toHaveBeenCalledWith(" -hp: 35");
  expect(log).toHaveBeenCalledWith(" - electric");
});

test("says so when the pokemon has not been caught", async () => {
  const log = vi.spyOn(console, "log");
  const state = { pokedex: new Map() } as any;

  await commandInspect(state, "pikachu");

  expect(log).toHaveBeenCalledWith("you have not caught that pokemon");
});
