/*!
 * Camera V2 — responsive, dependency-free Vanilla JavaScript slideshow.
 * Modern rework of the original CameraJS by Pixedelic.com.
 * Reworked and maintained by Malleeshkanna.
 * LinkedIn: https://www.linkedin.com/in/malleeshkanna/
 * Original copyright (c) 2012 by Manuel Masia - www.pixedelic.com
 * Licensed under the MIT license: http://www.opensource.org/licenses/mit-license.php
 */

export const CAMERA_EFFECTS = [
  'simpleFade', 'curtainTopLeft', 'curtainTopRight', 'curtainBottomLeft', 'curtainBottomRight',
  'curtainSliceLeft', 'curtainSliceRight', 'blindCurtainTopLeft', 'blindCurtainTopRight',
  'blindCurtainBottomLeft', 'blindCurtainBottomRight', 'blindCurtainSliceBottom',
  'blindCurtainSliceTop', 'stampede', 'mosaic', 'mosaicReverse', 'mosaicRandom',
  'mosaicSpiral', 'mosaicSpiralReverse', 'topLeftBottomRight', 'bottomRightTopLeft',
  'bottomLeftTopRight', 'topRightBottomLeft', 'scrollLeft', 'scrollRight', 'scrollTop',
  'scrollBottom', 'scrollHorz'
];

export const CAMERA_DEFAULTS = {
  alignment: 'center',
  autoAdvance: true,
  mobileAutoAdvance: true,
  mobileThumbnails: true,
  barDirection: 'leftToRight',
  barPosition: 'bottom',
  captionBgColor: 'transparent',
  cols: 6,
  controlBgColor: '#000000',
  controlBorderColor: 'rgba(255, 255, 255, .35)',
  controlBorderWidth: 1,
  controlColor: '#ffffff',
  controlIconSize: 18,
  controlOpacity: 1,
  controlHoverBgColor: '#ffffff',
  controlHoverBorderColor: '#000000',
  controlHoverOpacity: 1,
  controlHoverColor: '#000000',
  controlRadius: '0px',
  videoButtonRadius: '4px',
  controlsOnHover: false,
  easing: 'easeInOutExpo',
  mobileEasing: '',
  fx: 'random',
  imageMotion: 'none',
  imageBrightness: 100,
  mobileFx: '',
  gridDifference: 250,
  height: '50%',
  hover: true,
  loadingSpinner: true,
  loader: 'pie',
  loaderColor: '#eeeeee',
  loaderBgColor: 'transparent',
  loaderOpacity: 0.8,
  loaderPadding: 2,
  loaderStroke: 7,
  minHeight: '200px',
  navigation: true,
  navigationSize: 30,
  navigationHover: true,
  mobileNavHover: true,
  opacityOnGrid: false,
  overlayer: true,
  pagination: true,
  paginationInside: false,
  paginationColor: '#566663',
  paginationActiveColor: '',
  playPause: true,
  pauseOnClick: true,
  pieDiameter: 38,
  piePosition: 'rightTop',
  portrait: false,
  rows: 4,
  slicedCols: 12,
  slicedRows: 8,
  slideOn: 'random',
  thumbnails: false,
  thumbnailsPosition: 'bottom',
  thumbnailSize: 96,
  playPausePosition: 'topLeft',
  playPauseSize: 30,
  paginationPosition: 'bottom',
  paginationSize: 7,
  paginationGap: 4,
  time: 7000,
  transPeriod: 1500,
  onEndTransition() {},
  onLoaded() {},
  onStartLoading() {},
  onStartTransition() {}
};

const easingMap = {
  linear: 'linear',
  swing: 'cubic-bezier(.42,0,.58,1)',
  easeInQuad: 'cubic-bezier(.55,.085,.68,.53)',
  easeOutQuad: 'cubic-bezier(.25,.46,.45,.94)',
  easeInOutQuad: 'cubic-bezier(.455,.03,.515,.955)',
  easeInCubic: 'cubic-bezier(.55,.055,.675,.19)',
  easeOutCubic: 'cubic-bezier(.215,.61,.355,1)',
  easeInOutCubic: 'cubic-bezier(.645,.045,.355,1)',
  easeInQuart: 'cubic-bezier(.895,.03,.685,.22)',
  easeOutQuart: 'cubic-bezier(.165,.84,.44,1)',
  easeInOutQuart: 'cubic-bezier(.77,0,.175,1)',
  easeInQuint: 'cubic-bezier(.755,.05,.855,.06)',
  easeOutQuint: 'cubic-bezier(.23,1,.32,1)',
  easeInOutQuint: 'cubic-bezier(.86,0,.07,1)',
  easeInSine: 'cubic-bezier(.47,0,.745,.715)',
  easeOutSine: 'cubic-bezier(.39,.575,.565,1)',
  easeInOutSine: 'cubic-bezier(.445,.05,.55,.95)',
  easeInExpo: 'cubic-bezier(.95,.05,.795,.035)',
  easeOutExpo: 'cubic-bezier(.19,1,.22,1)',
  easeInOutExpo: 'cubic-bezier(1,0,0,1)',
  easeInCirc: 'cubic-bezier(.6,.04,.98,.335)',
  easeOutCirc: 'cubic-bezier(.075,.82,.165,1)',
  easeInOutCirc: 'cubic-bezier(.785,.135,.15,.86)',
  easeInBack: 'cubic-bezier(.6,-.28,.735,.045)',
  easeOutBack: 'cubic-bezier(.175,.885,.32,1.275)',
  easeInOutBack: 'cubic-bezier(.68,-.55,.265,1.55)',
  easeInElastic: 'cubic-bezier(.7,-.4,.8,.3)',
  easeOutElastic: 'cubic-bezier(.16,1.3,.3,1)',
  easeInOutElastic: 'cubic-bezier(.8,-.3,.2,1.3)',
  easeInBounce: 'cubic-bezier(.68,0,.9,.8)',
  easeOutBounce: 'cubic-bezier(.34,1.56,.64,1)',
  easeInOutBounce: 'cubic-bezier(.7,0,.3,1)'
};

export const CAMERA_EASINGS = Object.freeze(Object.keys(easingMap));

const instances = new WeakMap();
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const legacyEasingSamples = new Map();

function legacyEasingProgress(name, progress) {
  const t = clamp(progress, 0, 1);
  const bounceOut = (value) => {
    if (value < 1 / 2.75) return 7.5625 * value * value;
    if (value < 2 / 2.75) return 7.5625 * (value -= 1.5 / 2.75) * value + 0.75;
    if (value < 2.5 / 2.75) return 7.5625 * (value -= 2.25 / 2.75) * value + 0.9375;
    return 7.5625 * (value -= 2.625 / 2.75) * value + 0.984375;
  };
  const back = 1.70158;
  switch (name) {
    case 'linear': return t;
    case 'swing': return 0.5 - Math.cos(Math.PI * t) / 2;
    case 'easeInQuad': return t * t;
    case 'easeOutQuad': return t * (2 - t);
    case 'easeInOutQuad': return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    case 'easeInCubic': return t * t * t;
    case 'easeOutCubic': return 1 - ((1 - t) ** 3);
    case 'easeInOutCubic': return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
    case 'easeInQuart': return t ** 4;
    case 'easeOutQuart': return 1 - ((1 - t) ** 4);
    case 'easeInOutQuart': return t < 0.5 ? 8 * t ** 4 : 1 - ((-2 * t + 2) ** 4) / 2;
    case 'easeInQuint': return t ** 5;
    case 'easeOutQuint': return 1 - ((1 - t) ** 5);
    case 'easeInOutQuint': return t < 0.5 ? 16 * t ** 5 : 1 - ((-2 * t + 2) ** 5) / 2;
    case 'easeInSine': return 1 - Math.cos((t * Math.PI) / 2);
    case 'easeOutSine': return Math.sin((t * Math.PI) / 2);
    case 'easeInOutSine': return -(Math.cos(Math.PI * t) - 1) / 2;
    case 'easeInExpo': return t === 0 ? 0 : 2 ** (10 * t - 10);
    case 'easeOutExpo': return t === 1 ? 1 : 1 - (2 ** (-10 * t));
    case 'easeInOutExpo':
      if (t === 0 || t === 1) return t;
      return t < 0.5 ? (2 ** (20 * t - 10)) / 2 : (2 - (2 ** (-20 * t + 10))) / 2;
    case 'easeInCirc': return 1 - Math.sqrt(1 - t * t);
    case 'easeOutCirc': return Math.sqrt(1 - ((t - 1) ** 2));
    case 'easeInOutCirc': return t < 0.5
      ? (1 - Math.sqrt(1 - (2 * t) ** 2)) / 2
      : (Math.sqrt(1 - ((-2 * t + 2) ** 2)) + 1) / 2;
    case 'easeInBack': return (back + 1) * t ** 3 - back * t * t;
    case 'easeOutBack': return 1 + (back + 1) * (t - 1) ** 3 + back * (t - 1) ** 2;
    case 'easeInOutBack': {
      const overshoot = back * 1.525;
      return t < 0.5
        ? ((2 * t) ** 2 * ((overshoot + 1) * 2 * t - overshoot)) / 2
        : (((2 * t - 2) ** 2 * ((overshoot + 1) * (2 * t - 2) + overshoot)) + 2) / 2;
    }
    case 'easeInElastic':
      return t === 0 || t === 1 ? t : -(2 ** (10 * (t - 1))) * Math.sin((t - 1.1) * 5 * Math.PI);
    case 'easeOutElastic':
      return t === 0 || t === 1 ? t : (2 ** (-10 * t)) * Math.sin((t - 0.1) * 5 * Math.PI) + 1;
    case 'easeInOutElastic': {
      if (t === 0 || t === 1) return t;
      const doubled = t * 2;
      return doubled < 1
        ? -0.5 * (2 ** (10 * (doubled - 1))) * Math.sin((doubled - 1.1) * 5 * Math.PI)
        : 0.5 * (2 ** (-10 * (doubled - 1))) * Math.sin((doubled - 1.1) * 5 * Math.PI) + 1;
    }
    case 'easeInBounce': return 1 - bounceOut(1 - t);
    case 'easeOutBounce': return bounceOut(t);
    case 'easeInOutBounce': return t < 0.5
      ? (1 - bounceOut(1 - 2 * t)) / 2
      : (1 + bounceOut(2 * t - 1)) / 2;
    default: return null;
  }
}

