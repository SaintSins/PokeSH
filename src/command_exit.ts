import { exit } from 'node:process'
import type { CLICommand } from './command.js';

export function commandExit(commands: Record<string, CLICommand>): void {
    console.log("\nClosing the PokeSH... Goodbye!");
    exit(0);
}