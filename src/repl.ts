import * as readline from 'node:readline'
import { stdin as input, stdout as output } from 'node:process';

export function cleanInput(input: string): string[] {
  const cleaned_input: string[] = input.trim().toLowerCase().split(/\s+/);
  return cleaned_input;
}

export function startREPL() {
  const rl = readline.createInterface({ input, output, prompt: "PokeSH > " });

  rl.prompt();

  rl.on("line", (input) => {
    if (input.length > 0) {
      const cleaned_input = cleanInput(input);
      console.log(`Your command was: ${cleaned_input[0]}`);
      rl.prompt();
    } else {
      rl.prompt();
      rl.close();
    }
  })

}