function getLegacyEasingSamples(name, count = 60) {
  if (!Object.hasOwn(easingMap, name)) return null;
  const key = `${name}:${count}`;
  if (!legacyEasingSamples.has(key)) {
    legacyEasingSamples.set(key, Array.from({ length: count + 1 }, (_, index) => legacyEasingProgress(name, index / count)));
  }
  return legacyEasingSamples.get(key);
}

function sampleLegacyKeyframes(from, to, samples) {
  if (!samples) return [from, to];
  const properties = Object.keys(to);
  return samples.map((progress, index) => {
    const frame = { offset: index / (samples.length - 1) };
    properties.forEach((property) => {
      const fromValue = from[property];
      const toValue = to[property];
      const start = Number.parseFloat(fromValue);
      const end = Number.parseFloat(toValue);
      if (!Number.isFinite(start) || !Number.isFinite(end)) {
        frame[property] = progress < 1 ? fromValue : toValue;
        return;
      }
      const fromUnit = typeof fromValue === 'string' ? fromValue.match(/[a-z%]+$/i)?.[0] || '' : '';
      const toUnit = typeof toValue === 'string' ? toValue.match(/[a-z%]+$/i)?.[0] || '' : '';
      const unit = toUnit || fromUnit;
      let value = start + ((end - start) * progress);
      if (['width', 'height'].includes(property)) value = Math.max(0, value);
      frame[property] = unit ? `${value}${unit}` : value;
    });
    return frame;
  });
}

const cssColor = (value, fallback) => {
  const color = String(value ?? '').trim();
  return window.CSS?.supports?.('color', color) ? color : fallback;
};

function targetElements(target) {
  if (typeof target === 'string') return [...document.querySelectorAll(target)];
  if (target instanceof Element) return [target];
  if (target && typeof target[Symbol.iterator] === 'function') return [...target].filter((node) => node instanceof Element);
  return [];
}

function parseDimension(value, fallback) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function alignToObjectPosition(value) {
  const positions = {
    topLeft: 'left top', topCenter: 'center top', topRight: 'right top',
    centerLeft: 'left center', center: 'center center', centerRight: 'right center',
    bottomLeft: 'left bottom', bottomCenter: 'center bottom', bottomRight: 'right bottom'
  };
  return positions[value] || 'center center';
}

function shuffled(values) {
  const output = [...values];
  for (let i = output.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [output[i], output[j]] = [output[j], output[i]];
  }
  return output;
}

export class CameraSlideshow {
  constructor(element, options = {}, callback) {
    if (!(element instanceof Element)) throw new TypeError('Camera needs a DOM element.');
    if (instances.has(element)) return instances.get(element);

    this.element = element;
    this.options = { ...CAMERA_DEFAULTS, ...options };
    this.explicitOptions = new Set(Object.keys(options ?? {}));
    this.callback = typeof callback === 'function' ? callback : null;
    this.originalChildren = [...element.childNodes];
    this.originalClass = element.getAttribute('class');
    this.originalStyle = element.getAttribute('style');
    this.originalTabindex = element.getAttribute('tabindex');
    this.originalRole = element.getAttribute('role');
    this.originalAriaRole = element.getAttribute('aria-roledescription');
    this.originalAriaLabel = element.getAttribute('aria-label');
    this.abortController = new AbortController();
    this.mediaQuery = window.matchMedia?.('(max-width: 767px)');
    this.currentIndex = -1;
    this.isPlaying = this.autoplayForViewport();
    this.videoPlaybackState = null;
    this.isHovering = false;
    this.timer = null;
    this.progressTimer = null;
    this.transitioning = false;
    this.destroyed = false;
    this.slides = [];

    const sources = this.originalChildren.filter((node) => node instanceof Element && node.matches('div'));
    this.slideData = sources.map((source, index) => this.readSlide(source, index));
    if (!this.slideData.length) throw new Error('Camera needs at least one direct child div with a data-src image.');

    this.build();
    this.lastMobile = this.isMobile();
    this.isPlaying = this.autoplayForViewport();
    instances.set(element, this);
    this.bindEvents();
    this.applyOptions();
    this.loadSlide(0).then(async () => {
      if (this.destroyed) return;
      this.currentIndex = 0;
      this.showSlide(0);
      this.updateSelection();
      this.transitioning = true;
      this.element.classList.add('camerastarted', 'camerasliding');
      this.options.onStartTransition.call(this.element, -1, 0, 'simpleFade');
      const firstSlide = this.slides[0];
      if (!prefersReducedMotion() && typeof firstSlide.animate === 'function') {
        const frames = sampleLegacyKeyframes({ opacity: 0 }, { opacity: 1 }, getLegacyEasingSamples('swing'));
        const animation = firstSlide.animate(frames, { duration: 400, easing: 'linear', fill: 'both' });
        this.transitionAnimations = [animation];
        await animation.finished.then(() => undefined, () => undefined);
        if (this.destroyed) return;
        animation.cancel();
        this.transitionAnimations = [];
        firstSlide.style.opacity = '';
      }
      if (this.destroyed) return;
      this.transitioning = false;
      this.element.classList.remove('camerasliding');
      this.options.onEndTransition.call(this.element, -1, 0, 'simpleFade');
      this.callback?.call(this.element, this);
      this.playActiveVideo(this.slideData[0]);
      this.scheduleNext();
    });
  }

  readSlide(source, index) {
    const attr = (...names) => {
      for (const name of names) {
        const value = source.getAttribute(name);
        if (value !== null) return value;
      }
      return '';
    };
    const frame = source.querySelector('iframe');
    const caption = source.querySelector('.camera_caption');
    return {
      index,
      source,
      src: source.dataset.src || source.querySelector('img')?.getAttribute('src') || '',
      thumb: source.dataset.thumb || source.dataset.src || '',
      link: source.dataset.link || '',
      target: source.dataset.target || '',
      box: source.dataset.box || '',
      alt: source.dataset.alt || source.querySelector('img')?.getAttribute('alt') || `Slide ${index + 1}`,
      alignment: attr('data-alignment'),
      portrait: attr('data-portrait'),
      fx: attr('data-fx'),
      easing: attr('data-easing'),
      mobileEasing: attr('data-mobileEasing', 'data-mobile-easing'),
      mobileFx: attr('data-mobileFx', 'data-mobile-fx'),
      slideOn: attr('data-slideOn', 'data-slide-on'),
      time: attr('data-time'),
      transPeriod: attr('data-transPeriod', 'data-trans-period'),
      videoMode: attr('data-video'),
      sourceFrame: frame,
      originalFrameSrc: frame?.getAttribute('src') ?? null,
      videoSrc: frame?.getAttribute('src') || frame?.dataset.src || '',
      caption: caption ? caption.cloneNode(true) : null,
      captionInitiallyHidden: caption?.hidden || false,
      loaded: false,
      loading: null,
      naturalWidth: 0,
      naturalHeight: 0,
      image: null
    };
  }

