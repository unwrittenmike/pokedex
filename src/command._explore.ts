import type { State } from "./state.ts";

export async function commandExplore(state: State, ...args: string[]) {
  const [name] = args;
  console.log(`Exploring ${name}...`);
  const location = await state.pokeAPI.fetchLocation(name);
  console.log("Found Pokemon:");
  for (const item of location.pokemon_encounters) {
    console.log(`- ${item.pokemon.name}`);
  }
}
