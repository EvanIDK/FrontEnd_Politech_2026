import { addSlideImage } from '../addSlideImage.js';
import { dispatch, setPreviewMode } from '../editor.js';
import { savePresentation, updatePresentationName } from '../functions/presentation.js';
import { addSlide } from '../functions/slide.js';
import type { Presentation } from '../types/presentation.js';
import { Button } from './Button.js';
import { TextInput } from './TextInput.js';
import styles from './Toolbar.module.css';

function Toolbar({ presentation }: { presentation: Presentation }) {
  const slideId = presentation.activeSlideId;

  function handleAddSlide(): void {
    dispatch(addSlide, 'Новый слайд');
  }

  function handleSave(): void {
    const blob = new Blob([savePresentation(presentation)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'presentation.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <header className={styles.toolbar}>
      <TextInput
        label="Название презентации"
        value={presentation.name}
        onChange={(name) => dispatch(updatePresentationName, name)}
      />
      <Button text="+ Слайд" onClick={handleAddSlide} />
      <Button
        text="Добавить изображение"
        disabled={slideId === null}
        onClick={() => { if (slideId !== null) addSlideImage(slideId); }}
      />
      <Button text="Сохранить" onClick={handleSave} />
      <Button
        text="Предпросмотр"
        disabled={presentation.slides.length === 0}
        onClick={() => setPreviewMode(true)}
      />
    </header>
  );
}

export { Toolbar };