  build() {
    const { element } = this;
    element.classList.add('camera_wrap');
    element.setAttribute('role', 'region');
    element.setAttribute('aria-roledescription', 'slideshow');
    element.setAttribute('aria-label', element.getAttribute('aria-label') || 'Camera slideshow');
    if (!element.hasAttribute('tabindex')) element.tabIndex = 0;

    this.fakeHover = document.createElement('div');
    this.fakeHover.className = 'camera_fakehover';
    this.source = document.createElement('div');
    this.source.className = 'camera_src';
    this.source.hidden = true;
    this.slideData.forEach((data) => this.source.append(data.source));
    this.slideData.forEach((data) => data.sourceFrame?.removeAttribute('src'));
    this.target = document.createElement('div');
    this.target.className = 'camera_target';
    this.target.setAttribute('aria-live', 'off');
    this.cameraCont = document.createElement('div');
    this.cameraCont.className = 'cameraCont';
    this.target.append(this.cameraCont);
    this.content = document.createElement('div');
    this.content.className = 'camera_target_content';
    this.content.setAttribute('aria-live', 'polite');
    this.contentsList = document.createElement('div');
    this.contentsList.className = 'cameraContents';
    this.content.append(this.contentsList);
    this.loader = document.createElement('div');
    this.loader.className = 'camera_loader';
    this.loader.setAttribute('aria-hidden', 'true');
    this.loadingIndicator = document.createElement('span');
    this.loadingIndicator.className = 'camera_loading_indicator';
    this.loadingIndicator.setAttribute('aria-hidden', 'true');
    this.overlayer = document.createElement('div');
    this.overlayer.className = 'camera_overlayer';
    this.commands = document.createElement('div');
    this.commands.className = 'camera_commands';
    const playButton = this.makeButton('camera_play', 'Play slideshow');
    const pauseButton = this.makeButton('camera_stop', 'Pause slideshow');
    this.setButtonIcon(playButton, 'play');
    this.setButtonIcon(pauseButton, 'pause');
    this.commands.append(playButton, pauseButton);
    this.prevButton = this.makeButton('camera_prev', 'Previous slide');
    this.nextButton = this.makeButton('camera_next', 'Next slide');
    this.setButtonIcon(this.prevButton, 'left');
    this.setButtonIcon(this.nextButton, 'right');
    this.pagination = document.createElement('nav');
    this.pagination.className = 'camera_pag';
    this.pagination.setAttribute('aria-label', 'Choose a slide');
    this.paginationList = document.createElement('ol');
    this.paginationList.className = 'camera_pag_ul';
    this.pagination.append(this.paginationList);
    this.thumbs = document.createElement('div');
    this.thumbs.className = 'camera_thumbs_cont';
    this.thumbViewport = document.createElement('div');
    this.thumbViewport.className = 'camera_thumbs_viewport';
    this.thumbList = document.createElement('ol');
    this.thumbList.className = 'camera_thumbs_list';
    this.thumbViewport.append(this.thumbList);
    this.thumbViewport.addEventListener('scroll', () => this.updateThumbArrows(), { passive: true });
    this.thumbPrev = this.makeButton('camera_prevThumbs', 'Scroll thumbnails backward');
    this.thumbNext = this.makeButton('camera_nextThumbs', 'Scroll thumbnails forward');
    this.setButtonIcon(this.thumbPrev, 'left');
    this.setButtonIcon(this.thumbNext, 'right');
    this.thumbs.append(this.thumbPrev, this.thumbViewport, this.thumbNext);
    this.status = document.createElement('span');
    this.status.className = 'camera_status';
    this.status.setAttribute('aria-live', 'polite');

    this.fakeHover.append(this.source, this.target, this.overlayer, this.content, this.loader, this.loadingIndicator,
      this.commands, this.prevButton, this.nextButton, this.status);
    element.replaceChildren(this.fakeHover, this.pagination, this.thumbs);

    this.slideData.forEach((data, index) => {
      const slide = document.createElement('div');
      slide.className = `cameraSlide cameraSlide_${index}`;
      slide.dataset.index = String(index);
      slide.setAttribute('aria-hidden', 'true');
      const image = document.createElement('img');
      image.className = 'imgLoaded';
      image.alt = data.alt;
      image.decoding = 'async';
      image.draggable = false;
      image.style.objectPosition = alignToObjectPosition(data.alignment || this.options.alignment);
      image.style.objectFit = (data.portrait !== '' ? data.portrait === 'true' : Boolean(this.options.portrait)) ? 'contain' : 'cover';
      slide.append(image);
      this.cameraCont.append(slide);
      data.slide = slide;
      data.image = image;
      this.slides.push(slide);

      const content = document.createElement('div');
      content.className = `cameraContent cameraContent_${index}`;
      content.setAttribute('aria-hidden', 'true');
      if (data.link) {
        const link = document.createElement('a');
        link.className = 'camera_link';
        link.href = data.link;
        link.target = data.target || '_blank';
        if (link.target === '_blank') link.rel = 'noopener noreferrer';
        if (data.box) link.dataset.box = data.box;
        link.setAttribute('aria-label', `Open link for slide ${index + 1}`);
        content.append(link);
      }
      if (data.caption) {
        const caption = data.caption;
        if (!caption.firstElementChild || caption.children.length !== 1) {
          const inner = document.createElement('div');
          while (caption.firstChild) inner.append(caption.firstChild);
          caption.append(inner);
        }
        content.append(caption);
        data.captionNode = caption;
      }
      if (data.videoSrc) {
        if (!data.captionNode) {
          const caption = document.createElement('div');
          caption.className = 'camera_caption camera_video_caption';
          caption.append(document.createElement('div'));
          content.append(caption);
          data.captionNode = caption;
        }
        const video = document.createElement('div');
        video.className = 'camera_video';
        const play = document.createElement('button');
        play.className = 'camera_video_trigger';
        play.type = 'button';
        play.setAttribute('aria-label', 'Play embedded video');
        this.setButtonIcon(play, 'play');
        const playLabel = document.createElement('span');
        playLabel.textContent = 'Play video';
        play.append(playLabel);
        const closeVideo = this.makeButton('camera_video_close', 'Close video and return to slide');
        this.setButtonIcon(closeVideo, 'close');
        closeVideo.hidden = true;
        const frame = document.createElement('iframe');
        frame.title = `Video for slide ${index + 1}`;
        frame.allow = 'autoplay; encrypted-media; picture-in-picture';
        frame.allowFullscreen = true;
        frame.dataset.src = data.videoSrc;
        frame.loading = 'lazy';
        data.captionNode.firstElementChild.append(play);
        video.append(closeVideo, frame);
        content.append(video);
        data.videoNode = video;
        data.videoCloseButton = closeVideo;
      }
      this.contentsList.append(content);
      data.content = content;

      const page = document.createElement('li');
      page.className = `pag_nav_${index}`;
      const pageButton = this.makeButton('camera_page', `Show slide ${index + 1}`, String(index + 1));
      if (data.thumb) {
        const preview = document.createElement('img');
        preview.className = 'camera_thumb camera_page_thumb';
        preview.src = data.thumb;
        preview.alt = '';
        preview.loading = 'lazy';
        pageButton.append(preview);
        const arrow = document.createElement('span');
        arrow.className = 'thumb_arrow';
        pageButton.append(arrow);
      }
      page.append(pageButton);
      this.paginationList.append(page);
      data.page = page;
      data.pageButton = pageButton;

      const thumb = document.createElement('li');
      thumb.className = `pix_thumb pix_thumb_${index}`;
      const thumbButton = this.makeButton('camera_thumb_button', `Show slide ${index + 1}`, '');
      if (data.thumb) {
        const img = document.createElement('img');
        img.className = 'camera_thumb';
        img.src = data.thumb;
        img.alt = '';
        img.loading = 'lazy';
        thumbButton.append(img);
      } else {
        thumbButton.textContent = String(index + 1);
      }
      thumb.append(thumbButton);
      this.thumbList.append(thumb);
      data.thumbButton = thumbButton;
      data.thumbItem = thumb;
    });
  }

  makeButton(className, label, text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.setAttribute('aria-label', label);
    button.title = label;
    if (text) button.textContent = text;
    return button;
  }

