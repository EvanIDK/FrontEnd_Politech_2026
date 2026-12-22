import type { FormEvent } from 'react';
import { addSlideImage } from '../addSlideImage.js';
import { editSlide } from '../editor.js';
import { addTextObject } from '../functions/objects.js';
import { setSlideBackgroundColor } from '../functions/slide.js';
import type { Slide } from '../types/slide.js';
import { Button } from './Button.js';
import { TextInput } from './TextInput.js';
import styles from './SlideProperties.module.css';

function SlideProperties({ slide }: { slide: Slide }) {
  const background = slide.background;
  const color = background.kind === 'color' ? background.color : '#ffffff';

  function handleAddText(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const form = event.currentTarget;
    const content = new FormData(form).get('content');
    if (typeof content !== 'string' || !content.trim()) return;

    editSlide(slide.id, (current) =>
      addTextObject(current, content, 50, 290, 650, 65, 'Arial', 24, '#333333'),
    );
    form.reset();
  }

  return (
    <section className={styles.panel}>
      <h2>Свойства слайда</h2>
      <TextInput
        label="Цвет фона"
        type="color"
        value={color}
        onChange={(value) => editSlide(slide.id, (current) => setSlideBackgroundColor(current, value))}
      />
      <form onSubmit={handleAddText}>
        <TextInput label="Текст на слайде" name="content" />
        <Button text="Добавить текст" type="submit" />
      </form>
      <Button text="Добавить изображение" onClick={() => addSlideImage(slide.id)} />
    </section>
  );
}

export { SlideProperties };
