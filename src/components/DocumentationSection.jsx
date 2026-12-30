import { useMemo, useState } from 'react';
import { CAMERA_DEFAULTS, CAMERA_EFFECTS, CAMERA_EASINGS } from '@malleeshkanna1/camera-js';
import CodeBlock from './CodeBlock.jsx';
import { Braces, Code2, Globe, History, Image, Info, Layers3, ListFilter, LoaderCircle, Package, Play, Rocket, Search, SlidersHorizontal, Sparkles, Monitor } from 'lucide-react';
import React from "react";
import ChangelogDocs from './ChangelogDocs.jsx';
import AiDocsCallout from './AiDocsCallout.jsx';
import BehaviorSupportDocs from './BehaviorSupportDocs.jsx';
import TypeScriptDocs from './TypeScriptDocs.jsx';
import { CAMERA_CDN_BASE, CAMERA_PACKAGE_NAME, CAMERA_PACKAGE_VERSION } from '../data/packageInfo.js';

const tabs = [
  ['Quick Start', Rocket],
  ['Features', Sparkles],
  ['APIs', Code2],
  ['TypeScript', Braces],
  ['Config', SlidersHorizontal],
  ['Changelog', History],
  ['Behavior & Support', Info]
];

const tabSlug = (tab) => tab.toLowerCase().replaceAll('&', 'and').replaceAll(' ', '-');
const libraryOptionCount = Object.keys(CAMERA_DEFAULTS).length;
const studioSettingCount = Object.values(CAMERA_DEFAULTS).filter((value) => typeof value !== 'function').length;
const callbackOptionCount = libraryOptionCount - studioSettingCount;

const featureCards = [
  [Layers3, 'Transitions', 'Choose from 28 named effects or use random to pick a different effect as slides change. Add an optional slow directional image pan after each transition.'],
  [Play, 'Playback and controls', 'Enable autoplay, pause on hover or click, expose play and pause, and move through slides with buttons, dots, or keyboard focus.'],
  [Image, 'Captions and media', 'Add caption markup, slide links, alt text, thumbnails, and video frames directly to each slide element.'],
  [Monitor, 'Responsive layout', 'Set a proportional or fixed height, minimum height, image alignment, and a separate thumbnail position and size.'],
  [LoaderCircle, 'Loading feedback', 'Show a per-image spinner while remote images load and choose a progress ring, bar, or no autoplay indicator.'],
  [Code2, 'Framework neutral', 'The slideshow API uses browser DOM elements. Use it from plain JavaScript or initialize it inside any framework lifecycle.']
];

const methods = [
  ['Camera(target, options?, callback?)', 'Create a slideshow on a selector, one element, or an iterable of elements. One element returns an instance; multiple elements return an array. The optional callback receives the instance after initialization.'],
  ['next() / prev()', 'Move forward or backward by one slide.'],
  ['goTo(index)', 'Show a slide at a valid zero-based integer index. next() and prev() wrap at either end.'],
  ['play() / pause()', 'Start or stop automatic playback.'],
  ['setOptions(options)', 'Apply configuration changes to the existing instance. `update(options)` is an alias.'],
  ['scrollThumbs(direction)', 'Scroll the thumbnail strip forward or backward.'],
  ['destroy()', 'Stop timers, remove listeners, and restore the slideshow element to its original children and attributes.']
];

const callbacks = [
  ['onStartLoading(index, src)', 'Called when a slide image begins loading.'],
  ['onLoaded(index, src, success)', 'Called when the image load completes or fails.'],
  ['onStartTransition(from, to, effect)', 'Called as a transition starts.'],
  ['onEndTransition(from, to, effect)', 'Called when the new slide is shown.']
];

const captionAnimations = [
  ['fadeIn', 'Fades from transparent to visible without moving.'],
  ['moveFromLeft', 'Fades and moves in from the left.'],
  ['fadeFromLeft', 'Fades and moves in from the left; same built-in motion as moveFromLeft.'],
  ['moveFromRight', 'Fades and moves in from the right.'],
  ['fadeFromRight', 'Fades and moves in from the right; same built-in motion as moveFromRight.'],
  ['moveFromTop', 'Fades and moves in from above.'],
  ['fadeFromTop', 'Fades and moves in from above; same built-in motion as moveFromTop.'],
  ['moveFromBottom', 'Fades and moves in from below.'],
  ['fadeFromBottom', 'Fades and moves in from below; same built-in motion as moveFromBottom.']
];

