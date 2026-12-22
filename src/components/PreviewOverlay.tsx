import { createPortal } from 'react-dom';
import type { Presentation } from '../types/presentation.js';
import { Button } from './Button.js';
import { SlidePreview } from './SlidePreview.js';
import styles from './PreviewOverlay.module.css';

type PreviewOverlayProps = {
  presentation: Presentation;
  onClose: () => void;
};

function PreviewOverlay({ presentation, onClose }: PreviewOverlayProps) {
  const { slides, activeSlideId } = presentation;
  const index = Math.max(0, slides.findIndex((slide) => slide.id === activeSlideId));
  const slide = slides[index];
  if (!slide) return null;

  return createPortal(
    <section className={styles.overlay}>
      <div className={styles.stage}>
        <SlidePreview slide={slide} />
      </div>
      <div className={styles.controls}>
        <Button text="Назад" disabled={index === 0} />
        <span>{index + 1} / {slides.length}</span>
        <Button text="Далее" disabled={index === slides.length - 1} />
        <Button text="Закрыть" onClick={onClose} />
      </div>
    </section>,
    document.getElementById('preview-root')!,
  );
}

export { PreviewOverlay };
