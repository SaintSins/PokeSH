import { clearInterval } from "node:timers";

type CacheEntry<T> = {
    createdAt: number,
    val: T
};

export class Cache{
    #cache = new Map <string,CacheEntry<unknown>>();
    #interval: number;
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;

    constructor(interval: number) {
        this.#interval = interval;
        this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
    };

    add<T>(key: string, val: T): void {
        const entry: CacheEntry<T> = { createdAt: Date.now(), val};
        this.#cache.set(key, entry);
    }

    get<T>(key: string): T | undefined {
        return this.#cache.get(key)?.val as T | undefined;
    }

    #reap(): void {
        const cutoff = Date.now() - this.#interval;
        for (const [key, entry] of this.#cache) {
            if (entry.createdAt < cutoff) {
                this.#cache.delete(key);
            }
        }
    }

    stopReapLoop() : void {
        if(this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
}