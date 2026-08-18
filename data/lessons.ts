import type { Lesson } from "./types";
import { LESSONS_CORE } from "./lessons-core";
import { LESSONS_ALGO } from "./lessons-algo";

export const LESSONS: Lesson[] = [...LESSONS_CORE, ...LESSONS_ALGO];

export const lessonBySlug = (slug: string) => LESSONS.find((l) => l.slug === slug);

export const lessonsByPhase = (phaseId: string) => LESSONS.filter((l) => l.phase === phaseId);

export const TOTAL_LESSONS = LESSONS.length;
