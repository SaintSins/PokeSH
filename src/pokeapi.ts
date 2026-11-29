import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(cacheInterval: number) {
    this.#cache = new Cache(cacheInterval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;
    const cached = this.#cache.get<ShallowLocations>(url);
    if (cached) {
      return cached;
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error (`${response.status} ${response.statusText}`);
    }
    const locations: ShallowLocations = await response.json();
    this.#cache.add(url,locations);
    return locations;
  }

  closeCache(): void {
    this.#cache.stopReapLoop();
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.#cache.get<Location>(url);
    if (cached) {
      return cached;
    }
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error (`\nLocation area ${locationName} not found.\n`)
      }
      const statusDetail = response.statusText ? `${response.statusText}` : "";
      throw new Error (`\nFailed to fetch location. (${response.status}${statusDetail})\n`);
    }
    const locationDetails: Location = await response.json();
    this.#cache.add(url, locationDetails);
    return locationDetails;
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
  pokemon_encounters: {pokemon: { name: string, url: string}}[]
};