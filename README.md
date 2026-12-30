![CameraJS V2 JavaScript image slider banner](https://raw.githubusercontent.com/malleeshkanna1/camerajs-v2-docs/refs/heads/main/public/images/camera-js-javascript-image-slider-banner.webp)

# CameraJS V2 — latest

Camera V2 is a modern, responsive rework of the original CameraJS by Pixedelic.com. This folder keeps the original files in `../Old/` untouched and contains the dependency-free Vanilla JavaScript library and an interactive React/Vite showcase.

## Run the React demo

```sh
npm install
npm run dev
```

The documentation website has Quick Start instructions for npm and CDN, Features and APIs references, and a searchable Config guide with syntax-highlighted vanilla JavaScript examples. The interactive studio below it has desktop, tablet, and phone previews, every named transition, live playback and styling controls, and a callback feed.

## Vanilla JavaScript API

```js
import Camera from '@malleeshkanna1/camera-js';
import '@malleeshkanna1/camera-js/camera.min.css';

const slideshow = Camera('.camera_wrap', {
  fx: 'mosaic',
  autoAdvance: true,
  thumbnails: true,
  navigationSize: 48,
  controlRadius: '6px',
  controlColor: '#ffffff',
  controlHoverColor: '#85ddc8',
  onEndTransition(from, to, effect) {
    console.log({ from, to, effect });
  }
});

slideshow.next();
slideshow.prev();
slideshow.goTo(2);
slideshow.play();
slideshow.pause();
slideshow.setOptions({ fx: 'scrollHorz' });
slideshow.setOptions({ controlRadius: '8px' });
slideshow.destroy();
```

With only `fx` configured, previous/next and play/pause controls use the built-in black background with white icons, then invert to white with black icons on hover. Override `controlBgColor`, `controlColor`, `controlHoverBgColor`, and `controlHoverColor` in the config to change that palette.

The library is a local npm package in `camera/`, named `@malleeshkanna1/camera-js`. The demo installs it with `"@malleeshkanna1/camera-js": "file:./camera"` and imports its minified entry points. In another project, run `npm i @malleeshkanna1/camera-js`, then import `Camera` from `@malleeshkanna1/camera-js` and the stylesheet from `@malleeshkanna1/camera-js/camera.min.css`. Readable source imports remain available as `@malleeshkanna1/camera-js/camera.js` and `@malleeshkanna1/camera-js/camera.css`. `Camera()` accepts a selector, an element, or an iterable of elements. One target returns one `CameraSlideshow` instance; multiple targets return an array. For script-tag use, load `camera.js` as a module and call `window.Camera.init(element, options)`.

The package default import `@malleeshkanna1/camera-js` resolves to `camera.min.js`; `@malleeshkanna1/camera-js/camera.min.css` provides its minified stylesheet. `npm run build:library` regenerates both files from the readable sources and creates `downloads/camerajs-<version>-dist.zip` with `camera.js`, `camera.css`, `camera.min.js`, `camera.min.css`, and `LICENSE`. Package version and shared site links are configured in `env-props.json`. `npm run build` does this before building the demo.

## Static SEO build

Run **npm run build:static** to build the library and demo, then prerender the React documentation into **dist/index.html**. All documentation tab panels are included in the generated HTML and the browser hydrates that markup for interactive tab switching. Deploy the contents of **dist/** to a static web host. Run **npm run preview** to review the production build locally.

## Responsive sizing

The slideshow fills the width of its container (`width: 100%`). Set a maximum width or other width constraints on a wrapper in your own CSS; there is no JavaScript `width` option. For example:

```html
<div class="gallery">
  <div class="camera_wrap">
    <!-- slides -->
  </div>
</div>
```

```css
.gallery {
  width: min(100%, 1200px);
  margin-inline: auto;
}
```

Set the stage height in the Camera config. A percentage such as `height: '56%'` sets a responsive height relative to the stage width; fixed CSS lengths such as `'360px'` are also supported. Use `height: 'auto'` to follow the image ratio. `minHeight` sets the stage's minimum height.

```js
const slideshow = Camera('.camera_wrap', {
  height: '56%',
  minHeight: '280px'
});
```

Set `thumbnails: false` to hide the thumbnail strip; pagination dots are controlled separately with `pagination: false`. The demo’s **Show thumbnail strip** switch updates this option live.

## Slide markup

Slides remain direct child `div` elements. `data-src` is the image URL. Optional attributes are `data-thumb`, `data-alt`, `data-link`, `data-target`, `data-box`, `data-portrait`, `data-alignment`, `data-fx`, `data-mobile-fx`, `data-easing`, `data-mobile-easing`, `data-slide-on`, `data-time`, `data-trans-period`, and `data-video="hide"`. A `.camera_caption` child is cloned into the caption layer. An iframe child is shown over its slide after playback starts. Its Play video button sits in the slide caption; a caption is created when one is not provided. Omit `data-video="hide"` to request autoplay when its slide appears.

## Options retained from Camera 1.4
The library does not set caption text colors. Define caption text, heading, paragraph, and background colors in your app's CSS. The optional `captionBgColor` setting overrides the caption card background; omit it to control `--camera-caption-bg` from CSS. For per-slide styling, target that slide's `.camera_caption` or `.camera_caption > div` in your app CSS.


`alignment`, `autoAdvance`, `mobileAutoAdvance`, `mobileThumbnails`, `barDirection`, `barPosition`, `captionBgColor`, `cols`, `controlBgColor`, `controlBorderColor`, `controlBorderWidth`, `controlColor`, `controlOpacity`, `controlHoverBgColor`, `controlHoverBorderColor`, `controlHoverOpacity`, `controlHoverColor`, `controlRadius`, `controlsOnHover`, `easing`, `mobileEasing`, `fx`, `mobileFx`, `gridDifference`, `height`, `hover`, `loadingSpinner`, `loader`, `loaderColor`, `loaderBgColor`, `loaderOpacity`, `loaderPadding`, `loaderStroke`, `minHeight`, `navigation`, `navigationHover`, `navigationSize`, `mobileNavHover`, `opacityOnGrid`, `overlayer`, `pagination`, `paginationInside`, `paginationPosition`, `paginationSize`, `paginationGap`, `paginationColor`, `paginationActiveColor`, `playPause`, `playPausePosition`, `playPauseSize`, `pauseOnClick`, `pieDiameter`, `piePosition`, `portrait`, `rows`, `slicedCols`, `slicedRows`, `slideOn`, `thumbnails`, `thumbnailsPosition`, `thumbnailSize`, `time`, `transPeriod`, `onEndTransition`, `onLoaded`, `onStartLoading`, and `onStartTransition` are accepted. Thumbnail rails can sit above, below, left, or right of the image and their size is adjustable. `mobileThumbnails` controls whether the rail is shown at mobile and narrow stage sizes. Play/pause controls default to the top left; their placement and size are configurable. Pagination placement (`top` or `bottom`), dot size, and spacing are configurable. Set `paginationInside: true` to overlay dots on the image; `paginationPosition` chooses top or bottom. `paginationColor` sets inactive dots and `paginationActiveColor` sets the active dot; an empty active color follows the skin accent. The base stylesheet leaves frame and thumbnail colors and corner styles transparent and square; define those in your app's CSS. Control colors, hover colors, border width, and corner radius are JavaScript options shared by previous/next, play/pause, and thumbnail scroll buttons. `controlOpacity` and `controlHoverOpacity` set the previous, next, and play/pause button opacity from 0 to 1; thumbnail and pagination opacity remain independent. When `navigationHover` is enabled, its muted resting opacity is used by default; a `controlOpacity` below 1 customizes that resting opacity. Set `navigationHover: false` to keep those buttons fully visible at rest. `controlsOnHover: true` fades the navigation, play/pause, pagination, and thumbnail controls in on hover and out on pointer leave; keyboard focus reveals them, and touch devices keep them visible. `navigationSize` and `playPauseSize` set their button sizes. Use `setOptions()` to change them at runtime. Options that describe loader visuals, image fitting, timing, hover, and controls map to the modern DOM implementation. Easing names use CSS timing curves; common jQuery UI easing names are mapped internally without a jQuery dependency.

`loader: 'pie'` displays a ring that tracks the current slide's autoplay interval; `piePosition` moves it to one of the four stage corners. `loader: 'bar'` displays the same per-slide timing as a bar, placed with `barPosition` (`top`, `bottom`, `left`, or `right`) and animated in the configured `barDirection`. `loader: 'none'` hides this autoplay timer indicator. The demo exposes an Off/Ring/Bar selector and a position selector in Playback; bar placement is limited to top or bottom, while the library API also accepts left/right. Separately, `loadingSpinner: true` (default) displays an indeterminate spinner centered over the stage while the next image is downloading, including from a CDN; set it to `false` to hide that spinner without affecting the autoplay timer. Browsers do not provide portable byte-level progress for cross-origin image requests, so the download spinner does not show a percentage.

The original transition set is exported as `CAMERA_EFFECTS`. Multiple effects may be supplied as a comma-separated string, and `random` chooses from the set. Captions accept the legacy `moveFrom*`, `fadeIn`, and `fadeFrom*` classes.
