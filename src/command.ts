import { commandExplore } from "./command._explore.ts";
import { commandCatch } from "./command_catch.ts";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMapForwards } from "./command_map.ts";
import { commandMapBackwards } from "./command_mapb.ts";
import { commandInspect } from "./command_inspect.ts";
import type { CLICommand } from "./state.js";
import { commandPokedex } from "./command_pokedex.ts";

export type Commands = Record<string, CLICommand>;

export function getCommands(): Commands {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Show the help text",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Fetch the next page of locations",
      callback: commandMapForwards,
    },
    mapb: {
      name: "mapb",
      description: "Fetch the previous page of locations",
      callback: commandMapBackwards,
    },
    explore: {
      name: "explore",
      description: "Fetch the pokemon in a location",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inpsect a pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Show the users pokedex",
      callback: commandPokedex,
    },
  };
}
