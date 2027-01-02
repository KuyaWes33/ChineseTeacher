import { around } from "./around";
import { meeting } from "./meeting";
import { ordering } from "./ordering";
import { shopping } from "./shopping";
import { smalltalk } from "./smalltalk";

/** In the order learners meet them. */
export const LESSONS = [meeting, ordering, around, shopping, smalltalk];
export const ALL_PHRASES = LESSONS.flatMap((l) => l.phrases);
