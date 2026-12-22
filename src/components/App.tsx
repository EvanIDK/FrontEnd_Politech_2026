import { getPreviewMode, setPreviewMode } from '../editor.js';
import type { Presentation } from '../types/presentation.js';
import { PreviewOverlay } from './PreviewOverlay.js';
import { SlideList } from './SlideList.js';
import { Toolbar } from './Toolbar.js';
import { Workspace } from './Workspace.js';
import styles from './App.module.css';

function App({ presentation }: { presentation: Presentation }) {
  if (getPreviewMode()) {
    return <PreviewOverlay presentation={presentation} onClose={() => setPreviewMode(false)} />;
  }

  return (
    <div className={styles.app}>
      <Toolbar presentation={presentation} />
      <div className={styles.main}>
        <SlideList presentation={presentation} />
        <Workspace presentation={presentation} />
      </div>
    </div>
  );
}

export { App };