const descriptions = {
  alignment: 'Choose the focal point used to fit the image inside the slide.',
  autoAdvance: 'Automatically move to the next slide after the interval.',
  mobileAutoAdvance: 'Set autoplay behavior on mobile screens, independently from desktop.',
  mobileThumbnails: 'Show or hide the thumbnail rail on mobile and narrow slideshow layouts, independently from desktop.',
  barDirection: 'Direction in which the progress fills, independent of whether the bar is placed at the top or bottom.',
  barPosition: 'Progress bar placement. The API accepts top, bottom, left, or right; the demo exposes top or bottom.',
  captionBgColor: 'Optional caption card background override. Caption text colors and the rest of the theme belong in your CSS; the default background is transparent.',
  cols: 'Number of columns used by grid based transitions.',
  controlBgColor: 'Background color for previous/next, play/pause, thumbnail-scroll, and video controls.',
  controlBorderColor: 'Border color for previous/next, play/pause, thumbnail-scroll, and video controls.',
  controlBorderWidth: 'Border width in pixels for previous/next, play/pause, thumbnail-scroll, and video controls.',
  controlColor: 'Icon color for previous/next, play/pause, thumbnail-scroll, and video controls.',
  controlIconSize: 'Width and height in pixels for navigation, play/pause, thumbnail, and video control icons.',
  controlOpacity: 'Resting opacity for previous, next, and play/pause controls.',
  controlHoverBgColor: 'Background color for control buttons on pointer hover.',
  controlHoverBorderColor: 'Border color for control buttons on pointer hover.',
  controlHoverOpacity: 'Hover opacity for previous, next, and play/pause controls; also used to reveal navigation controls on focus or touch.',
  controlHoverColor: 'Icon and text color for control buttons on pointer hover.',
  controlRadius: 'Corner radius for previous/next, play/pause, thumbnail-scroll, and video Close buttons. The caption Play button uses videoButtonRadius.',
  videoButtonRadius: 'Corner radius for the embedded video Play button, independent of the slideshow controls.',
  controlsOnHover: 'Fade navigation, play/pause, pagination, and thumbnails until hover or focus. Touch interaction reveals them; devices without hover keep them visible.',
  easing: 'Timing curve used by desktop transition animations.',
  mobileEasing: 'Timing curve used on mobile; an empty value reuses desktop easing.',
  fx: 'Transition name or list of names. Use random to choose from the supported effects.',
  mobileFx: 'Transition override for mobile. An empty value reuses fx.',
  gridDifference: 'Stagger delay in milliseconds between transition tiles.',
  imageBrightness: 'Adjust image brightness from 0% to 100%. 100 preserves full original brightness; lower values darken the image.',
  height: 'Slide stage height as a percentage, CSS length, or auto to follow the image ratio.',
  imageMotion: 'Slowly pan and zoom the active image after its transition. Choose none, panLeft, panRight, panUp, or panDown.',
  hover: 'Pause autoplay while the pointer is over the slideshow.',
  loadingSpinner: 'Show a spinner while a slide image is still loading, including remote CDN images.',
  loader: 'Autoplay progress indicator: pie ring, bar, or none.',
  loaderColor: 'Foreground color for the autoplay progress indicator.',
  loaderBgColor: 'Track or background color behind the progress indicator.',
  loaderOpacity: 'Opacity of the autoplay progress indicator.',
  loaderPadding: 'Inset padding in pixels around the progress indicator.',
  loaderStroke: 'Stroke thickness of the pie style progress ring.',
  minHeight: 'Minimum height of the slideshow stage.',
  navigation: 'Show or hide previous and next controls.',
  navigationSize: 'Width and height of previous and next controls in pixels.',
  navigationHover: 'Fade navigation and play controls until hover or keyboard focus on desktop.',
  mobileNavHover: 'Mobile override for navigationHover; set true to keep controls dimmed until interaction.',
  opacityOnGrid: 'Apply the grid fade treatment to tiles during grid transitions.',
  overlayer: 'Keep the transparent layer above the image to prevent native image dragging and prevent the stage context menu.',
  pagination: 'Show or hide the pagination dots.',
  paginationInside: 'Place pagination dots inside the slide stage instead of in a separate row.',
  paginationColor: 'Color for inactive pagination dots.',
  paginationActiveColor: 'Color for the selected pagination dot.',
  playPause: 'Show or hide the play/pause control.',
  pauseOnClick: 'Pause autoplay when a slide image or linked slide area is clicked.',
  pieDiameter: 'Diameter in pixels of the pie style progress ring.',
  piePosition: 'Place the pie progress ring in a corner of the slide stage.',
  portrait: 'Keep portrait images uncropped inside the slideshow stage.',
  rows: 'Number of rows used by grid based transitions.',
  slicedCols: 'Number of columns for sliced curtain transitions.',
  slicedRows: 'Number of rows for sliced curtain transitions.',
  slideOn: 'Choose whether transitions reveal the incoming or outgoing slide, or choose randomly.',
  thumbnails: 'Show or hide the thumbnail strip.',
  thumbnailsPosition: 'Place thumbnails in a separate area above, below, left, or right of the stage.',
  thumbnailSize: 'Size in pixels of each thumbnail item.',
  thumbnailActiveBorderColor: 'Border color for the currently selected thumbnail.',
  playPausePosition: 'Choose the corner where the play/pause control appears.',
  playPauseSize: 'Width and height of the play/pause control in pixels.',
  paginationPosition: 'Place the pagination row above or below the slide stage.',
  paginationSize: 'Diameter in pixels of each pagination dot.',
  paginationGap: 'Spacing in pixels between pagination dots.',
  time: 'Time in milliseconds to display each slide before advancing.',
  transPeriod: 'Transition animation duration in milliseconds.',
  onEndTransition: 'Callback invoked after a slide transition finishes.',
  onLoaded: 'Callback invoked after a slide image finishes loading.',
  onStartLoading: 'Callback invoked when a slide image begins loading.',
  onStartTransition: 'Callback invoked when a slide transition begins.'
};

