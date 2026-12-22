import { editSlide } from './editor.js';
import { addImageObject } from './functions/objects.js';

function addSlideImage(slideId: string): void {
  const url = window.prompt('Вставь прямую ссылку на изображение')?.trim();
  if (!url) return;

  editSlide(slideId, (slide) => addImageObject(slide, url, 400, 200, 320, 180));
}

export { addSlideImage };
