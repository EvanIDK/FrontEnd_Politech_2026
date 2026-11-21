import type { Slide } from '../types/slide.js';
import type { TextObject, ImageObject } from '../types/objects.js';
import { generateId } from './utils.js';

function addTextObject(
  slide: Slide,
  content: string,
  x: number,
  y: number,
  width: number,
  height: number,
  fontFamily: string,
  fontSize: number,
  fontColor: string,
): Slide {
  const textObject: TextObject = {
    id: generateId(),
    kind: 'text',
    position: { x, y },
    size: { width, height },
    content,
    fontFamily,
    fontSize,
    fontColor,
  };
  return { ...slide, objects: [...slide.objects, textObject] };
}

function addImageObject(
  slide: Slide,
  imageUrl: string,
  x: number,
  y: number,
  width: number,
  height: number,
): Slide {
  const imageObject: ImageObject = {
    id: generateId(),
    kind: 'image',
    position: { x, y },
    size: { width, height },
    imageURL: imageUrl,
  };
  return { ...slide, objects: [...slide.objects, imageObject] };
}

function removeObject(slide: Slide, objectId: string): Slide {
  return {
    ...slide,
    objects: slide.objects.filter((object) => object.id !== objectId),
  };
}

function moveObject(slide: Slide, objectId: string, newX: number, newY: number): Slide {
  return {
    ...slide,
    objects: slide.objects.map((object) =>
      object.id === objectId ? { ...object, position: { x: newX, y: newY } } : object,
    ),
  };
}

function resizeObject(slide: Slide, objectId: string, newWidth: number, newHeight: number): Slide {
  return {
    ...slide,
    objects: slide.objects.map((object) =>
      object.id === objectId ? { ...object, size: { width: newWidth, height: newHeight } } : object,
    ),
  };
}

function updateTextObjectStyle(
  slide: Slide,
  objectId: string,
  fontFamily: string,
  fontSize: number,
  fontColor: string,
): Slide {
  return {
    ...slide,
    objects: slide.objects.map((object) =>
      object.id === objectId && object.kind === 'text'
        ? { ...object, fontFamily, fontSize, fontColor }
        : object,
    ),
  };
}

export {
  addTextObject,
  addImageObject,
  removeObject,
  moveObject,
  resizeObject,
  updateTextObjectStyle,
};
