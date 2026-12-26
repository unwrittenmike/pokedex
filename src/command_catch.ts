import type { State } from "./state.ts";

function getRandomInt(max: number) {
  return Math.floor(Math.random() * max);
}

export async function commandCatch(state: State, ...args: string[]) {
  const [name] = args;
  console.log(`Throwing a Pokeball at ${name}...`);
  const {
    name: pokemonName,
    base_experience,
    id,
    height,
    weight,
    stats,
    types,
  } = await state.pokeAPI.fetchPokemon(name);

  const didCatch = getRandomInt(base_experience) > 40 ? false : true;

  if (didCatch) {
    console.log(`${name} was caught!`);
    state.addPokemon({
      name: pokemonName,
      id,
      base_experience,
      height,
      weight,
      stats,
      types,
    });
  } else {
    console.log(`${name} escaped!`);
  }
}