const valueGuides = {
  alignment: 'center | topLeft | topCenter | topRight | centerLeft | centerRight | bottomLeft | bottomCenter | bottomRight',
  autoAdvance: 'true | false',
  mobileAutoAdvance: 'true | false | "" (inherit autoAdvance)',
  mobileThumbnails: 'true | false',
  barDirection: 'leftToRight | rightToLeft | topToBottom | bottomToTop',
  barPosition: 'top | bottom | left | right',
  captionBgColor: 'Any CSS color, including transparent; omit the option to let your stylesheet set --camera-caption-bg',
  cols: 'Positive integer; at most 24 transition columns are used',
  controlBgColor: 'Any CSS color, including transparent',
  controlBorderColor: 'Any CSS color, including transparent',
  controlBorderWidth: 'Number from 0 to 4 (px)',
  controlColor: 'Any CSS color',
  controlIconSize: 'Number from 8 to 40 (px)',
  controlOpacity: 'Number from 0 to 1',
  controlHoverBgColor: 'Any CSS color, including transparent',
  controlHoverBorderColor: 'Any CSS color, including transparent',
  controlHoverOpacity: 'Number from 0 to 1',
  controlHoverColor: 'Any CSS color',
  controlRadius: 'Non-negative number (px) or CSS radius value in px, rem, em, %, vw, or vh',
  videoButtonRadius: 'Non-negative number (px) or CSS radius value in px, rem, em, %, vw, or vh',
  controlsOnHover: 'true | false',
  easing: 'Built-in easing name or a CSS timing function such as cubic-bezier(...) or steps(...)',
  mobileEasing: '"" (inherit easing) or a built-in easing name / CSS timing function',
  fx: '"random" or one or more transition names separated by commas',
  imageMotion: 'none | panLeft | panRight | panUp | panDown',
  imageBrightness: 'Number from 0 to 100 percent; 100 preserves original brightness',
  mobileFx: '"" or "default" (inherit fx), or random / comma-separated transition names',
  gridDifference: 'Non-negative number (ms)',
  height: '"auto", percentage (for example "56%"), CSS length, or number in px',
  hover: 'true | false',
  loadingSpinner: 'true | false',
  loader: 'pie | bar | none',
  loaderColor: 'Any CSS color',
  loaderBgColor: 'Any CSS color, including transparent',
  loaderOpacity: 'Number from 0 to 1',
  loaderPadding: 'Non-negative number (px)',
  loaderStroke: 'Number of pixels; minimum 1',
  minHeight: 'CSS length, 0, "0", or "auto"',
  navigation: 'true | false',
  navigationSize: 'Number from 24 to 80 (px)',
  navigationHover: 'true | false',
  mobileNavHover: 'true | false | "" (inherit navigationHover)',
  opacityOnGrid: 'true | false',
  overlayer: 'true | false',
  pagination: 'true | false',
  paginationInside: 'true | false',
  paginationColor: 'Any CSS color',
  paginationActiveColor: 'Any CSS color',
  playPause: 'true | false',
  pauseOnClick: 'true | false',
  pieDiameter: 'Number of pixels; minimum 20',
  piePosition: 'rightTop | leftTop | leftBottom | rightBottom',
  portrait: 'true | false',
  rows: 'Positive integer; at most 16 transition rows are used',
  slicedCols: 'Non-negative integer; 0 uses cols',
  slicedRows: 'Non-negative integer; 0 uses rows',
  slideOn: 'random | next | prev',
  thumbnails: 'true | false',
  thumbnailsPosition: 'top | bottom | left | right',
  thumbnailSize: 'Number from 56 to 180 (px)',
  thumbnailActiveBorderColor: 'Any CSS color',
  playPausePosition: 'topLeft | topRight | bottomLeft | bottomRight',
  playPauseSize: 'Number from 30 to 64 (px)',
  paginationPosition: 'top | bottom',
  paginationSize: 'Number from 4 to 14 (px)',
  paginationGap: 'Number from 0 to 16 (px)',
  time: 'Non-negative number (ms)',
  transPeriod: 'Non-negative number (ms)',
  onEndTransition: 'Function: (fromIndex, toIndex, effect) => void',
  onLoaded: 'Function: (index, src, success) => void',
  onStartLoading: 'Function: (index, src) => void',
  onStartTransition: 'Function: (fromIndex, toIndex, effect) => void'
};

