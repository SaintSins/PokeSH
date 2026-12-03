import { type State } from "./state.js";

export async function commandInspect (state: State, ...args: string[]) : Promise<void> {
    if (args.length !== 1) {
        throw new Error("\nYou must provide a Pokemon name.\n");
    }
    const pokemonName = args[0].toLowerCase();
    const pokemon = state.pokemonCollection[pokemonName];
    if (!pokemon) {
        throw new Error ("\nYou have not caught that Pokemon.\n");
    }
    console.log(
        `\nName: ${pokemon.name[0].toUpperCase() + pokemon.name.slice(1)}\nHeight: ${pokemon.height}\nWeight: ${pokemon.weight}`
    )
    console.log("Stats:");
    for (const stat of pokemon.stats) {
        console.log(` -${stat.stat.name}: ${stat.base_stat}`)
    };
    console.log("Types:");
    for (const typeInfo of pokemon.types){
        console.log(` -${typeInfo.type.name}`);
    };
    console.log("");
}

