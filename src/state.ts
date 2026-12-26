import { createInterface, type Interface } from "readline";
import { getCommands, type Commands } from "./command.js";
import { PokeAPI, type Pokemon } from "./pokeapi.ts";

export type State = {
  commands: Commands;
  readline: Interface;
  pokeAPI: PokeAPI;
  nextLocationsURL: string;
  prevLocationsURL: string;
  pokedex: Map<string, Pokemon>;
  addPokemon: (pokemon: Pokemon) => void;
  getPokemon: (name: string) => Pokemon | undefined;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(cacheInterval: number): State {
  const commands = getCommands();
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  const pokeAPI = new PokeAPI(cacheInterval);
  return {
    commands,
    readline: rl,
    pokeAPI,
    nextLocationsURL: "",
    prevLocationsURL: "",
    pokedex: new Map(),
    addPokemon(pokemon: Pokemon) {
      this.pokedex.set(pokemon.name, pokemon);
    },
    getPokemon(name: string): Pokemon | undefined {
      return this.pokedex.get(name);
    },
  };
}
