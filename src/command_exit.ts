import { exit } from 'node:process';
import type { State } from './state.js';

export function commandExit(state: State): void {
    console.log("\nClosing the PokeSH... Goodbye!");
    state.readline.close();
    state.pokeapi.closeCache();
    exit(0);
}