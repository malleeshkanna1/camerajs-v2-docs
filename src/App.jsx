import React, { useEffect, useMemo, useRef, useState } from "react";
import camera, { CAMERA_EFFECTS } from "@malleeshkanna1/camera-js";
import { initialOptions } from "./data/demoOptions.js";
import { photos, prepareSlides } from "./data/photos.js";
import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import FeatureRail from "./components/FeatureRail.jsx";
import DocumentationSection from "./components/DocumentationSection.jsx";
import EventLog from "./components/EventLog.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SlideshowStudio from "./components/SlideshowStudio.jsx";

function App() {
  const sliderRef = useRef(null);
  const playerRef = useRef(null);
  const [options, setOptions] = useState(initialOptions);
  const [sizeMode, setSizeMode] = useState('desktop');
  const [copyState, setCopyState] = useState('Copy config');
  const [activeEffect, setActiveEffect] = useState(initialOptions.fx);
  const [events, setEvents] = useState([]);
  const configCode = useMemo(() => {
    const configuredOptions = Object.entries(options)
      .filter(([, value]) => typeof value !== 'function' && value !== undefined)
      .map(([key, value]) => `  ${key}: ${JSON.stringify(value)},`);
    const callbacks = [
      '  onStartLoading(index, src) { console.info(`Loading slide ${index + 1}`, src); },',
      '  onLoaded(index, src, success) { console.info(`Slide ${index + 1} loaded:`, success, src); },',
      '  onStartTransition(from, to, effect) { console.info(`Transition ${from + 1} → ${to + 1}:`, effect); },',
      '  onEndTransition(from, to, effect) { console.info(`Slide ${to + 1} shown:`, effect); }'
    ];
    return [
      "import Camera from '@malleeshkanna1/camera-js';",
      "import '@malleeshkanna1/camera-js/camera.min.css';",
      '',
      "const slideshow = Camera('.camera_wrap', {",
      ...configuredOptions,
      ...callbacks,
      '});',
      '',
      '// Controls: slideshow.next(), slideshow.prev(), slideshow.play(), slideshow.pause()'
    ].join('\n');
  }, [options]);

  useEffect(() => {
    prepareSlides(sliderRef.current);
    playerRef.current = camera(sliderRef.current, {
      ...initialOptions,
      onStartLoading: (index) => note(`Loading image ${index + 1}`),
      onLoaded: (index, _src, success) => note(success ? `Image ${index + 1} ready` : `Image ${index + 1} unavailable`),
      onStartTransition: (_from, to, effect) => note(`${effect} → slide ${to + 1}`),
      onEndTransition: (_from, to) => note(`Slide ${to + 1} shown`)
    });
    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!playerRef.current) return;
    const callbacks = {
      onStartLoading: (index) => note(`Loading image ${index + 1}`),
      onLoaded: (index, _src, success) => note(success ? `Image ${index + 1} ready` : `Image ${index + 1} unavailable`),
      onStartTransition: (_from, to, effect) => note(`${effect} → slide ${to + 1}`),
      onEndTransition: (_from, to) => note(`Slide ${to + 1} shown`)
    };
    playerRef.current.setOptions({ ...options, ...callbacks });
  }, [options]);

  function note(message) {
    setEvents((current) => [message, ...current].slice(0, 5));
  }

  function change(key, value) {
    setOptions((current) => ({ ...current, [key]: value }));
    if (key === 'fx') setActiveEffect(value === 'random' || CAMERA_EFFECTS.includes(value) ? value : 'custom sequence');
  }

  function selectEffect(effect) {
    setActiveEffect(effect);
    change('fx', effect);
  }

  function reset() {
    setOptions(initialOptions);
    setActiveEffect(initialOptions.fx);
    setCopyState('Copy config');
  }

  async function copyConfiguration() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(configCode);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = configCode;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.append(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        textarea.remove();
        if (!copied) throw new Error('Clipboard copy failed');
      }
      setCopyState('Copied!');
    } catch {
      setCopyState('Copy failed');
    }
    window.setTimeout(() => setCopyState('Copy config'), 1800);
  }

  return <main>
    <SiteHeader />

    <HeroSection image={photos[0].src} />

    <FeatureRail />

    <DocumentationSection />

    <SlideshowStudio options={options} change={change} reset={reset} copyConfiguration={copyConfiguration} copyState={copyState} configCode={configCode} sizeMode={sizeMode} setSizeMode={setSizeMode} activeEffect={activeEffect} selectEffect={selectEffect} sliderRef={sliderRef} />

    <EventLog events={events} />

    <SiteFooter />
  </main>;
}

export default App;
