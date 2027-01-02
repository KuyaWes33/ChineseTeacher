import { meeting } from "./meeting";
import { ordering } from "./ordering";

export const LESSONS = [meeting, ordering];
export const ALL_PHRASES = LESSONS.flatMap((l) => l.phrases);

/** The other situations, in the order they will be written. */
export const COMING = [
  { title: "Getting around", about: "Ask the way, take a taxi, catch a train" },
  { title: "Shopping", about: "Ask prices, sizes and for a better deal" },
  { title: "Small talk", about: "Chat about family, work and the weather" },
];
