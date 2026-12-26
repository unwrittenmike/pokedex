import type { State } from "./state.ts";
export function cleanInput(input: string): string[] {
  if (!input) {
    return [];
  }

  const strings = input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((string) => string !== "");
  return strings;
}

export async function startREPL(state: State) {
  const { commands, readline: rl } = state;

  rl.prompt();
  rl.on("line", async (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const [command, param] = words;
    const commandToRun = commands[command];

    if (!commandToRun) {
      console.log(
        `Unknown command: "${command}". Type "help" for a list of commands.`,
      );
      rl.prompt();
      return;
    }

    try {
      await commandToRun.callback(state, param);
    } catch (err) {
      console.log((err as Error).message);
    }

    rl.prompt();
  });
}
