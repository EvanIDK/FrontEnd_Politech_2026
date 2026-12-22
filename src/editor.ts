import type { Presentation } from './types/presentation.js';
import type { Slide } from './types/slide.js';

type Modifier<P = any> = (model: Presentation, params: P) => Presentation;

let currentPresentation: Presentation | null = null;
let editorChangeHandler: (() => void) | null = null;
let isPreviewMode = false;

function setInitialState(presentation: Presentation): void {
  currentPresentation = presentation;
}

function getState(): Presentation | null {
  return currentPresentation;
}

function addEditorChangeHandler(handler: () => void): void {
  editorChangeHandler = handler;
}

function dispatch(modifier: Modifier, params: any = null): void {
  if (currentPresentation === null) {
    console.error('Сначала нужно вызвать setInitialState');
    return;
  }

  currentPresentation = modifier(currentPresentation, params);
  if (editorChangeHandler) {
    editorChangeHandler();
  }
}

function editSlide(slideId: string, change: (slide: Slide) => Slide): void {
  dispatch((presentation, id) => ({
    ...presentation,
    slides: presentation.slides.map((slide) => slide.id === id ? change(slide) : slide),
  }), slideId);
}

function setPreviewMode(mode: boolean): void {
  isPreviewMode = mode;
  if (editorChangeHandler) {
    editorChangeHandler();
  }
}

function getPreviewMode(): boolean {
  return isPreviewMode;
}

export {
  setInitialState,
  getState,
  addEditorChangeHandler,
  dispatch,
  editSlide,
  setPreviewMode,
  getPreviewMode,
};
