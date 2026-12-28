import { bab01 } from './chapters/bab-01';
import { bab02 } from './chapters/bab-02';
import { bab03 } from './chapters/bab-03';
import { bab04 } from './chapters/bab-04';
import { bab05 } from './chapters/bab-05';
import { bab06 } from './chapters/bab-06';
import { bab07 } from './chapters/bab-07';
import { bab08 } from './chapters/bab-08';
import { bab09 } from './chapters/bab-09';
import { bab10 } from './chapters/bab-10';
import type { Chapter } from './types';

export const CHAPTERS: Chapter[] = [
	bab01,
	bab02,
	bab03,
	bab04,
	bab05,
	bab06,
	bab07,
	bab08,
	bab09,
	bab10
];

export const ALL_DRILLS = CHAPTERS.flatMap((c) => c.drills);
export const ALL_SONGS = CHAPTERS.flatMap((c) => c.songs);
export const ALL_GATES = CHAPTERS.flatMap((c) => c.graduationGates);
