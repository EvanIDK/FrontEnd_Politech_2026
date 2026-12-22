import { addTextObject } from './functions/objects.js';
import { createPresentation } from './functions/presentation.js';
import { addSlide, setSlideBackgroundColor } from './functions/slide.js';
import type { Presentation } from './types/presentation.js';

function createTestPresentation(): Presentation {
  let presentation = createPresentation('Тестовая презентация');
  presentation = addSlide(presentation, 'Список');
  presentation = addSlide(presentation, 'Итоги');

  const [first, second, third] = presentation.slides;
  let title = setSlideBackgroundColor(first, '#f0f0f0');
  title = addTextObject(title, 'Добро пожаловать!', 50, 50, 400, 60, 'Arial', 32, '#333333');
  title = addTextObject(title, 'Лабораторная работа #2', 50, 120, 400, 40, 'Arial', 20, '#666666');

  let plan = setSlideBackgroundColor(second, '#ffffff');
  plan = addTextObject(plan, 'Список задач:', 50, 50, 300, 40, 'Arial', 24, '#000000');
  plan = addTextObject(plan, '1. Разработать интерфейс', 50, 100, 300, 30, 'Arial', 18, '#333333');
  plan = addTextObject(plan, '2. Добавить интерактивность', 50, 140, 300, 30, 'Arial', 18, '#333333');
  plan = addTextObject(plan, '3. Выделить общие компоненты', 50, 180, 300, 30, 'Arial', 18, '#333333');

  let summary = setSlideBackgroundColor(third, '#e8f5e9');
  summary = addTextObject(summary, 'Итоги работы:', 50, 50, 300, 40, 'Arial', 24, '#2e7d32');
  summary = addTextObject(summary, 'Готово!', 50, 120, 200, 60, 'Arial', 36, '#4caf50');

  return { ...presentation, slides: [title, plan, summary] };
}

export { createTestPresentation };
