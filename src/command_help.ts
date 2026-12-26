import type { State } from "./state.js";

export async function commandHelp(state: State) {
  console.log("");
  console.log("Welcome to the Pokedex!");
  console.log("Usage:");
  console.log("");
  for (const commandName in state.commands) {
    const { name, description } = state.commands[commandName];
    console.log(`${name}: ${description}`);
  }
  console.log("");
}
