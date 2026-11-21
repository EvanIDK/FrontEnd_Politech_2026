import { describe, it, expect } from 'vitest';
import {
  createPresentation,
  updatePresentationName,
  savePresentation,
  loadPresentation,
} from '../functions/presentation.js';
import { addSlide } from '../functions/slide.js';

describe('createPresentation', () => {
  it('создаёт презентацию с названием и одним пустым слайдом', () => {
    const presentation = createPresentation('Моя презентация');

    expect(presentation.name).toBe('Моя презентация');
    expect(presentation.slides).toHaveLength(1);
    expect(presentation.slides[0].background).toEqual({ kind: 'none' });
    expect(presentation.slides[0].objects).toEqual([]);
  });

    it('делает первый слайд активным', () => {
    const presentation = createPresentation('Тест');

    expect(presentation.activeSlideId).toBe(presentation.slides[0].id);
  });
});

describe('updatePresentationName', () => {
  it('меняет название и не трогает исходную презентацию', () => {
    const original = createPresentation('Старое');
    const snapshot = structuredClone(original);

    const updated = updatePresentationName(original, 'Новое');

    expect(updated.name).toBe('Новое');
    expect(updated).not.toBe(original);
    expect(original).toEqual(snapshot);
  });
});

describe('savePresentation / loadPresentation', () => {
  it('после сохранения и загрузки получается та же презентация', () => {
    const original = addSlide(createPresentation('Тест'), 'Второй');
    const snapshot = structuredClone(original);

    const json = savePresentation(original);
    const loaded = loadPresentation(json);

    expect(typeof json).toBe('string');
    expect(loaded).toEqual(original);
    expect(loaded).not.toBe(original);
    expect(original).toEqual(snapshot);
  });
});

describe('addSlide', () => {
  it('добавляет слайд в конец, активным остаётся первый', () => {
    const original = createPresentation('Тест');
    const snapshot = structuredClone(original);

    const updated = addSlide(original, 'Новый');

    expect(updated.slides).toHaveLength(2);
    expect(updated.slides[1].name).toBe('Новый');
    expect(updated.activeSlideId).toBe(original.slides[0].id);
    expect(original).toEqual(snapshot);
  });

  it('без имени даёт имя по умолчанию', () => {
    const updated = addSlide(createPresentation('Тест'));

    expect(updated.slides[1].name).toBe('Слайд 2');
  });
});
