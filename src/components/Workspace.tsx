import type { Presentation } from '../types/presentation.js';
import { SlidePreview } from './SlidePreview.js';
import { SlideProperties } from './SlideProperties.js';
import styles from './Workspace.module.css';

function Workspace({ presentation }: { presentation: Presentation }) {
  const slide = presentation.slides.find(({ id }) => id === presentation.activeSlideId);

  if (!slide) return <main>Добавь или выбери слайд.</main>;

  return (
    <main className={styles.workspace}>
      <section>
        <h2>{slide.name}</h2>
        <SlidePreview slide={slide} />
      </section>
      <SlideProperties key={slide.id} slide={slide} />
    </main>
  );
}

export { Workspace };
