import type { State } from "./state.ts";

export async function commandPokedex(state: State) {
  console.log(`Your Pokedex:`);
  const pokedex = state.pokedex;
  for (const [name] of pokedex) {
    console.log(`- ${name}`);
  }
}
