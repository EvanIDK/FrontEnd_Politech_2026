import type { Presentation } from "../types/presentation.js";
import type { Slide } from "../types/slide.js";
import { generateId } from "./utils.js";

function createSlide(name: string): Slide {
    return {
        id: generateId(),
        name: name,
        background: {kind: 'none'},
        objects: [],
    };
}

function addSlide (presentation: Presentation, slideName?: string): Presentation {
    const name = slideName || `Слайд ${presentation.slides.length +1}`;
    return {
        ...presentation,
        slides: [...presentation.slides, createSlide(name)]
    }
}

function removeSlides(presentation: Presentation, slideIds: string[]): Presentation {
    const slides = presentation.slides.filter(slide => !slideIds.includes(slide.id));
    let activeSlideId = presentation.activeSlideId;
    if (activeSlideId !== null && slideIds.includes(activeSlideId)) {
    activeSlideId = slides.length > 0 ? slides[0].id : null;
  }

  return { ...presentation, slides, activeSlideId };
}

function moveSlide(presentation: Presentation, slideId: string, newIndex: number): Presentation {
  const movedSlide = presentation.slides.find((slide) => slide.id === slideId);
  if (!movedSlide) {
    return presentation;
  }

  const rest = presentation.slides.filter((slide) => slide.id !== slideId);
  const target = Math.max(0, Math.min(newIndex, rest.length));

  return {
    ...presentation,
    slides: [...rest.slice(0, target), movedSlide, ...rest.slice(target)],
  };
}

function setActiveSlide(presentation: Presentation, slideId: string): Presentation {
  const exists = presentation.slides.some((slide) => slide.id === slideId);
  if (!exists) {
    return presentation;
  }
  return { ...presentation, activeSlideId: slideId };
}

function duplicateSlide(presentation: Presentation, slideId: string): Presentation {
  const original = presentation.slides.find((slide) => slide.id === slideId);
  if (!original) {
    return presentation;
  }

  const copyOfOriginal: Slide = {
    ...original,
    id: generateId(),
    name: `${original.name} (копия)`,
    objects: original.objects.map((object) => ( { ...object, id: generateId() } )),
  };

  const index = presentation.slides.indexOf(original);
  return {
    ...presentation,
    slides: [
      ...presentation.slides.slice(0, index + 1),
      copyOfOriginal,
      ...presentation.slides.slice(index + 1),
    ],
  };
}


function setSlideBackgroundColor(slide: Slide, color: string): Slide {
  return { ...slide, background: { kind: 'color', color: color } };
}

function setSlideBackgroundImage(slide: Slide, imageURL: string): Slide {
  return { ...slide, background: { kind: 'picture', imageURL: imageURL } };
}

function setSlideBackgroundGradient(slide: Slide, colors: string[], angle?: number): Slide {
  return { ...slide, background: { kind: 'gradient', colors: [...colors], angle: angle } };
}

function clearSlideBackground(slide: Slide): Slide {
  return { ...slide, background: { kind: 'none' } };
}

export {
  createSlide,
  addSlide,
  removeSlides,
  moveSlide,
  setActiveSlide,
  duplicateSlide,
  setSlideBackgroundColor,
  setSlideBackgroundImage,
  setSlideBackgroundGradient,
  clearSlideBackground,
};