function AcceptedValues({ name, text }) {
  const choices = ['fx', 'mobileFx'].includes(name)
    ? CAMERA_EFFECTS
    : ['easing', 'mobileEasing'].includes(name) ? CAMERA_EASINGS : null;

  return <div className="config-values">
    <span>{text}</span>
    {choices && <details><summary>View {choices.length} built-in {['fx', 'mobileFx'].includes(name) ? 'effects' : 'easings'}</summary><div className="config-values-list">{choices.map((choice) => <code key={choice}>{choice}</code>)}</div></details>}
  </div>;
}

const groups = {
  Playback: ['autoAdvance', 'mobileAutoAdvance', 'hover', 'pauseOnClick', 'time'],
  Transitions: ['fx', 'mobileFx', 'easing', 'mobileEasing', 'transPeriod', 'slideOn', 'imageMotion', 'cols', 'rows', 'slicedCols', 'slicedRows', 'gridDifference', 'opacityOnGrid'],
  Controls: ['navigation', 'navigationSize', 'navigationHover', 'mobileNavHover', 'controlsOnHover', 'playPause', 'playPausePosition', 'playPauseSize', 'controlIconSize', 'controlBgColor', 'controlBorderColor', 'controlBorderWidth', 'controlColor', 'controlOpacity', 'controlHoverBgColor', 'controlHoverBorderColor', 'controlHoverOpacity', 'controlHoverColor', 'controlRadius', 'videoButtonRadius'],
  Pagination: ['pagination', 'paginationInside', 'paginationPosition', 'paginationSize', 'paginationGap', 'paginationColor', 'paginationActiveColor'],
  Thumbnails: ['thumbnails', 'mobileThumbnails', 'thumbnailsPosition', 'thumbnailSize', 'thumbnailActiveBorderColor'],
  Layout: ['height', 'minHeight', 'alignment', 'portrait', 'imageBrightness', 'overlayer'],
  Appearance: ['captionBgColor'],
  Loading: ['loadingSpinner', 'loader', 'loaderColor', 'loaderBgColor', 'loaderOpacity', 'loaderPadding', 'loaderStroke', 'pieDiameter', 'piePosition', 'barDirection', 'barPosition'],
  Callbacks: ['onStartLoading', 'onLoaded', 'onStartTransition', 'onEndTransition']
};

const npmHtml = `<div class="camera_wrap" id="travel-gallery" aria-label="Coastal and mountain landscapes">
  <div data-thumb="/images/gallery/field-note-03-pacific-coast-thumb.webp">
    <img src="/images/gallery/field-note-03-pacific-coast.webp" alt="Blue ocean waves rolling toward a sandy shoreline" fetchpriority="high">
    <div class="camera_caption"><div><h2>Open water</h2></div></div>
  </div>
  <div data-thumb="/images/gallery/field-note-02-alpine-lake-thumb.webp">
    <img src="/images/gallery/field-note-02-alpine-lake.webp" alt="Alpine lake and forest reflected in still water" loading="lazy">
  </div>
</div>`;

const npmJs = `import Camera from '${CAMERA_PACKAGE_NAME}';
import '${CAMERA_PACKAGE_NAME}/camera.min.css';

const gallery = Camera('#travel-gallery', {
  fx: 'random',
  autoAdvance: true,
  thumbnails: true
});

// Later, from an event handler:
gallery.next();
gallery.pause();`;

