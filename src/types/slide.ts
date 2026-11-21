import type { SlideObject } from "./objects.js";

type BackgroundNone = {
  kind: 'none';
};

type BackgroundColor = {
  kind: 'color';
  color: string;
}

type BackgroundImage = {
  kind: 'picture';
  imageURL: string;
}

type BackgroundGradient = {
  kind: 'gradient';
  colors: string[];
  angle?: number;
}

type Background = BackgroundNone | BackgroundColor | BackgroundImage | BackgroundGradient;

type Slide = {
  id: string;
  name: string;
  background: Background;
  objects: SlideObject[];
}

export {BackgroundNone, BackgroundColor, BackgroundImage, BackgroundGradient, Background, Slide};
