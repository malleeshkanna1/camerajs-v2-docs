import React from 'react';

const topics = [
  {
    number: '01',
    label: 'ACCESSIBILITY & INPUT',
    title: 'Keyboard, touch, and assistive technology',
    intro: 'Camera adds accessible names and slide state to the generated controls and host.',
    points: [
      'The host is a region with aria-roledescription="slideshow". Add a descriptive aria-label when the page has multiple galleries.',
      'Left and Right Arrow navigate. Space toggles play/pause. Buttons and links can be reached with the keyboard.',
      'A horizontal pointer swipe changes slides after a 50px movement. controlsOnHover reveals controls on focus and touch as well as pointer hover.',
      'Current slide status is announced through a polite live region; inactive slide content is hidden from assistive technology.',
      'prefers-reduced-motion skips slide transition animation and disables the optional image pan.'
    ]
  },
  {
    number: '02',
    label: 'RESPONSIVE BEHAVIOR',
    title: 'What changes at smaller sizes',
    intro: 'The gallery fills its parent width. JavaScript responsive options and stylesheet breakpoints work together.',
    points: [
      'At 767px and below, Camera uses mobileAutoAdvance, mobileThumbnails, mobileFx, mobileEasing, and mobileNavHover. A stage narrower than 768px also uses mobile settings.',
      'The stylesheet uses a 680px container query, plus 600px and 380px viewport breakpoints for compact captions, controls, and thumbnails.',
      'Thumbnail rails use a horizontal layout at top/bottom and a vertical layout at left/right. The selected thumbnail scrolls into view.',
      'Use height for a proportional or fixed stage, or auto to follow the active image ratio. Use minHeight for a lower height limit.',
      'Set width on an application wrapper; Camera has no width option. ResizeObserver is used when available, with window resize as fallback.'
    ]
  },
  {
    number: '03',
    label: 'LIFECYCLE & MEDIA',
    title: 'Loading, transitions, and video cleanup',
    intro: 'The callbacks and methods expose the lifecycle; slide loading and video playback are asynchronous.',
    points: [
      'The first image load attempt completes before the optional initialization callback runs. The initial slide uses simpleFade (400ms unless reduced motion is requested).',
      'Transition callbacks use zero-based indexes. The initial transition reports fromIndex -1 and toIndex 0. onLoaded receives success=false when an image fails.',
      'Callbacks run with this set to the slideshow host. Camera has callback hooks but does not dispatch custom DOM events.',
      'goTo, next, and prev return promises. Calls made while a transition is already running are ignored rather than queued. Navigation wraps at either end.',
      'A repeated Camera call for the same host returns its existing instance. destroy stops timers, listeners, observers, and animations, then restores the original children and saved host attributes.',
      'Use iframe data-src to defer loading. data-video="hide" waits for a Play click; otherwise Camera activates the iframe when its slide appears and adds autoplay=1 to YouTube, Vimeo, and Dailymotion URLs. Playing video pauses autoplay.',
      'Caption entrance classes include moveFromLeft/Right/Top/Bottom, fadeIn, and fadeFromLeft/Right/Top/Bottom. Caption content is hidden during slide transitions.',
      'When another slide is selected, Camera clears the active iframe URL and restores that slide’s caption and Play button. While video is playing, an upper-right Close button stops and clears the iframe, returns to the slide image and caption, and resumes autoplay only if it was playing before video started.'
    ]
  },
  {
    number: '04',
    label: 'BROWSER SUPPORT & TROUBLESHOOTING',
    title: 'Requirements and common fixes',
    intro: 'The package does not publish a browser-version matrix. These checks follow the APIs used by the source.',
    points: [
      'Full transition effects require a modern browser with ES modules, DOM APIs, Promise, AbortController, Object.hasOwn, and Element.animate.',
      'Without Element.animate, Camera waits for the transition duration and then switches slides without animating. Reduced-motion preference also intentionally skips animation.',
      'No slide appears: import camera.css and make sure the host has at least one direct child div for a slide.',
      'An image is blank: verify data-src or descendant img src and check the remote URL. onStartLoading/onLoaded report attempts and success.',
      'A thumbnail is blank: set data-thumb or data-src. A descendant img src alone is not used as the thumbnail fallback.',
      'Caption background CSS is overridden: omit captionBgColor from options if your stylesheet should control --camera-caption-bg.',
      'Autoplay progress and image loading are separate: loader controls the pie/bar timer; loadingSpinner is an indeterminate image-download spinner.'
    ]
  }
];

export default function BehaviorSupportDocs() {
  return (
    <div className="docs-content behavior-docs-content">
      <div className="docs-intro-row">
        <div>
          <span className="docs-kicker">IMPLEMENTATION DETAILS</span>
          <h3>Behavior &amp; support.</h3>
        </div>
        <p>Accessibility, responsive rules, lifecycle behavior, browser requirements, and practical fixes for common integration issues.</p>
      </div>
      <div className="behavior-topic-grid">
        {topics.map((topic) => (
          <article className="behavior-topic" key={topic.number}>
            <span className="behavior-topic-label">{topic.number} / {topic.label}</span>
            <h4>{topic.title}</h4>
            <p>{topic.intro}</p>
            <ul>
              {topic.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <div className="docs-callout behavior-note">
        <strong>Need the complete reference?</strong>
        <span>The AI-ready <a href="/llms.txt">llms.txt</a> includes the full configuration table, accepted values, markup attributes, API signatures, and all supported transition and easing names.</span>
      </div>
    </div>
  );
}
