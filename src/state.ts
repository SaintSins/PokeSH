import {createInterface, type Interface} from 'node:readline'
import { stdin as input, stdout as output } from 'node:process'
import { getCommands } from './commands.js'
import { PokeAPI, type Pokemon } from './pokeapi.js';

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void> | void;
};

export type State = {
    readline: Interface,
    commands: Record<string, CLICommand>
    pokeapi: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    pokemonCollection: Record<string, Pokemon>;
};


export function initState(): State {
    const rl = createInterface ({ input, output, prompt: "PokeSH > " });
    const cmds = getCommands();
    const pokeapi = new PokeAPI(300_000);
    return {
            readline: rl,
            commands: cmds,
            pokeapi: pokeapi,
            nextLocationsURL: null,
            prevLocationsURL: null,
            pokemonCollection: {}
        }
}