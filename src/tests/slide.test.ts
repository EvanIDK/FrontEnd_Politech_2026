import { describe, it, expect } from 'vitest';
import type { Presentation } from '../types/presentation.js';
import { createPresentation } from '../functions/presentation.js';
import {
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
} from '../functions/slide.js';
import { addTextObject } from '../functions/objects.js';

function makePresentation(): Presentation {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Второй');
    presentation = addSlide(presentation, 'Третий');
    return presentation;
}

function slideNames(presentation: Presentation): string[] {
    return presentation.slides.map((slide) => slide.name);
}

describe('removeSlides', () => {
  it('удаляет один слайд', () => {
    const original = makePresentation();
    const snapshot = structuredClone(original);

    const updated = removeSlides(original, [original.slides[1].id]);

    expect(slideNames(updated)).toEqual(['Слайд 1', 'Третий']);
    expect(original).toEqual(snapshot);
  });

  it('удаляет несколько слайдов', () => {
    const original = makePresentation();
    const snapshot = structuredClone(original);

    const updated = removeSlides(original, [original.slides[0].id, original.slides[2].id]);

    expect(slideNames(updated)).toEqual(['Второй']);
    expect(original).toEqual(snapshot);
  });

  it('если удалён активный слайд, активным становится первый оставшийся', () => {
    const original = makePresentation();

    const updated = removeSlides(original, [original.slides[0].id]);

    expect(updated.activeSlideId).toBe(updated.slides[0].id);
  });

  it('если удалены все слайды, активного нет', () => {
    const original = makePresentation();

    const updated = removeSlides(original, original.slides.map((slide) => slide.id));

    expect(updated.slides).toEqual([]);
    expect(updated.activeSlideId).toBeNull();
  });
});

describe('moveSlide', () => {
  it('перемещает слайд в начало', () => {
    const original = makePresentation();
    const snapshot = structuredClone(original);

    const updated = moveSlide(original, original.slides[2].id, 0);

    expect(slideNames(updated)).toEqual(['Третий', 'Слайд 1', 'Второй']);
    expect(original).toEqual(snapshot);
  });

  it('перемещает слайд в конец', () => {
    const original = makePresentation();
    const snapshot = structuredClone(original);

    const updated = moveSlide(original, original.slides[0].id, 2);

    expect(slideNames(updated)).toEqual(['Второй', 'Третий', 'Слайд 1']);
    expect(original).toEqual(snapshot);
  });

  it('перемещает слайд в середину', () => {
    const original = makePresentation();
    const snapshot = structuredClone(original);

    const updated = moveSlide(original, original.slides[0].id, 1);

    expect(slideNames(updated)).toEqual(['Второй', 'Слайд 1', 'Третий']);
    expect(original).toEqual(snapshot);
  });

  it('с несуществующим id ничего не меняет', () => {
    const original = makePresentation();

    expect(moveSlide(original, 'нет-такого', 0)).toBe(original);
  });
});

describe('setActiveSlide', () => {
  it('делает выбранный слайд активным', () => {
    const original = makePresentation();
    const snapshot = structuredClone(original);

    const updated = setActiveSlide(original, original.slides[2].id);

    expect(updated.activeSlideId).toBe(original.slides[2].id);
    expect(original).toEqual(snapshot);
  });

  it('с несуществующим id ничего не меняет', () => {
    const original = makePresentation();

    expect(setActiveSlide(original, 'нет-такого')).toBe(original);
  });
});

describe('duplicateSlide', () => {
  it('вставляет копию сразу после оригинала с новыми id', () => {
    let original = makePresentation();
    const withText = addTextObject(original.slides[0], 'Привет', 10, 10, 100, 50, 'Arial', 16, '#000000');
    original = { ...original, slides: [withText, ...original.slides.slice(1)] };
    const snapshot = structuredClone(original);

    const updated = duplicateSlide(original, original.slides[0].id);
    const source = updated.slides[0];
    const copy = updated.slides[1];

    expect(updated.slides).toHaveLength(4);
    expect(copy.name).toBe('Слайд 1 (копия)');
    expect(copy.id).not.toBe(source.id);
    expect(copy.objects[0].id).not.toBe(source.objects[0].id);
    expect(original).toEqual(snapshot);
  });
});

describe('фон слайда', () => {
  it('setSlideBackgroundColor ставит цвет', () => {
    const original = createSlide('Тест');
    const snapshot = structuredClone(original);

    const updated = setSlideBackgroundColor(original, '#ff0000');

    expect(updated.background).toEqual({ kind: 'color', color: '#ff0000' });
    expect(original).toEqual(snapshot);
  });

  it('setSlideBackgroundImage ставит картинку', () => {
    const original = createSlide('Тест');
    const snapshot = structuredClone(original);

    const updated = setSlideBackgroundImage(original, 'bg.png');

    expect(updated.background).toEqual({ kind: 'picture', imageURL: 'bg.png' });
    expect(original).toEqual(snapshot);
  });

  it('setSlideBackgroundGradient ставит градиент', () => {
    const original = createSlide('Тест');
    const snapshot = structuredClone(original);

    const updated = setSlideBackgroundGradient(original, ['#ff0000', '#0000ff'], 45);

    expect(updated.background).toEqual({ kind: 'gradient', colors: ['#ff0000', '#0000ff'], angle: 45 });
    expect(original).toEqual(snapshot);
  });

  it('clearSlideBackground убирает фон', () => {
    const original = setSlideBackgroundColor(createSlide('Тест'), '#ff0000');
    const snapshot = structuredClone(original);

    const updated = clearSlideBackground(original);

    expect(updated.background).toEqual({ kind: 'none' });
    expect(original).toEqual(snapshot);
  });
});
