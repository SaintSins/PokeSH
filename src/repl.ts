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

  const commands: Record<string, CLICommand> = getCommands();

  rl.on("line", (input) => {
    if (input.length > 0) {
      const cleaned_input: string[] = cleanInput(input);
      if (cleaned_input[0] in commands) {
        const cmd = commands[cleaned_input[0]];
        cmd.callback(commands);
      } else {
        console.log("Unknown command");
      }
      rl.prompt();
    } else {
      rl.prompt();
      rl.close();
    }
  })

}