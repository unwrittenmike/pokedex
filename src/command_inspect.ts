import type { State } from "./state.ts";

export async function commandInspect(state: State, ...args: string[]) {
  const [name] = args;
  const pokemon = state.pokedex.get(name);
  if (pokemon) {
    const { name: pokemonName, height, weight, stats, types } = pokemon;
    console.log(`Name: ${pokemonName}`);
    console.log(`Height: ${height}`);
    console.log(`Weight: ${weight}`);
    console.log(`Stats:`);
    for (const item of stats) {
      console.log(` -${item.stat.name}: ${item.base_stat}`);
    }
    console.log(`Types:`);
    for (const item of types) {
      console.log(` - ${item.type.name}`);
    }
    return;
  }
  console.log(`you have not caught that pokemon`);
}
