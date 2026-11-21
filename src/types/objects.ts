type Coordinates = {
    x: number; 
    y: number;
}

type Size = {
    height: number; 
    width: number;
}

type BaseObject = {
    id: string; 
    position: Coordinates;
    size: Size;
}

type TextObject = BaseObject & {
    kind: 'text';
    content: string;
    fontFamily: string;
    fontSize: number;
    fontColor: string;
}

type ImageObject = BaseObject & {
    kind: 'image';
    imageURL: string;
}

type SlideObject = TextObject | ImageObject

export {Coordinates, Size, BaseObject, TextObject, ImageObject, SlideObject} 