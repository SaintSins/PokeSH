import { type State } from './state.js'

export function cleanInput(input: string): string[] {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) {
    return [];
  }
  return trimmed.split(/\s+/);
}

export function startREPL(state: State) {
  
  const rl = state.readline;

  rl.prompt();

  rl.on("line", async (input) => {
      const words: string[] = cleanInput(input);
      if (words.length === 0) {
        rl.prompt();
        return;
      }

      const commandName = words[0];
      const args = words.slice(1);
      const commands = state.commands;
      const cmd = commands[commandName];

      if (!cmd) {
        console.log (`\nUnknown command: "${commandName}". Type "help" for a list of commands.\n`);
        rl.prompt();
        return;
      };

      try {
        await cmd.callback(state, ...args);
      } catch (e) {
      console.log(`${e instanceof Error ? e.message : e}`);
      }
      
      rl.prompt();
  });
}