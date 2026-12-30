import React from 'react';
import CodeBlock from './CodeBlock.jsx';
import { CAMERA_PACKAGE_NAME } from '../data/packageInfo.js';

const typeRows = [
  ['CameraOptions', 'Optional initialization and setOptions/update values. See Config for all defaults and accepted values.'],
  ['CameraResolvedOptions', 'CameraOptions with every option present after defaults are applied.'],
  ['CameraEffect / CameraFx', 'One of the 28 effects; CameraFx also accepts random or a comma-separated effect sequence.'],
  ['CameraEasing / CameraEasingValue', 'A built-in easing name, or a supported CSS timing-function value for CameraEasingValue.'],
  ['CameraAlignment', 'The nine image focal-point positions.'],
  ['CameraImageMotion', 'none, panLeft, panRight, panUp, or panDown.'],
  ['CameraPosition / CameraCorner', 'Rail positions (top, bottom, left, right) and control corners (topLeft, topRight, bottomLeft, bottomRight).'],
  ['CameraCssLength / CameraDimension', 'CSS lengths in px, rem, em, %, vw, or vh; CameraDimension also accepts a number.'],
  ['CameraColor', 'A CSS color string.'],
  ['CameraTarget', 'A CSS selector, one Element, or an iterable of Elements.'],
  ['CameraInitCallback', '(this: Element, instance: CameraSlideshow) => void.'],
  ['CameraStartLoadingCallback', '(this: Element, index: number, src: string) => void.'],
  ['CameraLoadedCallback', '(this: Element, index: number, src: string, success: boolean) => void.'],
  ['CameraTransitionCallback', '(this: Element, fromIndex: number, toIndex: number, effect: string) => void.']
];

const vanillaExample = `import Camera, {
  type CameraEffect,
  type CameraEasing,
  type CameraOptions
} from '${CAMERA_PACKAGE_NAME}';
import '${CAMERA_PACKAGE_NAME}/camera.css';

const effect: CameraEffect = 'mosaic';
const easing: CameraEasing = 'easeOutExpo';
const options: CameraOptions = {
  fx: effect,
  easing,
  thumbnails: true,
  thumbnailsPosition: 'right',
  minHeight: '280px'
};

const host = document.querySelector<HTMLDivElement>('#gallery');
if (host) {
  const gallery = Camera(host, options, (instance) => {
    console.info('Ready on slide', instance.currentIndex);
  });
  gallery.next();
}`;

const reactExample = `import { useEffect, useRef } from 'react';
import Camera, { type CameraOptions } from '${CAMERA_PACKAGE_NAME}';
import '${CAMERA_PACKAGE_NAME}/camera.css';

const options: CameraOptions = {
  fx: 'mosaic',
  thumbnails: true,
  mobileThumbnails: false
};

export function Gallery() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!host.current) return;
    const gallery = Camera(host.current, options);
    return () => gallery.destroy();
  }, []);

  return <div className="camera_wrap" id="gallery" ref={host} aria-label="Travel photographs">
    <div><img src="/images/gallery/field-note-02-alpine-lake.webp" alt="Alpine lake and forest reflected in still water" /></div>
    <div><img src="/images/gallery/field-note-03-pacific-coast.webp" alt="Blue ocean waves rolling toward a sandy shoreline" /></div>
  </div>;
}`;

const apiExample = `import Camera, {
  type CameraOptions,
  type CameraTarget,
  type CameraSlideshow
} from '${CAMERA_PACKAGE_NAME}';

const host = document.querySelector('#gallery');
const target: CameraTarget | null = host;
const options: CameraOptions = { autoAdvance: false };

if (target instanceof Element) {
  const gallery: CameraSlideshow = Camera(target, options);
  gallery.setOptions({ fx: 'scrollHorz' });
  gallery.destroy();
}`;

export default function TypeScriptDocs() {
  return <div className="docs-content typescript-docs-content">
    <div className="docs-intro-row">
      <div><span className="docs-kicker">CAMERA.D.TS · NO EXTRA TYPES PACKAGE</span><h3>Typed setup for Camera.</h3></div>
      <p>The package includes TypeScript declarations. Import the same Camera API and get editor suggestions for options, transition names, positions, and callback arguments.</p>
    </div>

    <div className="docs-callout"><strong>Type check and IntelliSense</strong><span>TypeScript reports unsupported option names and invalid union values such as an unknown transition or thumbnail position. CSS color values remain strings and are not color-validated by the declarations.</span></div>

    <div className="typescript-examples">
      <section className="typescript-example-card"><div><span className="docs-kicker">VANILLA TYPESCRIPT</span><h4>Initialize from a real DOM element.</h4><p>Passing an Element selects the single-instance overload, so the returned value has slideshow methods.</p></div><CodeBlock label="TYPESCRIPT MODULE" language="typescript" code={vanillaExample} /></section>
      <section className="typescript-example-card"><div><span className="docs-kicker">REACT TSX</span><h4>Initialize and clean up with a ref.</h4><p>The same declarations work in framework code. For Angular, pass <code>ElementRef.nativeElement</code> after the host is mounted.</p></div><CodeBlock label="REACT COMPONENT" language="typescript" code={reactExample} /></section>
      <section className="typescript-example-card"><div><span className="docs-kicker">TARGETS AND METHODS</span><h4>Use the public API types.</h4><p><code>CameraTarget</code> describes the accepted host forms. <code>CameraSlideshow</code> exposes the instance methods and state.</p></div><CodeBlock label="TYPESCRIPT API" language="typescript" code={apiExample} /></section>
    </div>

    <div className="typescript-reference">
      <div><span className="docs-kicker">EXPORTED TYPE REFERENCE</span><h4>Types in camera.d.ts</h4><p>These are the type names shipped by the package; they are compile-time definitions, not runtime JavaScript values.</p></div>
      <div className="config-table-wrap typescript-table-wrap"><table className="config-table typescript-type-table"><thead><tr><th scope="col">Type</th><th scope="col">What it describes</th></tr></thead><tbody>{typeRows.map(([name, description]) => <tr key={name}><td><code>{name}</code></td><td>{description}</td></tr>)}</tbody></table></div>
    </div>

    <div className="api-docs-layout typescript-exports">
      <section className="api-method-list"><h4>Runtime exports</h4><article><code>default / camera</code><p>Initialize by selector, Element, or iterable of Elements. A single Element returns one instance; selector and iterable calls are typed as an instance or instance array.</p></article><article><code>CameraSlideshow</code><p>Class constructor accepts an Element, optional CameraOptions, and optional initialization callback.</p></article></section>
      <section className="api-callback-list"><h4>Read-only exports</h4><article><code>CAMERA_DEFAULTS</code><p>Readonly object containing the resolved default option types.</p></article><article><code>CAMERA_EFFECTS / CAMERA_EASINGS</code><p>Readonly arrays of the supported effect and easing names.</p></article></section>
    </div>

    <div className="docs-callout"><strong>Use Config for option details</strong><span>The Config tab documents every default and accepted option value. This tab covers the TypeScript shapes and usage examples from the shipped declaration file.</span></div>
  </div>;
}