const cdnHtml = `<link rel="stylesheet" href="${CAMERA_CDN_BASE}/camera.min.css">

<div class="camera_wrap" id="travel-gallery" aria-label="Coastal and mountain landscapes">
  <div data-thumb="/images/gallery/field-note-03-pacific-coast-thumb.webp">
    <img src="/images/gallery/field-note-03-pacific-coast.webp" alt="Blue ocean waves rolling toward a sandy shoreline" fetchpriority="high">
    <div class="camera_caption"><div><h2>Open water</h2></div></div>
  </div>
  <div data-thumb="/images/gallery/field-note-02-alpine-lake-thumb.webp">
    <img src="/images/gallery/field-note-02-alpine-lake.webp" alt="Alpine lake and forest reflected in still water" loading="lazy">
  </div>
</div>`;

const cdnJs = `<script type="module">
  import Camera from '${CAMERA_CDN_BASE}/camera.min.js';

  const gallery = Camera('#travel-gallery', {
    fx: 'random',
    autoAdvance: true
  });
</script>`;

const captionAnimationMarkup = `<div data-easing="easeOutExpo">
  <img src="/images/gallery/field-note-02-alpine-lake.webp" alt="Alpine lake and forest reflected in still water">
  <div class="camera_caption">
    <div class="fadeFromBottom">
      <h2>Mountain escape</h2>
      <p>Give each caption its own entrance.</p>
    </div>
  </div>
</div>`;

const captionAnimationOptions = `gallery.setOptions({
  easing: 'easeOutExpo',
  mobileEasing: 'easeInOutQuad'
});`;

function QuickStart() {
  const [method, setMethod] = useState('npm');
  return <div className="docs-content quick-start-content">
    <div className="docs-intro-row">
      <div><span className="docs-kicker">GET STARTED</span><h3>Two ways to add Camera.</h3></div>
      <p>Install CameraJS V2 from npm or load the published <code>{CAMERA_PACKAGE_NAME}@{CAMERA_PACKAGE_VERSION}</code> files from jsDelivr. Both examples below use this release.</p>
    </div>
    <div className="docs-subtabs" role="tablist" aria-label="Installation method">
      {['npm', 'CDN'].map((item) => {
        const Icon = item === 'npm' ? Package : Globe;
        const tabId = `quick-start-tab-${item.toLowerCase()}`;
        const panelId = `quick-start-panel-${item.toLowerCase()}`;
        return <button id={tabId} type="button" role="tab" aria-controls={panelId} aria-selected={method === item.toLowerCase()} tabIndex={method === item.toLowerCase() ? 0 : -1} className={method === item.toLowerCase() ? 'selected' : ''} onClick={() => setMethod(item.toLowerCase())} key={item}><Icon aria-hidden="true" />{item}</button>;
      })}
    </div>
    <div id="quick-start-panel-npm" className="quick-steps" role="tabpanel" aria-labelledby="quick-start-tab-npm" hidden={method !== 'npm'}>
      <article className="quick-step"><span className="step-number">01</span><div><h4>Install the package</h4><p>Install Camera V2 in your project, then import its default JavaScript entry and stylesheet.</p><CodeBlock label="TERMINAL" language="bash" code={`npm i ${CAMERA_PACKAGE_NAME}`} /></div></article>
      <article className="quick-step"><span className="step-number">02</span><div><h4>Add semantic slide markup</h4><p>Start with real <code>&lt;img src&gt;</code> elements and descriptive <code>alt</code> text. Camera reads these directly, so <code>data-src</code> is optional. The image URLs are present in the delivered HTML for crawlers and remain visible if JavaScript does not run. Add <code>data-thumb</code> when you want separate, smaller thumbnail images.</p><CodeBlock label="HTML · SEARCH-FRIENDLY MARKUP" language="xml" code={npmHtml} /></div></article>
      <article className="quick-step"><span className="step-number">03</span><div><h4>Initialize from JavaScript</h4><p>Run after the markup exists in the document. Camera is framework neutral and returns a controller instance.</p><CodeBlock label="JAVASCRIPT MODULE" code={npmJs} /></div></article>
    </div>
    <div id="quick-start-panel-cdn" className="quick-steps" role="tabpanel" aria-labelledby="quick-start-tab-cdn" hidden={method !== 'cdn'}>
      <div className="cdn-copy-links">
        <CodeBlock label="CSS CDN URL" language="plaintext" wrap code={`${CAMERA_CDN_BASE}/camera.min.css`} />
        <CodeBlock label="JavaScript CDN URL" language="plaintext" wrap code={`${CAMERA_CDN_BASE}/camera.min.js`} />
      </div>
      <article className="quick-step"><span className="step-number">01</span><div><h4>Add CDN CSS and semantic slide markup</h4><p>Link the stylesheet and put real <code>&lt;img src&gt;</code> elements with descriptive <code>alt</code> text in the page HTML. Camera reads them directly; <code>data-src</code> is optional. This gives crawlers and visitors without JavaScript useful image markup to start from.</p><CodeBlock label="HTML · HEAD + SEARCH-FRIENDLY BODY" language="xml" code={cdnHtml} /></div></article>
      <article className="quick-step"><span className="step-number">02</span><div><h4>Import and initialize Camera</h4><p>This uses a browser native JavaScript module from jsDelivr. Replace the version after publishing a new release.</p><CodeBlock label="HTML MODULE" language="xml" code={cdnJs} /></div></article>
    </div>
    <article className="quick-step caption-quick-step"><span className="step-number">✦</span><div><h4>Add a caption entrance</h4><p>Add one slide child like this to the gallery markup above, and put one supported animation class on the caption’s inner element. The animation runs when that slide becomes active. Use <code>data-easing</code> per slide, or update the initialized gallery’s global timing with <code>setOptions()</code>.</p><CodeBlock label="HTML · SLIDE MARKUP" language="xml" code={captionAnimationMarkup} /><CodeBlock label="OPTIONAL · UPDATE EXISTING INSTANCE" code={captionAnimationOptions} /></div></article>
    <div className="docs-callout"><Info aria-hidden="true" /><strong>Search-friendly markup</strong><span>Keep image URLs in HTML <code>src</code> attributes and give each image meaningful <code>alt</code> text. Camera reads both automatically. Use <code>data-thumb</code> for a separate thumbnail, <code>data-link</code> for a slide destination, and <code>.camera_caption</code> for caption content.</span></div>
  </div>;
}

