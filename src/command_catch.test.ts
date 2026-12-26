import { afterEach, expect, test, vi } from "vitest";
import { commandCatch } from "./command_catch.ts";

function makeState() {
  const pikachu = { name: "pikachu", base_experience: 100 };
  return {
    pokeAPI: { fetchPokemon: async () => pikachu },
    addPokemon: vi.fn(),
  } as any;
}

afterEach(() => {
  vi.restoreAllMocks();
});

test("a low roll catches the pokemon", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0);
  const state = makeState();

  await commandCatch(state, "pikachu");

  expect(state.addPokemon).toHaveBeenCalledWith(
    expect.objectContaining({ name: "pikachu" }),
  );
});

test("a high roll lets the pokemon escape", async () => {
  vi.spyOn(Math, "random").mockReturnValue(0.99);
  const state = makeState();

  await commandCatch(state, "pikachu");

  expect(state.addPokemon).not.toHaveBeenCalled();
});
