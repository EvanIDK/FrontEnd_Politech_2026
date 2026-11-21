import type { Presentation } from '../types/presentation.js';
import { createSlide } from './slide.js';
import { generateId } from './utils.js';

function createPresentation(name: string): Presentation {
  const firstSlide = createSlide('Слайд 1');
  return {
    id: generateId(),
    name: name,
    slides: [firstSlide],
    activeSlideId: firstSlide.id,
  };
}

function updatePresentationName(presentation: Presentation, name: string): Presentation {
  return { ...presentation, name: name };
}

function savePresentation(presentation: Presentation): string {
  return JSON.stringify(presentation, null, 2);
}

function loadPresentation(json: string): Presentation {
  return JSON.parse(json) as Presentation;
}

export {
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation,
};
