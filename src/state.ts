import {createInterface, type Interface} from 'node:readline'
import { stdin as input, stdout as output } from 'node:process'
import { getCommands } from './commands.js'


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export type State = {
    readline: Interface,
    commands: Record<string, CLICommand>
};

export function initState(): State {
    const rl = createInterface ({ input, output, prompt: "PokeSH > " });
    const cmds = getCommands();
    return {
            readline: rl,
            commands: cmds
        }
    }