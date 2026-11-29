import type { State } from "./state.js";

export async function commandExplore (state: State, ...args: string[]) : Promise<void> {
    if (!args[0]) {
        throw new Error ("\nYou must provide a location name.\n");
    }
    const locationName = args[0].toLowerCase();
    const data = await state.pokeapi.fetchLocation(locationName);
    console.log(`\nExploring ${locationName}...\n`);
    console.log("Found Pokemon:\n");
    for (const enc of data.pokemon_encounters) {
        console.log(` - ${enc.pokemon.name}`);
    }
    console.log("");
}