function Features() {
  const slideMarkup = `<div data-src="/images/gallery/field-note-03-pacific-coast.webp"
     data-thumb="/images/gallery/field-note-03-pacific-coast-thumb.webp"
     data-alt="Coastline at dusk"
     data-fx="simpleFade"
     data-time="5500">
  <div class="camera_caption"><div><h2>Open water</h2></div></div>
</div>`;
  const linkedSlideMarkup = `<div data-src="/images/gallery/field-note-01-dolomites.webp"
     data-alt="Coastline at dusk"
     data-link="https://example.com/coast-story"
     data-target="_blank">
  <div class="camera_caption"><div><h2>Read the coast story</h2></div></div>
</div>

<!-- Use data-target="_self" to open in this tab. -->`;
  const iframeMarkup = `<div data-src="/images/gallery/field-note-06-first-light.webp"
     data-alt="Sunrise over a misty green field"
     data-video="hide">
  <iframe data-src="https://www.youtube-nocookie.com/embed/VIDEO_ID"></iframe>
  <div class="camera_caption">
    <div><h2>Watch the film</h2></div>
  </div>
</div>`;
  const captionThemeCss = `.my-gallery {
  --camera-caption-bg: rgba(17, 33, 34, .58);
}

.my-gallery .camera_caption {
  color: #f4f6f1;
  text-shadow: 0 2px 22px rgba(0, 0, 0, .3);
}

.my-gallery .camera_caption h3 { color: #8dd8c2; }
.my-gallery .camera_caption p { color: #e4ebe6; }`;
  return <div className="docs-content">
    <div className="docs-intro-row"><div><span className="docs-kicker">WHAT IT CAN DO</span><h3>Built for image stories.</h3></div><p>Camera V2 keeps a small browser API while covering the details a slideshow needs on real screens.</p></div>
    <div className="docs-feature-grid">{featureCards.map(([Icon, title, body]) => <article className="docs-feature-card" key={title}><Icon className="docs-feature-icon" aria-hidden="true" /><h4>{title}</h4><p>{body}</p></article>)}</div>
    <div className="docs-effect-list"><strong>{CAMERA_EFFECTS.length} transition effects</strong><div>{CAMERA_EFFECTS.map((effect) => <code key={effect}>{effect}</code>)}</div></div>
    <div className="slide-markup-docs"><div><span className="docs-kicker">SLIDE MARKUP</span><h4>Set slide-specific values in HTML.</h4><p>Camera reads <code>data-src</code>, <code>data-thumb</code>, <code>data-alt</code>, <code>data-link</code>, <code>data-target</code>, <code>data-box</code>, <code>data-portrait</code>, <code>data-alignment</code>, <code>data-fx</code>, <code>data-mobile-fx</code>, <code>data-easing</code>, <code>data-mobile-easing</code>, <code>data-slide-on</code>, <code>data-time</code>, <code>data-trans-period</code>, and <code>data-video</code>. A slide with <code>data-link</code> opens in a new tab by default; set <code>data-target="_self"</code> to keep navigation in the current tab or use another valid target.</p></div><CodeBlock label="SLIDE HTML" language="xml" code={slideMarkup} /></div>
    <div className="slide-markup-docs"><div><span className="docs-kicker">LINK A SLIDE</span><h4>Make a slide open a URL.</h4><p>Put the destination in <code>data-link</code>. It opens in a new tab by default; use <code>data-target="_self"</code> for the current tab, or provide a named target.</p></div><CodeBlock label="LINKED SLIDE" language="xml" code={linkedSlideMarkup} /></div>
    <div className="slide-markup-docs"><div><span className="docs-kicker">EMBED VIDEO</span><h4>Add an iframe video with a caption Play button.</h4><p>Put the embed URL in the iframe’s <code>data-src</code> so it stays unloaded until playback. <code>data-video="hide"</code> waits for the viewer to press Play; otherwise Camera activates the iframe when its slide becomes active. YouTube, Vimeo, and Dailymotion URLs receive an autoplay parameter. Camera creates the Play video button inside the caption and a Close button over the video. Close stops and clears the iframe, restores the slide image and caption, and resumes the slideshow only if it was playing before the video started.</p></div><CodeBlock label="VIDEO SLIDE" language="xml" code={iframeMarkup} /></div>
    <div className="slide-markup-docs"><div><span className="docs-kicker">CAPTION THEME</span><h4>Set caption colors in your app CSS.</h4><p>The library does not assign caption text colors. Style the caption, headings, and copy yourself. Set <code>--camera-caption-bg</code> in CSS when you do not pass <code>captionBgColor</code> to Camera.</p></div><CodeBlock label="APP CSS" language="css" code={captionThemeCss} /></div>
  </div>;
}

