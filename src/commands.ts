import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapB } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import type { CLICommand } from './state.js';
import { commandCollection } from "./command_collection.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the PokeSH.",
      callback: commandExit,
    },
    help: {
        name: "help",
        description: "Displays a help message.",
        callback: commandHelp,
    },
    map : {
      name: "map",
      description: "Displays the next 20 location areas.",
      callback: commandMap,
    },
    mapb : {
      name: "mapb",
      description: "Displays the previous 20 location areas.",
      callback: commandMapB,
    },
    explore : {
      name: "explore",
      description: "Explore the location area.",
      callback: commandExplore,
    },
    catch : {
      name: "catch",
      description: "Attempt to catch Pokemon.",
      callback: commandCatch
    },
    inspect : {
      name: "inspect",
      description: "Inspects the Pokemon.",
      callback: commandInspect
    },
    collection : {
      name: "collection",
      description: "Lists all the caught Pokemon in your collection.",
      callback: commandCollection
    }
  };
}