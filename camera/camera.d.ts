export type CameraEffect =
  | 'simpleFade'
  | 'curtainTopLeft' | 'curtainTopRight' | 'curtainBottomLeft' | 'curtainBottomRight'
  | 'curtainSliceLeft' | 'curtainSliceRight'
  | 'blindCurtainTopLeft' | 'blindCurtainTopRight' | 'blindCurtainBottomLeft' | 'blindCurtainBottomRight'
  | 'blindCurtainSliceBottom' | 'blindCurtainSliceTop'
  | 'stampede' | 'mosaic' | 'mosaicReverse' | 'mosaicRandom' | 'mosaicSpiral' | 'mosaicSpiralReverse'
  | 'topLeftBottomRight' | 'bottomRightTopLeft' | 'bottomLeftTopRight' | 'topRightBottomLeft'
  | 'scrollLeft' | 'scrollRight' | 'scrollTop' | 'scrollBottom' | 'scrollHorz';

export type CameraEasing =
  | 'linear' | 'swing'
  | 'easeInQuad' | 'easeOutQuad' | 'easeInOutQuad'
  | 'easeInCubic' | 'easeOutCubic' | 'easeInOutCubic'
  | 'easeInQuart' | 'easeOutQuart' | 'easeInOutQuart'
  | 'easeInQuint' | 'easeOutQuint' | 'easeInOutQuint'
  | 'easeInSine' | 'easeOutSine' | 'easeInOutSine'
  | 'easeInExpo' | 'easeOutExpo' | 'easeInOutExpo'
  | 'easeInCirc' | 'easeOutCirc' | 'easeInOutCirc'
  | 'easeInBack' | 'easeOutBack' | 'easeInOutBack'
  | 'easeInElastic' | 'easeOutElastic' | 'easeInOutElastic'
  | 'easeInBounce' | 'easeOutBounce' | 'easeInOutBounce';

export type CameraAlignment =
  | 'topLeft' | 'topCenter' | 'topRight'
  | 'centerLeft' | 'center' | 'centerRight'
  | 'bottomLeft' | 'bottomCenter' | 'bottomRight';

export type CameraFx = CameraEffect | 'random' | `${CameraEffect}, ${string}` | `${CameraEffect},${string}`;
export type CameraEasingValue =
  | CameraEasing
  | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'step-start' | 'step-end'
  | `cubic-bezier(${string})` | `steps(${string})` | `linear(${string})`;
export type CameraCssLength = `${number}${'px' | 'rem' | 'em' | '%' | 'vw' | 'vh'}`;
export type CameraDimension = number | CameraCssLength;
export type CameraImageMotion = 'none' | 'panLeft' | 'panRight' | 'panUp' | 'panDown';
export type CameraPosition = 'top' | 'bottom' | 'left' | 'right';
export type CameraCorner = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
export type CameraColor = string;

export type CameraInitCallback = (this: Element, instance: CameraSlideshow) => void;
export type CameraStartLoadingCallback = (this: Element, index: number, src: string) => void;
export type CameraLoadedCallback = (this: Element, index: number, src: string, success: boolean) => void;
export type CameraTransitionCallback = (this: Element, fromIndex: number, toIndex: number, effect: string) => void;

/** Options accepted by Camera(target, options) and CameraSlideshow.setOptions(). */
export interface CameraOptions {
  alignment?: CameraAlignment;
  autoAdvance?: boolean;
  mobileAutoAdvance?: boolean | '';
  mobileThumbnails?: boolean;
  barDirection?: 'leftToRight' | 'rightToLeft' | 'topToBottom' | 'bottomToTop';
  barPosition?: CameraPosition;
  captionBgColor?: CameraColor;
  cols?: number;
  controlBgColor?: CameraColor;
  controlBorderColor?: CameraColor;
  controlBorderWidth?: number;
  controlColor?: CameraColor;
  controlIconSize?: number;
  controlOpacity?: number;
  controlHoverBgColor?: CameraColor;
  controlHoverBorderColor?: CameraColor;
  controlHoverOpacity?: number;
  controlHoverColor?: CameraColor;
  controlRadius?: number | CameraCssLength;
  videoButtonRadius?: number | CameraCssLength;
  controlsOnHover?: boolean;
  easing?: CameraEasingValue;
  mobileEasing?: CameraEasingValue | '';
  fx?: CameraFx;
  imageMotion?: CameraImageMotion;
  imageBrightness?: number;
  mobileFx?: CameraFx | 'default' | '';
  gridDifference?: number;
  height?: CameraDimension | 'auto';
  hover?: boolean;
  loadingSpinner?: boolean;
  loader?: 'pie' | 'bar' | 'none';
  loaderColor?: CameraColor;
  loaderBgColor?: CameraColor;
  loaderOpacity?: number;
  loaderPadding?: number;
  loaderStroke?: number;
  minHeight?: CameraCssLength | '0' | 'auto';
  navigation?: boolean;
  navigationSize?: number;
  navigationHover?: boolean;
  mobileNavHover?: boolean | '';
  opacityOnGrid?: boolean;
  overlayer?: boolean;
  pagination?: boolean;
  paginationInside?: boolean;
  paginationColor?: CameraColor;
  paginationActiveColor?: CameraColor;
  playPause?: boolean;
  pauseOnClick?: boolean;
  pieDiameter?: number;
  piePosition?: CameraCorner;
  portrait?: boolean;
  rows?: number;
  slicedCols?: number;
  slicedRows?: number;
  slideOn?: 'random' | 'next' | 'prev';
  thumbnails?: boolean;
  thumbnailsPosition?: CameraPosition;
  thumbnailSize?: number;
  thumbnailActiveBorderColor?: CameraColor;
  playPausePosition?: CameraCorner;
  playPauseSize?: number;
  paginationPosition?: 'top' | 'bottom';
  paginationSize?: number;
  paginationGap?: number;
  time?: number;
  transPeriod?: number;
  onEndTransition?: CameraTransitionCallback;
  onLoaded?: CameraLoadedCallback;
  onStartLoading?: CameraStartLoadingCallback;
  onStartTransition?: CameraTransitionCallback;
}

export type CameraResolvedOptions = Required<CameraOptions>;
export type CameraTarget = string | Element | Iterable<Element>;

export class CameraSlideshow {
  constructor(element: Element, options?: CameraOptions, callback?: CameraInitCallback);
  element: Element;
  options: CameraResolvedOptions;
  currentIndex: number;
  isPlaying: boolean;
  next(): Promise<void>;
  prev(): Promise<void>;
  goTo(index: number): Promise<void>;
  play(): void;
  pause(): void;
  setOptions(options?: CameraOptions): this;
  update(options?: CameraOptions): this;
  scrollThumbs(direction: number): void;
  destroy(): void;
}

export const CAMERA_EFFECTS: readonly CameraEffect[];
export const CAMERA_EASINGS: readonly CameraEasing[];
export const CAMERA_DEFAULTS: Readonly<CameraResolvedOptions>;

export function camera(target: Element, options?: CameraOptions, callback?: CameraInitCallback): CameraSlideshow;
export function camera(target: string | Iterable<Element>, options?: CameraOptions, callback?: CameraInitCallback): CameraSlideshow | CameraSlideshow[];

export default camera;
