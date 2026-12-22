import { dispatch } from '../editor.js';
import { removeSlides, setActiveSlide } from '../functions/slide.js';
import type { Presentation } from '../types/presentation.js';
import { Button } from './Button.js';
import { SlidePreview } from './SlidePreview.js';
import styles from './SlideList.module.css';

function SlideList({ presentation }: { presentation: Presentation }) {
  return (
    <nav>
      <ol className={styles.list}>
        {presentation.slides.map((slide) => (
          <li
            key={slide.id}
            className={slide.id === presentation.activeSlideId ? styles.active : undefined}
            onContextMenu={(event) => {
              event.preventDefault();
              if (window.confirm(`Удалить слайд «${slide.name}»?`)) {
                dispatch(removeSlides, [slide.id]);
              }
            }}
          >
            <div
              className={styles.thumbnail}
              onClick={() => dispatch(setActiveSlide, slide.id)}
            >
              <SlidePreview slide={slide} />
            </div>
            <Button text={slide.name} onClick={() => dispatch(setActiveSlide, slide.id)} />
          </li>
        ))}
      </ol>
    </nav>
  );
}

export { SlideList };
