import * as readline from 'node:readline'
import { stdin as input, stdout as output } from 'node:process'
import type { CLICommand } from './command.js'
import { getCommands } from './commands.js'

export function cleanInput(input: string): string[] {
  const cleaned_input: string[] = input.trim().toLowerCase().split(/\s+/);
  return cleaned_input;
}

export function startREPL() {
  const rl = readline.createInterface({ input, output, prompt: "PokeSH > " });

  rl.prompt();

  rl.on("line", async (input) => {
      const words: string[] = cleanInput(input);
      if (words.length === 0) {
        rl.prompt();
        return;
      }

      const commandName = words[0];
      const commands: Record<string, CLICommand> = getCommands();
      const cmd = commands[commandName];

      if (!cmd) {
        console.log (`\nUnknown command: "${commandName}". Type "help" for a list of commands.\n`);
        rl.prompt();
        return;
      };

      try {
        cmd.callback(commands);
      } catch (e) {
      console.log(e);
      }
      
      rl.prompt();
  });
}