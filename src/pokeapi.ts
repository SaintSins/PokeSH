import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(cacheInterval: number) {
    this.#cache = new Cache(cacheInterval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;
    const notFoundMsg = "\nLocation area pages not found.\n";
    return this.#getJSON<ShallowLocations>(url,notFoundMsg);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const notFoundMsg = `\nLocation area ${locationName} not found.\n`
    return this.#getJSON<Location>(url,notFoundMsg);
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const notFoundMsg = `\n${pokemonName[0].toUpperCase() + pokemonName.slice(1)} not found.\n`;
    return this.#getJSON<Pokemon>(url,notFoundMsg);
  }

  async #getJSON<T>(url: string, notFoundMsg: string): Promise<T> {
    const cached = this.#cache.get<T>(url);
    if (cached) {
      return cached;
    }
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error (notFoundMsg);
      }
      const statusDetail = response.statusText ? `${response.statusText}` : "";
      throw new Error (`\nRequest failed (${response.status}${statusDetail})\n`);
    }
    const data: T = await response.json();
    this.#cache.add(url, data);
    return data;
  }

  closeCache(): void {
    this.#cache.stopReapLoop();
  }

}

export type ShallowLocations = {
  count: number,
  next: string | null,
  previous: string | null,
  results: { name: string, url: string } []
};

export type Location = {
  name: string,
  pokemon_encounters: { pokemon: { name: string, url: string } }[]
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: { 
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};