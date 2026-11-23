import type { State } from "./state.js";

export async function commandMapB (state: State) : Promise<void> {
    if (!state.prevLocationsURL) {
        console.log("\nYou're on the first page\n");
        return;
    }
    const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
    console.log("");
    for (const location of data.results) {
        console.log(location.name);
    }
    console.log("");
}