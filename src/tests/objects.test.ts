import { describe, it, expect } from 'vitest';
import type { Slide } from '../types/slide.js';
import { createSlide } from '../functions/slide.js';
import {
    addTextObject,
    addImageObject,
    removeObject,
    moveObject,
    resizeObject,
    updateTextObjectStyle,
} from '../functions/objects.js';

function makeSlide(): Slide {
    let slide = createSlide('Тест');
    slide = addTextObject(slide, 'Привет', 10, 20, 200, 50, 'Arial', 16, '#000000');
    slide = addImageObject(slide, 'cat.png', 100, 100, 300, 200);
    return slide;
}

describe('addTextObject', () => {
  it('добавляет текстовый объект со всеми полями', () => {
    const original = createSlide('Тест');
    const snapshot = structuredClone(original);

    const updated = addTextObject(original, 'Привет', 10, 20, 200, 50, 'Arial', 16, '#000000');

    expect(updated.objects).toHaveLength(1);
    expect(updated.objects[0]).toMatchObject({
        kind: 'text',
        content: 'Привет',
        position: { x: 10, y: 20 },
        size: { width: 200, height: 50 },
        fontFamily: 'Arial',
        fontSize: 16,
        fontColor: '#000000',
    });
    expect(original).toEqual(snapshot);
  });
});

describe('addImageObject', () => {
  it('добавляет картинку', () => {
    const original = createSlide('Тест');
    const snapshot = structuredClone(original);

    const updated = addImageObject(original, 'test.png', 123, 123, 300, 200);

        expect(updated.objects[0]).toMatchObject({
        kind: 'image',
        imageURL: 'test.png',
        position: { x: 123, y: 123 },
        size: { width: 300, height: 200 },
    });
    expect(original).toEqual(snapshot);
  });
});

describe('moveObject', () => {
  it('меняет координаты только нужного объекта', () => {
    const original = makeSlide();
    const snapshot = structuredClone(original);
    const textId = original.objects[0].id;

    const updated = moveObject(original, textId, 500, 600);

    expect(updated.objects[0].position).toEqual({ x: 500, y: 600 });
    expect(updated.objects[1]).toBe(original.objects[1]);
    expect(original).toEqual(snapshot);
  });
});

describe('resizeObject', () => {
  it('меняет размер объекта', () => {
    const original = makeSlide();
    const snapshot = structuredClone(original);
    const imageId = original.objects[1].id;

    const updated = resizeObject(original, imageId, 50, 40);

    expect(updated.objects[1].size).toEqual({ width: 50, height: 40 });
    expect(original).toEqual(snapshot);
  });
});

describe('updateTextObjectStyle', () => {
  it('меняет шрифт, размер и цвет текста', () => {
    const original = makeSlide();
    const snapshot = structuredClone(original);
    const textId = original.objects[0].id;

    const updated = updateTextObjectStyle(original, textId, 'Verdana', 24, '#ff0000');

    expect(updated.objects[0]).toMatchObject({
      fontFamily: 'Verdana',
      fontSize: 24,
      fontColor: '#ff0000',
    });
    expect(original).toEqual(snapshot);
  });

  it('не трогает картинку, даже если передан её id', () => {
    const original = makeSlide();
    const imageId = original.objects[1].id;

    const updated = updateTextObjectStyle(original, imageId, 'Verdana', 24, '#ff0000');

    expect(updated.objects[1]).toEqual(original.objects[1]);
  });
});

describe('removeObject', () => {
  it('удаляет объект по id', () => {
    const original = makeSlide();
    const snapshot = structuredClone(original);
    const textId = original.objects[0].id;

    const updated = removeObject(original, textId);

    expect(updated.objects).toHaveLength(1);
    expect(updated.objects[0].kind).toBe('image');
    expect(original).toEqual(snapshot);
  });
});
