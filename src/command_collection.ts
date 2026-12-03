import type { State } from "./state.js";

export async function commandCollection(state: State): Promise<void> {
  const collection = Object.values(state.pokemonCollection);
  if (collection.length === 0) {
    console.log("\nYour collection is empty.\n");
    return
  }

  console.log("\nYour Pokemon collection:");
  for (const pokemon of collection) {
    console.log(`  -${pokemon.name[0].toUpperCase() + pokemon.name.slice(1)}`);
  }
  console.log("");
}