function ApiDocs() {
  const apiExample = `import Camera from '${CAMERA_PACKAGE_NAME}';
import '${CAMERA_PACKAGE_NAME}/camera.min.css';

const gallery = Camera('#gallery', { fx: 'random' });

gallery.goTo(2);
gallery.setOptions({ autoAdvance: false });
gallery.play();
gallery.pause();
gallery.destroy();`;
  return <div className="docs-content api-docs-content">
    <div className="docs-intro-row"><div><span className="docs-kicker">VANILLA JAVASCRIPT API</span><h3>Use the same API anywhere.</h3></div><p>The library works with selectors and DOM elements. Initialize it after the host markup is in the page.</p></div>
    <div className="api-docs-layout">
      <div className="api-method-list"><h4>Instance methods</h4>{methods.map(([name, detail]) => <article key={name}><code>{name}</code><p>{detail}</p></article>)}</div>
      <div className="api-callback-list"><h4>Callbacks</h4>{callbacks.map(([name, detail]) => <article key={name}><code>{name}</code><p>{detail}</p></article>)}</div>
    </div>
    <div className="docs-callout"><Info aria-hidden="true" /><strong>Named exports</strong><span>Construct <code>CameraSlideshow</code> with <code>new CameraSlideshow(element, options, callback)</code>; the class accepts a DOM element, with options and callback optional. You can also use the <code>Camera(...)</code> factory. <code>CAMERA_DEFAULTS</code> contains the default options; <code>CAMERA_EFFECTS</code> and <code>CAMERA_EASINGS</code> list the built-in transition and easing names. In a browser, the module also registers <code>window.Camera</code> with <code>init</code>, <code>Slideshow</code>, <code>effects</code>, and <code>defaults</code>. Use ESM imports in TypeScript; the global namespace is not declared in the package types.</span></div>
    <CodeBlock label="LIFECYCLE EXAMPLE" code={apiExample} />
  </div>;
}

