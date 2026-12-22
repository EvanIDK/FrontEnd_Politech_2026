import type { CSSProperties } from 'react';
import type { Background, Slide } from '../types/slide.js';
import { SlideObject } from './SlideObject.js';
import styles from './SlidePreview.module.css';

const SLIDE_WIDTH = 800;
const SLIDE_HEIGHT = 450;

function getBackgroundStyle(background: Background): CSSProperties {
  switch (background.kind) {
    case 'none':
      return {};
    case 'color':
      return { backgroundColor: background.color };
    case 'picture':
      return { backgroundImage: `url(${JSON.stringify(background.imageURL)})` };
    case 'gradient': {
      const { colors, angle = 90 } = background;
      if (colors.length < 2) return { backgroundColor: colors[0] };
      return { backgroundImage: `linear-gradient(${angle}deg, ${colors.join(', ')})` };
    }
  }
}

function SlidePreview({ slide }: { slide: Slide }) {
  return (
    <div
      className={styles.slide}
      style={{ aspectRatio: `${SLIDE_WIDTH} / ${SLIDE_HEIGHT}`, ...getBackgroundStyle(slide.background) }}
    >
      {slide.objects.map((object) => (
        <SlideObject key={object.id} object={object} slideWidth={SLIDE_WIDTH} slideHeight={SLIDE_HEIGHT} />
      ))}
    </div>
  );
}

export { SlidePreview };