  setButtonIcon(button, icon) {
    const namespace = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '24');
    svg.setAttribute('height', '24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (icon === 'play') {
      const shape = document.createElementNS(namespace, 'path');
      shape.setAttribute('d', 'M8 5.5v13l10-6.5z');
      shape.setAttribute('fill', 'currentColor');
      svg.append(shape);
    } else if (icon === 'pause') {
      for (const x of [7, 14]) {
        const bar = document.createElementNS(namespace, 'rect');
        bar.setAttribute('x', String(x));
        bar.setAttribute('y', '5');
        bar.setAttribute('width', '3');
        bar.setAttribute('height', '14');
        bar.setAttribute('rx', '1');
        bar.setAttribute('fill', 'currentColor');
        svg.append(bar);
      }
    } else if (icon === 'close') {
      for (const points of ['6 6 18 18', '18 6 6 18']) {
        const line = document.createElementNS(namespace, 'line');
        const [x1, y1, x2, y2] = points.split(' ');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', 'currentColor');
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-linecap', 'round');
        svg.append(line);
      }
    } else {
      const points = {
        left: '15 18 9 12 15 6',
        right: '9 18 15 12 9 6',
        up: '18 15 12 9 6 15',
        down: '6 9 12 15 18 9'
      }[icon] || '15 18 9 12 15 6';
      const chevron = document.createElementNS(namespace, 'polyline');
      chevron.setAttribute('points', points);
      chevron.setAttribute('fill', 'none');
      chevron.setAttribute('stroke', 'currentColor');
      chevron.setAttribute('stroke-width', '1.8');
      chevron.setAttribute('stroke-linecap', 'round');
      chevron.setAttribute('stroke-linejoin', 'round');
      svg.append(chevron);
    }
    button.querySelectorAll(':scope > svg').forEach((existingIcon) => existingIcon.remove());
    button.prepend(svg);
  }

  bindEvents() {
    const { signal } = this.abortController;
    this.element.addEventListener('click', (event) => {
      const clickedLink = event.target instanceof Element ? event.target.closest('a') : null;
      if (clickedLink && clickedLink === this.suppressedLinkClick) {
        this.suppressedLinkClick = null;
        event.preventDefault();
        return;
      }
      const button = event.target.closest('button');
      if (!this.element.contains(event.target)) return;
      if (!button) {
        if (this.options.pauseOnClick && event.target.closest('.camera_target,.camera_target_content')) this.pause();
        return;
      }
      if (!this.element.contains(button)) return;
      if (button.classList.contains('camera_prev')) this.prev();
      else if (button.classList.contains('camera_next')) this.next();
      else if (button.classList.contains('camera_play')) this.play();
      else if (button.classList.contains('camera_stop')) this.pause();
      else if (button.classList.contains('camera_page') || button.classList.contains('camera_thumb_button')) {
        const item = button.closest('li');
        const index = item ? [...item.parentElement.children].indexOf(item) : -1;
        if (index >= 0) this.goTo(index);
      } else if (button.classList.contains('camera_prevThumbs')) this.scrollThumbs(-1);
      else if (button.classList.contains('camera_nextThumbs')) this.scrollThumbs(1);
      else if (button.classList.contains('camera_video_trigger')) this.playVideo(button);
      else if (button.classList.contains('camera_video_close')) {
        const data = this.slideData.find((slide) => slide.videoNode === button.closest('.camera_video'));
        this.stopVideo(data, true);
      }
    }, { signal });

    this.fakeHover.addEventListener('pointerenter', (event) => {
      if (this.options.hover && event.pointerType !== 'touch') {
        this.isHovering = true;
        this.clearTimers();
        this.element.classList.add('hovered');
      }
    }, { signal });
    this.fakeHover.addEventListener('pointerleave', (event) => {
      if (this.options.hover && event.pointerType !== 'touch') {
        this.isHovering = false;
        this.element.classList.remove('hovered');
        this.scheduleNext();
      }
    }, { signal });
    this.fakeHover.addEventListener('contextmenu', (event) => {
      if (this.options.overlayer) event.preventDefault();
    }, { signal });

    this.element.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); this.next(); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); this.prev(); }
      if (event.key === ' ') { event.preventDefault(); this.isPlaying ? this.pause() : this.play(); }
    }, { signal });

    let startX = null;
    let startLink = null;
    this.fakeHover.addEventListener('pointerdown', (event) => {
      if (event.target instanceof Element && event.target.closest('button')) {
        startX = null;
        startLink = null;
        return;
      }
      startX = event.clientX;
      startLink = event.target instanceof Element ? event.target.closest('a') : null;
      if (event.pointerType === 'touch') {
        this.element.classList.add('camera_touch_controls');
        window.setTimeout(() => this.element.classList.remove('camera_touch_controls'), 2500);
      }
    }, { signal, passive: true });
    this.fakeHover.addEventListener('pointerup', (event) => {
      if (startX === null) return;
      const delta = event.clientX - startX;
      startX = null;
      const link = startLink;
      startLink = null;
      if (Math.abs(delta) > 50) {
        if (link) {
          this.suppressedLinkClick = link;
          window.setTimeout(() => {
            if (this.suppressedLinkClick === link) this.suppressedLinkClick = null;
          }, 500);
          event.preventDefault();
        }
        (delta < 0 ? this.next() : this.prev());
      }
    }, { signal });
    this.fakeHover.addEventListener('pointercancel', () => {
      startX = null;
      startLink = null;
    }, { signal });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clearTimers();
      else this.scheduleNext();
    }, { signal });
    this.mediaQuery?.addEventListener?.('change', () => this.handleResponsiveChange(), { signal });
    if ('ResizeObserver' in window) {
      this.resizeObserver = new ResizeObserver(() => this.handleResponsiveChange());
      this.resizeObserver.observe(this.element);
    } else {
      window.addEventListener('resize', () => this.handleResponsiveChange(), { signal, passive: true });
    }
  }

  isMobile() {
    return Boolean(this.mediaQuery?.matches || (this.target?.clientWidth > 0 && this.target.clientWidth <= 767));
  }

  autoplayForViewport() {
    return Boolean(this.isMobile() && this.options.mobileAutoAdvance !== ''
      ? this.options.mobileAutoAdvance
      : this.options.autoAdvance);
  }

  handleResponsiveChange() {
    const mobile = this.isMobile();
    if (mobile !== this.lastMobile) {
      this.lastMobile = mobile;
      if (!this.userPlaybackOverride) this.isPlaying = this.autoplayForViewport();
      this.applyOptions();
    } else {
      this.resize();
    }
  }

  applyOptions() {
    const options = this.options;
    const mobile = this.isMobile();
    const captionEasingName = mobile && options.mobileEasing ? options.mobileEasing : options.easing;
    this.content.style.setProperty('--camera-caption-easing', easingMap[captionEasingName] || captionEasingName || 'ease-out');
    if (this.explicitOptions.has('captionBgColor') && options.captionBgColor != null) {
      this.element.style.setProperty('--camera-caption-bg', cssColor(options.captionBgColor, 'transparent'));
    } else {
      this.element.style.removeProperty('--camera-caption-bg');
    }
    const imageBrightness = Number(options.imageBrightness);
    const normalizedImageBrightness = Number.isFinite(imageBrightness) ? clamp(imageBrightness, 0, 100) : 100;
    this.element.style.setProperty('--camera-image-brightness', String(normalizedImageBrightness) + '%');
    const navigationHover = mobile && options.mobileNavHover !== '' ? options.mobileNavHover : options.navigationHover;
    this.element.classList.toggle('camera_navigation_hover', Boolean(navigationHover));
    this.element.classList.toggle('camera_controls_on_hover', Boolean(options.controlsOnHover));
    const paginationInside = Boolean(options.paginationInside);
    this.element.classList.toggle('camera_pagination_inside', paginationInside);
    if (paginationInside) this.fakeHover.append(this.pagination);
    else this.element.insertBefore(this.pagination, this.thumbs);
    this.element.classList.toggle('camera_no_overlayer', !options.overlayer);
    this.overlayer.hidden = !options.overlayer;
    this.prevButton.hidden = this.nextButton.hidden = !options.navigation;
    this.commands.hidden = !options.playPause;
    this.pagination.hidden = !options.pagination;
    const showThumbnails = Boolean(options.thumbnails && (!mobile || options.mobileThumbnails));
    this.thumbs.hidden = !showThumbnails;
    this.element.classList.toggle('camera_has_thumbs', showThumbnails);
    this.element.classList.toggle('camera_has_pagination', Boolean(options.pagination));
    const thumbnailPositions = ['top', 'bottom', 'left', 'right'];
    const paginationPositions = ['top', 'bottom'];
    const playPausePositions = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'];
    this.element.dataset.thumbnailsPosition = thumbnailPositions.includes(options.thumbnailsPosition) ? options.thumbnailsPosition : 'bottom';
    this.element.dataset.paginationPosition = paginationPositions.includes(options.paginationPosition) ? options.paginationPosition : 'bottom';
    this.element.dataset.playPausePosition = playPausePositions.includes(options.playPausePosition) ? options.playPausePosition : 'topLeft';
    const radiusValue = typeof options.controlRadius === 'number'
      ? `${Math.max(0, options.controlRadius)}px`
      : String(options.controlRadius ?? '0px').trim();
    const controlRadius = /^(?:0|(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|%|vw|vh))$/i.test(radiusValue)
      ? radiusValue
      : '0px';
    this.element.style.setProperty('--camera-control-radius', controlRadius);
    const videoButtonRadiusValue = typeof options.videoButtonRadius === 'number'
      ? `${Math.max(0, options.videoButtonRadius)}px`
      : String(options.videoButtonRadius ?? '4px').trim();
    const videoButtonRadius = /^(?:0|(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|%|vw|vh))$/i.test(videoButtonRadiusValue)
      ? videoButtonRadiusValue
      : '4px';
    this.element.style.setProperty('--camera-video-button-radius', videoButtonRadius);
    this.element.style.setProperty('--camera-control-bg', cssColor(options.controlBgColor, '#000000'));
    this.element.style.setProperty('--camera-control-fg', cssColor(options.controlColor, '#ffffff'));
    this.element.style.setProperty('--camera-control-border-color', cssColor(options.controlBorderColor, 'rgba(255, 255, 255, .35)'));
    const controlOpacity = Number(options.controlOpacity);
    const normalizedControlOpacity = clamp(Number.isFinite(controlOpacity) ? controlOpacity : 1, 0, 1);
    this.element.style.setProperty('--camera-control-opacity', String(normalizedControlOpacity));
    if (this.explicitOptions.has('controlOpacity') && normalizedControlOpacity < 1) {
      this.element.style.setProperty('--camera-navigation-rest-opacity', String(normalizedControlOpacity));
    } else {
      this.element.style.removeProperty('--camera-navigation-rest-opacity');
    }
    this.element.style.setProperty('--camera-control-hover-bg', cssColor(options.controlHoverBgColor, '#ffffff'));
    this.element.style.setProperty('--camera-control-hover-fg', cssColor(options.controlHoverColor, '#000000'));
    this.element.style.setProperty('--camera-control-hover-border', cssColor(options.controlHoverBorderColor, '#000000'));
    const controlHoverOpacity = Number(options.controlHoverOpacity);
    this.element.style.setProperty('--camera-control-hover-opacity', String(clamp(Number.isFinite(controlHoverOpacity) ? controlHoverOpacity : 1, 0, 1)));
    const borderWidth = Number(options.controlBorderWidth);
    this.element.style.setProperty('--camera-control-border-width', `${clamp(Number.isFinite(borderWidth) ? borderWidth : 1, 0, 4)}px`);
    const navigationSize = Number(options.navigationSize);
    this.element.style.setProperty('--camera-control-size', `${clamp(Number.isFinite(navigationSize) ? navigationSize : 30, 24, 80)}px`);
    const controlIconSize = Number(options.controlIconSize);
    this.element.style.setProperty('--camera-control-icon-size', `${clamp(Number.isFinite(controlIconSize) ? controlIconSize : 18, 8, 40)}px`);
    const thumbWidth = clamp(Number(options.thumbnailSize) || 96, 56, 180);
    this.element.style.setProperty('--camera-thumb-width', `${thumbWidth}px`);
    this.element.style.setProperty('--camera-thumb-height', `${Math.round(thumbWidth * 0.625)}px`);
    this.element.style.setProperty('--camera-thumb-rail-width', `${Math.round(thumbWidth + 24)}px`);
    this.element.style.setProperty('--camera-play-size', `${clamp(Number(options.playPauseSize) || 30, 30, 64)}px`);
    const dotSize = clamp(Number(options.paginationSize) || 7, 4, 14);
    this.element.style.setProperty('--camera-pagination-dot-size', `${dotSize}px`);
    this.element.style.setProperty('--camera-pagination-current-size', `${Math.round(dotSize * 2.3)}px`);
    this.element.style.setProperty('--camera-pagination-color', cssColor(options.paginationColor, '#566663'));
    const paginationActiveColor = String(options.paginationActiveColor ?? '').trim();
    if (paginationActiveColor) this.element.style.setProperty('--camera-pagination-active-color', cssColor(paginationActiveColor, '#85ddc8'));
    else this.element.style.removeProperty('--camera-pagination-active-color');
    const paginationGap = Number(options.paginationGap);
    this.element.style.setProperty('--camera-pagination-gap', `${clamp(Number.isFinite(paginationGap) ? paginationGap : 4, 0, 16)}px`);
    const isVerticalThumbs = ['left', 'right'].includes(this.element.dataset.thumbnailsPosition);
    this.setButtonIcon(this.thumbPrev, isVerticalThumbs ? 'up' : 'left');
    this.setButtonIcon(this.thumbNext, isVerticalThumbs ? 'down' : 'right');
    this.isHovering = Boolean(options.hover && this.fakeHover.matches(':hover'));
    this.element.classList.toggle('hovered', this.isHovering);
    this.loader.dataset.type = ['pie', 'bar', 'none'].includes(options.loader) ? options.loader : 'none';
    this.loader.dataset.position = options.barPosition;
    this.loader.dataset.direction = options.barDirection;
    this.loader.style.setProperty('--camera-loader-color', options.loaderColor);
    this.loader.style.setProperty('--camera-loader-bg', options.loaderBgColor);
    this.loader.style.setProperty('--camera-loader-opacity', String(options.loaderOpacity));
    this.loader.style.setProperty('--camera-loader-stroke', `${Math.max(1, Number(options.loaderStroke) || 7)}px`);
    this.loader.style.setProperty('--camera-loader-padding', `${Math.max(0, Number(options.loaderPadding) || 0)}px`);
    this.loader.style.setProperty('--camera-pie-size', `${Math.max(20, Number(options.pieDiameter) || 38)}px`);
    this.loader.style.setProperty('--camera-ring-width', `${Math.max(1, Math.min(Number(options.loaderStroke) || 7, Number(options.pieDiameter) / 2 || 19))}px`);
    this.loader.dataset.piePosition = options.piePosition;
    this.loadingIndicator.hidden = !options.loadingSpinner;
    this.loadingIndicator.style.setProperty('--camera-loader-color', cssColor(options.loaderColor, '#eeeeee'));
    this.loadingIndicator.style.setProperty('--camera-loader-opacity', String(options.loaderOpacity));
    this.loadingIndicator.style.setProperty('--camera-loading-size', `${Math.max(20, Number(options.pieDiameter) || 38)}px`);
    this.loadingIndicator.style.setProperty('--camera-ring-width', `${Math.max(1, Math.min(Number(options.loaderStroke) || 7, Number(options.pieDiameter) / 2 || 19))}px`);
    this.slideData.forEach((data) => {
      if (!data.image || !data.loaded) return;
      data.image.style.objectPosition = alignToObjectPosition(data.alignment || options.alignment);
      data.image.style.objectFit = (data.portrait !== '' ? data.portrait === 'true' : Boolean(options.portrait)) ? 'contain' : 'cover';
    });
    this.element.style.setProperty('--camera-min-height', options.minHeight || '0px');
    this.setHeight(options.height);
    this.element.style.setProperty('--camera-loader-progress', '0');
    this.updateSelection();
    this.resize();
    this.scheduleNext();
  }

  setHeight(height) {
    const value = String(height ?? '50%').trim();
    this.element.style.height = '';
    this.element.style.aspectRatio = '';
    this.fakeHover.style.height = '';
    this.fakeHover.style.aspectRatio = '';
    if (value === 'auto') {
      this.element.classList.add('camera_height_auto');
    } else if (value.includes('%')) {
      this.element.classList.remove('camera_height_auto');
      const ratio = Math.max(10, parseDimension(value, 50));
      this.fakeHover.style.aspectRatio = `100 / ${ratio}`;
    } else {
      this.element.classList.remove('camera_height_auto');
      this.fakeHover.style.height = value.match(/(px|vh|vw|rem|em)$/) ? value : `${parseDimension(value, 360)}px`;
    }
  }

  resize() {
    if (!this.element || this.destroyed) return;
    const width = this.target.clientWidth || this.element.clientWidth;
    if (!width) return;
    const height = this.target.clientHeight || Math.max(1, width * 0.5);
    this.element.style.setProperty('--camera-width', `${width}px`);
    this.element.style.setProperty('--camera-height', `${height}px`);
    if (this.options.height === 'auto' && this.currentIndex >= 0) {
      const data = this.slideData[this.currentIndex];
      if (data.naturalWidth && data.naturalHeight) {
        this.fakeHover.style.aspectRatio = `${data.naturalWidth} / ${data.naturalHeight}`;
      }
    }
    this.updateThumbArrows();
  }

  loadSlide(index) {
    const data = this.slideData[index];
    if (data.loaded) return Promise.resolve(data);
    if (data.loading) return data.loading;
    this.options.onStartLoading.call(this.element, index, data.src);
    data.loading = new Promise((resolve) => {
      let completed = false;
      const finish = (success, naturalWidth = 0, naturalHeight = 0) => {
        if (completed) return;
        completed = true;
        data.loaded = success;
        data.naturalWidth = naturalWidth;
        data.naturalHeight = naturalHeight;
        data.image.classList.toggle('camera_image_error', !success);
        if (success) {
          data.image.src = data.src;
          data.image.style.objectPosition = alignToObjectPosition(data.alignment || this.options.alignment);
          data.image.style.objectFit = (data.portrait !== '' ? data.portrait === 'true' : Boolean(this.options.portrait)) ? 'contain' : 'cover';
          if (this.options.height === 'auto' && index === 0 && naturalWidth && naturalHeight) {
            this.fakeHover.style.aspectRatio = `${naturalWidth} / ${naturalHeight}`;
            this.resize();
          }
        } else {
          data.image.removeAttribute('src');
          data.slide.classList.add('camera_image_missing');
        }
        data.loading = null;
        this.loadingIndicator.classList.remove('is-loading');
        this.options.onLoaded.call(this.element, index, data.src, success);
        resolve(data);
      };
      if (!data.src) { finish(false); return; }
      this.loader.classList.remove('is-visible');
      this.loadingIndicator.classList.add('is-loading');
      const probe = new Image();
      probe.onload = () => finish(true, probe.naturalWidth, probe.naturalHeight);
      probe.onerror = () => finish(false);
      probe.src = data.src;
      if (probe.complete && probe.naturalWidth) finish(true, probe.naturalWidth, probe.naturalHeight);
    });
    return data.loading;
  }

  showSlide(index) {
    this.slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('cameracurrent', active);
      slide.classList.remove('cameranext');
      slide.setAttribute('aria-hidden', String(!active));
      this.slideData[i].content.classList.toggle('cameracurrent', active);
      this.slideData[i].content.setAttribute('aria-hidden', String(!active));
      if (this.slideData[i].captionNode) {
        this.slideData[i].captionNode.querySelectorAll('.moveFromLeft,.moveFromRight,.moveFromTop,.moveFromBottom,.fadeIn,.fadeFromLeft,.fadeFromRight,.fadeFromTop,.fadeFromBottom').forEach((node) => {
          const customEasing = node.getAttribute('data-easing');
          if (customEasing) node.style.setProperty('--camera-caption-easing', easingMap[customEasing] || customEasing);
          node.style.visibility = active ? '' : 'hidden';
        });
      }
    });
    this.currentIndex = index;
    this.status.textContent = `Slide ${index + 1} of ${this.slideData.length}`;
    this.updateSelection();
    this.resize();
    this.setImageMotion(index);
  }

  setImageMotion(index) {
    const directions = ['panLeft', 'panRight', 'panUp', 'panDown'];
    this.slideData.forEach((data) => {
      data.slide.classList.remove(...directions.map((direction) => `camera_image_motion_${direction}`));
      data.image.style.removeProperty('--camera-image-motion-duration');
    });
    const direction = this.options.imageMotion;
    const data = this.slideData[index];
    if (!data?.loaded || !directions.includes(direction) || prefersReducedMotion()) return;
    const duration = this.currentTiming(data).time;
    if (duration <= 0) return;
    data.image.style.setProperty('--camera-image-motion-duration', `${duration}ms`);
    data.slide.classList.add(`camera_image_motion_${direction}`);
  }

  setCaptionsHidden(hidden) {
    this.slideData.forEach((data) => {
      if (data.captionNode) data.captionNode.hidden = hidden || data.captionInitiallyHidden;
    });
  }

  updateSelection() {
    this.slideData.forEach((data, index) => {
      const active = index === this.currentIndex;
      data.page.classList.toggle('cameracurrent', active);
      data.thumbItem.classList.toggle('cameracurrent', active);
      data.pageButton.setAttribute('aria-current', active ? 'true' : 'false');
      data.thumbButton.setAttribute('aria-current', active ? 'true' : 'false');
      data.thumbButton.querySelector('img')?.classList.toggle('camera_thumb_active', active);
    });
    this.commands.querySelector('.camera_play').hidden = this.isPlaying;
    this.commands.querySelector('.camera_stop').hidden = !this.isPlaying;
    this.ensureThumbVisible();
  }

  resolveSlideOption(data, key, fallback) {
    const value = data[key];
    return value && value !== 'default' ? value : fallback;
  }

  currentFx(data) {
    const mobileFx = this.resolveSlideOption(data, 'mobileFx', this.options.mobileFx);
    let effects = (this.isMobile() && mobileFx && mobileFx !== 'default' ? mobileFx : this.resolveSlideOption(data, 'fx', this.options.fx))
      .split(',').map((fx) => fx.trim()).filter(Boolean);
    if (!effects.length || effects.includes('random')) effects = CAMERA_EFFECTS;
    return effects.length > 1 ? shuffled(effects)[0] : effects[0];
  }

  currentTiming(data) {
    const easing = this.isMobile()
      ? (this.resolveSlideOption(data, 'mobileEasing', this.options.mobileEasing) || this.resolveSlideOption(data, 'easing', this.options.easing))
      : this.resolveSlideOption(data, 'easing', this.options.easing);
    let slideOn = this.resolveSlideOption(data, 'slideOn', this.options.slideOn);
    if (slideOn === 'random') slideOn = Math.random() < 0.5 ? 'next' : 'prev';
    const slideTime = Number.parseFloat(data.time);
    const transitionPeriod = Number.parseFloat(data.transPeriod);
    return {
      easingName: easing,
      easing: easingMap[easing] || easing || 'ease-in-out',
      slideOn: slideOn === 'prev' ? 'prev' : 'next',
      time: Math.max(0, data.time !== '' && Number.isFinite(slideTime) ? slideTime : Number(this.options.time) || 0),
      duration: Math.max(0, data.transPeriod !== '' && Number.isFinite(transitionPeriod) ? transitionPeriod : Number(this.options.transPeriod) || 0)
    };
  }

  async goTo(index) {
    if (this.destroyed || this.transitioning || this.slideData.length < 2 || this.currentIndex < 0) return;
    const nextIndex = (index + this.slideData.length) % this.slideData.length;
    if (nextIndex === this.currentIndex) return;
    this.clearTimers();
    this.transitioning = true;
    const nextData = this.slideData[nextIndex];
    try {
      await this.loadSlide(nextIndex);
    } catch (error) {
      this.transitioning = false;
      this.scheduleNext();
      throw error;
    }
    if (this.destroyed) return;
    this.stopVideo(this.slideData[this.currentIndex]);
    this.element.classList.add('camerasliding');
    this.setCaptionsHidden(true);
    const oldIndex = this.currentIndex;
    const oldSlide = this.slides[oldIndex];
    const nextSlide = this.slides[nextIndex];
    const fx = this.currentFx(nextData);
    const timing = this.currentTiming(nextData);
    const duration = prefersReducedMotion() ? 0 : timing.duration;
    this.options.onStartTransition.call(this.element, oldIndex, nextIndex, fx);
    nextSlide.classList.add('cameranext');
    nextSlide.style.visibility = 'visible';
    const nextSlideOnTop = !fx.startsWith('scroll') && timing.slideOn === 'prev';
    nextSlide.style.zIndex = nextSlideOnTop ? '2' : '0';
    oldSlide.style.zIndex = '1';
    this.transitionAnimations = [];
    const cleanup = await this.runTransition({ fx, timing, duration, oldSlide, nextSlide, oldIndex, nextIndex });
    if (this.destroyed) return;
    oldSlide.style.visibility = 'hidden';
    oldSlide.style.zIndex = '';
    nextSlide.style.zIndex = '';
    nextSlide.style.visibility = 'visible';
    this.showSlide(nextIndex);
    this.setCaptionsHidden(false);
    this.target.querySelectorAll('.camera_transition_tiles,.camera_transition_layer').forEach((node) => node.remove());
    if (typeof cleanup === 'function') cleanup();
    this.transitionAnimations.forEach((animation) => animation.cancel());
    this.transitionAnimations = [];
    this.transitioning = false;
    this.element.classList.remove('camerasliding');
    this.playActiveVideo(nextData);
    this.options.onEndTransition.call(this.element, oldIndex, nextIndex, fx);
    this.scheduleNext();
  }

  runTransition({ fx, timing, duration, oldSlide, nextSlide, oldIndex, nextIndex }) {
    const finishDuration = (time) => new Promise((resolve) => window.setTimeout(resolve, time));
    if (!duration || typeof oldSlide.animate !== 'function') return finishDuration(duration);
    const samples = getLegacyEasingSamples(timing.easingName);
    const animate = (element, from, to, options = {}) => {
      const animation = element.animate(sampleLegacyKeyframes(from, to, samples), {
        duration: Math.max(0, options.duration ?? duration),
        delay: Math.max(0, options.delay ?? 0),
        easing: samples ? 'linear' : timing.easing,
        fill: 'both'
      });
      this.transitionAnimations.push(animation);
      return animation.finished.then(() => undefined, () => undefined);
    };

    if (fx.startsWith('scroll')) {
      const tile = this.makeTransitionTiles(nextSlide, 1, 1)[0];
      let offsetX = 0;
      let offsetY = 0;
      if (fx === 'scrollRight') offsetX = -tile.stageWidth;
      if (fx === 'scrollLeft') offsetX = tile.stageWidth;
      if (fx === 'scrollTop') offsetY = tile.stageHeight;
      if (fx === 'scrollBottom') offsetY = -tile.stageHeight;
      if (fx === 'scrollHorz') {
        const lastIndex = this.slideData.length - 1;
        if (oldIndex === 0 && nextIndex === lastIndex) offsetX = -tile.stageWidth;
        else if (oldIndex < nextIndex || (oldIndex === lastIndex && nextIndex === 0)) offsetX = tile.stageWidth;
        else offsetX = -tile.stageWidth;
      }
      tile.element.style.marginLeft = `${offsetX}px`;
      tile.element.style.marginTop = `${offsetY}px`;
      const enter = animate(tile.element, {
        width: `${tile.stageWidth}px`,
        height: `${tile.stageHeight}px`,
        marginLeft: `${offsetX}px`,
        marginTop: `${offsetY}px`
      }, {
        width: `${tile.width}px`,
        height: `${tile.height}px`,
        marginLeft: '0px',
        marginTop: '0px'
      });
      const leave = animate(oldSlide, { marginLeft: '0px', marginTop: '0px' }, {
        marginLeft: `${-offsetX}px`,
        marginTop: `${-offsetY}px`
      });
      return Promise.all([enter, leave]).then(() => () => {
        oldSlide.style.marginLeft = '0px';
        oldSlide.style.marginTop = '0px';
      });
    }

    const { columns, rows } = this.gridSize(fx);
    const sourceSlide = timing.slideOn === 'prev' ? oldSlide : nextSlide;
    const tiles = this.makeTransitionTiles(sourceSlide, columns, rows);
    const order = this.effectOrder(fx, columns, rows);
    const gridDifference = Number(this.options.gridDifference) || 0;
    let difference = 0;
    let couples = 1;
    if (fx === 'stampede') difference = -duration;
    else if (['mosaic', 'mosaicReverse', 'mosaicSpiral', 'mosaicSpiralReverse', 'topLeftBottomRight', 'bottomRightTopLeft', 'bottomLeftTopRight', 'topRightBottomLeft'].includes(fx)) difference = gridDifference;
    if (fx === 'mosaicSpiral' || fx === 'mosaicSpiralReverse') couples = 1.7;
    if (['topLeftBottomRight', 'bottomRightTopLeft', 'bottomLeftTopRight', 'topRightBottomLeft'].includes(fx)) couples = 6;
    const blockCount = Math.max(1, columns * rows);
    const blockDuration = Math.max(0, duration - difference);
    const initialOpacity = this.options.opacityOnGrid ? 0 : 1;
    const promises = order.sequence.map((tileIndex, sequenceIndex) => {
      const tile = tiles[tileIndex];
      const { width, height, stageWidth, stageHeight } = tile;
      const final = { width: `${width}px`, height: `${height}px`, marginLeft: '0px', marginTop: '0px', opacity: 1 };
      const initial = { width: '0px', height: '0px', marginLeft: '0px', marginTop: '0px', opacity: initialOpacity };

      if (fx.startsWith('curtain')) {
        initial.width = `${width}px`;
        if (fx.includes('Slice')) initial.marginTop = tile.index % 2 === 0 ? `${height}px` : `${-height}px`;
        else initial.marginTop = fx.includes('Bottom') ? `${height}px` : `${-height}px`;
      } else if (fx.startsWith('blindCurtain')) {
        initial.height = `${height}px`;
        if (fx.includes('Slice')) initial.marginLeft = tile.index % 2 === 0 ? `${-width}px` : `${width}px`;
        else initial.marginLeft = fx.includes('Right') ? `${width}px` : `${-width}px`;
      } else if (fx === 'stampede') {
        initial.marginLeft = `${(stageWidth * 0.2) * ((sequenceIndex % columns) - (columns - Math.floor(columns / 2)))}px`;
        initial.marginTop = `${(stageHeight * 0.2) * (Math.floor(sequenceIndex / columns) + 1 - (rows - Math.floor(rows / 2)))}px`;
      } else if (fx === 'mosaicReverse' || fx === 'bottomRightTopLeft') {
        initial.marginLeft = `${width}px`;
        initial.marginTop = `${height}px`;
      } else if (fx === 'mosaicRandom' || fx === 'mosaicSpiral' || fx === 'mosaicSpiralReverse') {
        initial.marginLeft = `${width * 0.5}px`;
        initial.marginTop = `${height * 0.5}px`;
      } else if (fx === 'bottomLeftTopRight') {
        initial.marginTop = `${height}px`;
      } else if (fx === 'topRightBottomLeft') {
        initial.marginLeft = `${width}px`;
      }

      if (fx === 'simpleFade') {
        initial.width = `${stageWidth}px`;
        initial.height = `${stageHeight}px`;
        initial.marginLeft = '0px';
        initial.marginTop = '0px';
        initial.opacity = 0;
      }

      const backwards = timing.slideOn === 'prev';
      const from = backwards ? final : initial;
      const to = backwards ? initial : final;
      const delay = (((duration + difference) / blockCount) * order.delays[sequenceIndex] * couples) * 0.5;
      return animate(tile.element, from, to, { duration: blockDuration, delay });
    });
    return Promise.all(promises);
  }

  gridSize(fx) {
    const columns = Math.max(1, Number(this.options.cols) || 1);
    const rows = Math.max(1, Number(this.options.rows) || 1);
    if (fx === 'simpleFade' || fx.startsWith('scroll')) return { columns: 1, rows: 1 };
    // Camera v1 draws curtain effects as one strip. Their sliced option controls
    // the number of blocks along that strip; the regular grid option is ignored.
    if (fx.startsWith('curtain')) {
      return {
        columns: Math.max(1, Number(this.options.slicedCols) || columns),
        rows: 1
      };
    }
    // Blind curtain effects are one vertical strip, with blocks stacked by row.
    if (fx.startsWith('blindCurtain')) {
      return {
        columns: 1,
        rows: Math.max(1, Number(this.options.slicedRows) || rows)
      };
    }
    return { columns, rows };
  }

  makeTransitionTiles(sourceSlide, columns, rows) {
    const bounds = this.target.getBoundingClientRect();
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    const image = sourceSlide.querySelector('img');
    const baseWidth = Math.floor(width / columns);
    const baseHeight = Math.floor(height / rows);
    const leftScrap = width - (baseWidth * columns);
    const topScrap = height - (baseHeight * rows);
    const computedImage = image ? window.getComputedStyle(image) : null;
    const overlay = document.createElement('div');
    overlay.className = 'camera_transition_tiles';
    overlay.setAttribute('aria-hidden', 'true');
    this.target.append(overlay);
    const tiles = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const addLeft = column < leftScrap ? 1 : 0;
        const addTop = row < topScrap ? 1 : 0;
        const left = (column * baseWidth) + Math.min(column, Math.ceil(leftScrap));
        const top = (row * baseHeight) + Math.min(row, Math.ceil(topScrap));
        const tileWidth = baseWidth + addLeft + 1;
        const tileHeight = baseHeight + addTop + 1;
        const tile = document.createElement('span');
        tile.className = 'camera_transition_tile';
        tile.setAttribute('aria-hidden', 'true');
        tile.style.left = `${left}px`;
        tile.style.top = `${top}px`;
        tile.style.width = `${tileWidth}px`;
        tile.style.height = `${tileHeight}px`;
        tile.style.overflow = 'hidden';
        tile.style.boxSizing = 'content-box';
        if (image) {
          const imageLayer = image.cloneNode(false);
          imageLayer.className = 'camera_transition_image';
          imageLayer.alt = '';
          imageLayer.setAttribute('aria-hidden', 'true');
          imageLayer.draggable = false;
          imageLayer.style.position = 'absolute';
          imageLayer.style.display = 'block';
          imageLayer.style.left = `${-left}px`;
          imageLayer.style.top = `${-top}px`;
          imageLayer.style.width = `${width}px`;
          imageLayer.style.height = `${height}px`;
          imageLayer.style.maxWidth = 'none';
          imageLayer.style.margin = '0';
          imageLayer.style.objectFit = computedImage?.objectFit || image.style.objectFit || 'cover';
          imageLayer.style.objectPosition = computedImage?.objectPosition || image.style.objectPosition || 'center';
          imageLayer.style.filter = computedImage?.filter || 'none';
          imageLayer.style.transform = computedImage?.transform || 'none';
          imageLayer.style.transformOrigin = computedImage?.transformOrigin || 'center';
          imageLayer.style.opacity = computedImage?.opacity || '1';
          tile.append(imageLayer);
        }
        overlay.append(tile);
        tiles.push({
          element: tile,
          index: (row * columns) + column,
          row,
          column,
          left,
          top,
          width: tileWidth,
          height: tileHeight,
          stageWidth: width,
          stageHeight: height
        });
      }
    }
    return tiles;
  }

  effectOrder(fx, columns, rows) {
    const indices = Array.from({ length: columns * rows }, (_, index) => index);
    let sequence = [...indices];
    let delays = [...indices];
    if (['curtainTopRight', 'curtainBottomRight', 'curtainSliceRight', 'blindCurtainBottomLeft', 'blindCurtainBottomRight', 'blindCurtainSliceBottom', 'mosaicReverse'].includes(fx)) sequence.reverse();
    if (fx === 'mosaicRandom' || fx === 'stampede') sequence = shuffled(sequence);
    if (fx === 'mosaicSpiral' || fx === 'mosaicSpiralReverse') {
      const ordered = [];
      let top = 0; let bottom = rows - 1; let left = 0; let right = columns - 1;
      while (left <= right && top <= bottom) {
        for (let c = left; c <= right; c += 1) ordered.push(top * columns + c);
        top += 1;
        for (let r = top; r <= bottom; r += 1) ordered.push(r * columns + right);
        right -= 1;
        if (top <= bottom) { for (let c = right; c >= left; c -= 1) ordered.push(bottom * columns + c); bottom -= 1; }
        if (left <= right) { for (let r = bottom; r >= top; r -= 1) ordered.push(r * columns + left); left += 1; }
      }
      sequence = fx === 'mosaicSpiralReverse' ? ordered.reverse() : ordered;
    }
    if (['topLeftBottomRight', 'bottomRightTopLeft', 'bottomLeftTopRight', 'topRightBottomLeft'].includes(fx)) {
      const diagonal = [];
      if (fx === 'bottomLeftTopRight') {
        for (let row = rows; row > 0; row -= 1) for (let column = 0; column < columns; column += 1) diagonal.push(column + row);
      } else if (fx === 'topRightBottomLeft') {
        for (let row = 0; row < rows; row += 1) for (let column = columns; column > 0; column -= 1) diagonal.push(column + row);
      } else {
        for (let row = 0; row < rows; row += 1) for (let column = 0; column < columns; column += 1) diagonal.push(column + row);
        if (fx === 'bottomRightTopLeft') diagonal.reverse();
      }
      delays = diagonal;
    }
    return { sequence, delays };
  }

  playVideo(button) {
    const content = button.closest('.cameraContent');
    const wrapper = content?.querySelector('.camera_video');
    const frame = wrapper?.querySelector('iframe');
    if (!frame || !frame.dataset.src || wrapper.classList.contains('is-playing')) return;
    const url = new URL(frame.dataset.src, window.location.href);
    if (/youtube|vimeo|dailymotion/i.test(url.hostname)) {
      url.searchParams.set(url.hostname.includes('dailymotion') ? 'autoplay' : 'autoplay', '1');
      url.searchParams.set('autoplay', '1');
    }
    this.videoPlaybackState = {
      isPlaying: this.isPlaying,
      userPlaybackOverride: this.userPlaybackOverride
    };
    frame.src = url.href;
    wrapper.classList.add('is-playing');
    button.hidden = true;
    const closeButton = wrapper.querySelector('.camera_video_close');
    if (closeButton) {
      closeButton.hidden = false;
      closeButton.focus({ preventScroll: true });
    }
    this.pause();
  }

  stopVideo(data, restorePlayback = false) {
    const wrapper = data?.videoNode;
    if (!wrapper?.classList.contains('is-playing')) return;
    const frame = wrapper.querySelector('iframe');
    const button = data.content?.querySelector('.camera_video_trigger');
    const closeButton = wrapper.querySelector('.camera_video_close');
    if (frame) frame.src = 'about:blank';
    wrapper.classList.remove('is-playing');
    if (closeButton) closeButton.hidden = true;
    if (button) button.hidden = false;
    const playbackState = this.videoPlaybackState;
    this.videoPlaybackState = null;
    if (restorePlayback) {
      button?.focus({ preventScroll: true });
      if (playbackState) {
        this.isPlaying = playbackState.isPlaying;
        this.userPlaybackOverride = playbackState.userPlaybackOverride;
        this.element.classList.toggle('paused', !this.isPlaying);
        this.updateSelection();
        if (this.isPlaying) this.scheduleNext();
      }
    }
  }

  playActiveVideo(data) {
    if (data.videoSrc && data.videoMode !== 'hide') {
      const button = data.content?.querySelector('.camera_video_trigger');
      if (button) this.playVideo(button);
    }
  }

  updateLoader(progress = 0) {
    const safeProgress = clamp(progress, 0, 1);
    this.element.style.setProperty('--camera-loader-progress', String(safeProgress));
    this.element.style.setProperty('--camera-loader-angle', `${safeProgress * 360}deg`);
    this.loader.classList.toggle('is-visible', this.options.loader !== 'none' && this.isPlaying);
  }

  scheduleNext() {
    this.clearTimers();
    if (this.destroyed || !this.isPlaying || this.isHovering || this.transitioning || document.hidden || this.currentIndex < 0 || this.slideData.length < 2) {
      this.updateLoader(0);
      return;
    }
    this.updateLoader(0);
    const slideTime = Number.parseFloat(this.slideData[this.currentIndex].time);
    const duration = Math.max(0, this.slideData[this.currentIndex].time !== '' && Number.isFinite(slideTime) ? slideTime : Number(this.options.time) || 0);
    const started = performance.now();
    this.progressTimer = window.setInterval(() => this.updateLoader((performance.now() - started) / Math.max(1, duration)), 50);
    this.timer = window.setTimeout(() => this.next(), duration);
  }

  clearTimers() {
    if (this.timer) window.clearTimeout(this.timer);
    if (this.progressTimer) window.clearInterval(this.progressTimer);
    this.timer = null;
    this.progressTimer = null;
  }

  next() { return this.goTo(this.currentIndex + 1); }
  prev() { return this.goTo(this.currentIndex - 1); }
  play() {
    this.isPlaying = true;
    this.userPlaybackOverride = true;
    this.element.classList.remove('paused');
    this.updateSelection();
    this.scheduleNext();
  }
  pause() {
    this.isPlaying = false;
    this.userPlaybackOverride = true;
    this.element.classList.add('paused');
    this.clearTimers();
    this.updateLoader(0);
    this.updateSelection();
  }
  scrollThumbs(direction) {
    const vertical = ['left', 'right'].includes(this.element.dataset.thumbnailsPosition);
    const viewportSize = vertical ? this.thumbViewport.clientHeight : this.thumbViewport.clientWidth;
    const amount = Math.max(120, viewportSize * 0.8) * direction;
    this.thumbViewport.scrollBy({
      top: vertical ? amount : 0,
      left: vertical ? 0 : amount,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
    window.setTimeout(() => this.updateThumbArrows(), 240);
  }
  ensureThumbVisible() {
    if (!this.options.thumbnails || this.currentIndex < 0) return;
    const item = this.slideData[this.currentIndex]?.thumbItem;
    if (!item) return;
    const vertical = ['left', 'right'].includes(this.element.dataset.thumbnailsPosition);
    const itemBounds = item.getBoundingClientRect();
    const viewportBounds = this.thumbViewport.getBoundingClientRect();
    const itemStart = vertical ? itemBounds.top : itemBounds.left;
    const itemEnd = vertical ? itemBounds.bottom : itemBounds.right;
    const viewportStart = vertical ? viewportBounds.top : viewportBounds.left;
    const viewportEnd = vertical ? viewportBounds.bottom : viewportBounds.right;
    const scrollPosition = vertical ? this.thumbViewport.scrollTop : this.thumbViewport.scrollLeft;
    const adjustments = {};
    if (itemStart < viewportStart) adjustments[vertical ? 'top' : 'left'] = scrollPosition + itemStart - viewportStart;
    else if (itemEnd > viewportEnd) adjustments[vertical ? 'top' : 'left'] = scrollPosition + itemEnd - viewportEnd;
    if (Object.keys(adjustments).length) this.thumbViewport.scrollTo({ ...adjustments, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
  updateThumbArrows() {
    if (!this.thumbViewport || !this.options.thumbnails) return;
    const vertical = ['left', 'right'].includes(this.element.dataset.thumbnailsPosition);
    const maxScroll = vertical
      ? this.thumbViewport.scrollHeight - this.thumbViewport.clientHeight
      : this.thumbViewport.scrollWidth - this.thumbViewport.clientWidth;
    const position = vertical ? this.thumbViewport.scrollTop : this.thumbViewport.scrollLeft;
    const atStart = position <= 1;
    const atEnd = position >= maxScroll - 1;
    this.thumbPrev.classList.toggle('hideNav', atStart);
    this.thumbNext.classList.toggle('hideNav', atEnd);
    this.thumbPrev.disabled = atStart;
    this.thumbNext.disabled = atEnd;
  }

  setOptions(options = {}) {
    if (this.destroyed) return this;
    Object.keys(options).forEach((key) => this.explicitOptions.add(key));
    const imageMotionChanged = Object.hasOwn(options, 'imageMotion') && options.imageMotion !== this.options.imageMotion;
    const playbackChanged = (
      Object.hasOwn(options, 'autoAdvance') && options.autoAdvance !== this.options.autoAdvance
    ) || (
      Object.hasOwn(options, 'mobileAutoAdvance') && options.mobileAutoAdvance !== this.options.mobileAutoAdvance
    );
    this.options = { ...this.options, ...options };
    if (playbackChanged) {
      this.isPlaying = this.autoplayForViewport();
      this.userPlaybackOverride = false;
    }
    this.applyOptions();
    if (imageMotionChanged && this.currentIndex >= 0 && !this.transitioning) this.setImageMotion(this.currentIndex);
    this.scheduleNext();
    return this;
  }

  update(options = {}) { return this.setOptions(options); }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.clearTimers();
    this.transitionAnimations?.forEach((animation) => animation.cancel());
    this.transitionAnimations = [];
    this.abortController.abort();
    this.resizeObserver?.disconnect();
    instances.delete(this.element);
    this.element.replaceChildren(...this.originalChildren);
    this.slideData.forEach((data) => {
      if (data.sourceFrame && data.originalFrameSrc !== null) data.sourceFrame.setAttribute('src', data.originalFrameSrc);
    });
    if (this.originalClass === null) this.element.removeAttribute('class');
    else this.element.setAttribute('class', this.originalClass);
    if (this.originalStyle === null) this.element.removeAttribute('style');
    else this.element.setAttribute('style', this.originalStyle);
    if (this.originalTabindex === null) this.element.removeAttribute('tabindex');
    else this.element.setAttribute('tabindex', this.originalTabindex);
    if (this.originalRole === null) this.element.removeAttribute('role');
    else this.element.setAttribute('role', this.originalRole);
    if (this.originalAriaRole === null) this.element.removeAttribute('aria-roledescription');
    else this.element.setAttribute('aria-roledescription', this.originalAriaRole);
    if (this.originalAriaLabel === null) this.element.removeAttribute('aria-label');
    else this.element.setAttribute('aria-label', this.originalAriaLabel);
  }
}

export function camera(target, options = {}, callback) {
  const elements = targetElements(target);
  const created = elements.map((element) => new CameraSlideshow(element, options, callback));
  return created.length === 1 ? created[0] : created;
}

if (typeof window !== 'undefined') {
  window.Camera = Object.assign(window.Camera || {}, {
    init: camera,
    Slideshow: CameraSlideshow,
    effects: CAMERA_EFFECTS,
    defaults: CAMERA_DEFAULTS
  });
}

export default camera;
