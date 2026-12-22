import type { CSSProperties } from 'react';
import type { SlideObject as SlideObjectData } from '../types/objects.js';
import styles from './SlideObject.module.css';

type SlideObjectProps = {
  object: SlideObjectData;
  slideWidth: number;
  slideHeight: number;
};

function SlideObject({ object, slideWidth, slideHeight }: SlideObjectProps) {
  const position: CSSProperties = {
    left: `${object.position.x / slideWidth * 100}%`,
    top: `${object.position.y / slideHeight * 100}%`,
    width: `${object.size.width / slideWidth * 100}%`,
    height: `${object.size.height / slideHeight * 100}%`,
  };

  if (object.kind === 'image') {
    return <img className={styles.object} style={position} src={object.imageURL} alt="" />;
  }

  return (
    <div
      className={styles.object}
      style={{
        ...position,
        fontFamily: object.fontFamily,
        fontSize: `${object.fontSize / slideWidth * 100}cqw`,
        color: object.fontColor,
      }}
    >
      {object.content}
    </div>
  );
}

export { SlideObject };