function ConfigDocs() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All settings');
  const settings = useMemo(() => Object.entries(CAMERA_DEFAULTS).map(([name, value]) => ({
    name,
    defaultValue: typeof value === 'function' ? 'function()' : JSON.stringify(value),
    acceptedValues: valueGuides[name] || (typeof value === 'function' ? 'Function' : typeof value === 'boolean' ? 'true | false' : typeof value === 'number' ? 'Number' : 'String'),
    acceptedValueNames: ['fx', 'mobileFx'].includes(name) ? CAMERA_EFFECTS.join(' ') : ['easing', 'mobileEasing'].includes(name) ? CAMERA_EASINGS.join(' ') : '',
    description: descriptions[name],
    group: Object.entries(groups).find(([, keys]) => keys.includes(name))?.[0] || 'Appearance'
  })).filter((setting) => (group === 'All settings' || setting.group === group)
    && `${setting.name} ${setting.acceptedValues} ${setting.acceptedValueNames} ${setting.description}`.toLowerCase().includes(query.toLowerCase())), [query, group]);

  return <div className="docs-content config-docs-content">
    <div className="docs-intro-row"><div><span className="docs-kicker">SLIDESHOW CONFIGURATION</span><h3>Every option, explained.</h3></div><p>Pass options to <code>Camera(target, options)</code> or change them later with <code>setOptions()</code>. The table lists all {libraryOptionCount} API options with their defaults, accepted values, and purpose. Quick setup includes {studioSettingCount} editable settings and generates {callbackOptionCount} example callbacks. Bar position sets top or bottom placement, while fill direction sets how progress advances.</p></div>
    <div className="config-tools"><label className="config-search"><span className="sr-only">Search settings</span><Search aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search settings…" /></label><label className="config-filter"><span className="sr-only">Filter by setting group</span><ListFilter aria-hidden="true" /><select value={group} onChange={(event) => setGroup(event.target.value)}>{['All settings', ...new Set(Object.keys(groups))].map((item) => <option key={item}>{item}</option>)}</select></label><span>{settings.length} {query || group !== 'All settings' ? 'matches' : 'API options'}</span></div>
    <div className="config-table-wrap"><table className="config-table"><thead><tr><th>Option</th><th>Default</th><th>Accepted values</th><th>Purpose</th></tr></thead><tbody>{settings.map((setting) => <tr key={setting.name}><td><code>{setting.name}</code><small>{setting.group}</small></td><td><code>{setting.defaultValue}</code></td><td><AcceptedValues name={setting.name} text={setting.acceptedValues} /></td><td>{setting.description || 'Configure the slideshow behavior for this setting.'}</td></tr>)}</tbody></table>{settings.length === 0 && <div className="config-empty">No settings match this search.</div>}</div>
    <p className="config-note">Per-slide data attributes override the matching global option for that slide. The global option applies when the slide attribute is not set.</p>
    <section className="caption-animation-reference" aria-labelledby="caption-animation-heading">
      <div><span className="docs-kicker">CAPTION MOTION</span><h4 id="caption-animation-heading">Caption animation classes</h4><p>Add one class to an element inside <code>.camera_caption</code>. Directional move and fade class pairs use the same built-in animation; all directional entrances include a fade. Set timing with <code>easing</code>, <code>mobileEasing</code>, or a slide’s <code>data-easing</code>.</p></div>
      <div className="config-table-wrap caption-animation-table-wrap"><table className="config-table caption-animation-table"><thead><tr><th scope="col">CSS class</th><th scope="col">Entrance behavior</th></tr></thead><tbody>{captionAnimations.map(([name, behavior]) => <tr key={name}><td><code>{name}</code></td><td>{behavior}</td></tr>)}</tbody></table></div>
    </section>
  </div>;
}

export default function DocumentationSection() {
  const [activeTab, setActiveTab] = useState('Quick Start');
  const panels = [
    ['Quick Start', <QuickStart />],
    ['Features', <Features />],
    ['APIs', <ApiDocs />],
    ['TypeScript', <TypeScriptDocs />],
    ['Config', <ConfigDocs />],
    ['Changelog', <ChangelogDocs />],
    ['Behavior & Support', <BehaviorSupportDocs />]
  ];
  return <section className="docs-section" id="docs">
    <div className="docs-heading"><div><span className="eyebrow">CAMERA V2 DOCUMENTATION</span><h2>From first slide<br />to fine control.</h2></div><p>Practical setup steps, the framework neutral API, and a searchable guide to every slideshow option.</p></div>
    <AiDocsCallout />
    <div className="docs-shell">
      <div className="docs-tabs" role="tablist" aria-label="Camera documentation">
        {tabs.map(([tab, Icon]) => {
          const slug = tabSlug(tab);
          return <button type="button" role="tab" id={'docs-tab-' + slug} aria-controls={'docs-panel-' + slug} aria-selected={activeTab === tab} className={activeTab === tab ? 'selected' : ''} onClick={() => setActiveTab(tab)} key={tab}><Icon aria-hidden="true" />{tab}</button>;
        })}
      </div>
      <div className="docs-panels">
        {panels.map(([tab, content]) => {
          const slug = tabSlug(tab);
          return <div className="docs-panel" id={'docs-panel-' + slug} role="tabpanel" aria-labelledby={'docs-tab-' + slug} tabIndex={0} hidden={activeTab !== tab} key={tab}>{content}</div>;
        })}
      </div>
    </div>
  </section>;
}
