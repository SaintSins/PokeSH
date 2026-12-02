import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length !== 1) {
    throw new Error("\nYou must provide a Pokemon name.\n");
  }
  const pokemonName = args[0].toLowerCase();
  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
  console.log(`\nThrowing a Pokeball at ${pokemon.name[0].toUpperCase() + pokemon.name.slice(1)}...\n`);
  const res = Math.floor(Math.random() * pokemon.base_experience);
  if (res > 40) {
    console.log(`${pokemon.name[0].toUpperCase() + pokemon.name.slice(1)} escaped!\n`);
    return;
  }
  console.log(`${pokemon.name[0].toUpperCase() + pokemonName.slice(1)} was caught!\n`);
  state.pokemonCollection[pokemon.name] = pokemon;
}