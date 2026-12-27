import { CAMERA_DEFAULTS, CAMERA_EFFECTS } from "@malleeshkanna1/camera-js";
import { Code2, Copy, Monitor, RotateCcw, Smartphone, Sparkles, Tablet } from 'lucide-react';
import { Toggle, Field, ColorField } from "./FieldControls.jsx";
import React from 'react';

const cornerRevealEffects = new Set([
  'topLeftBottomRight', 'bottomRightTopLeft', 'bottomLeftTopRight', 'topRightBottomLeft'
]);

const effectGroups = [
  { title: 'Fade', effects: CAMERA_EFFECTS.filter((effect) => effect === 'simpleFade') },
  { title: 'Curtains', effects: CAMERA_EFFECTS.filter((effect) => effect.startsWith('curtain')) },
  { title: 'Blind curtains', effects: CAMERA_EFFECTS.filter((effect) => effect.startsWith('blindCurtain')) },
  { title: 'Grid & mosaic', effects: CAMERA_EFFECTS.filter((effect) => effect === 'stampede' || effect.startsWith('mosaic')) },
  { title: 'Corner reveals', effects: CAMERA_EFFECTS.filter((effect) => cornerRevealEffects.has(effect)) },
  { title: 'Scroll', effects: CAMERA_EFFECTS.filter((effect) => effect.startsWith('scroll')) }
];

function SettingGroup({ number, title, className = '', children }) {
  return <section className={`panel-group ${className}`.trim()}>
    <h4 className="group-heading">
      <div className="group-title">
        <span className="group-number">{number}</span>
        <span className="group-name">{title}</span>
      </div>
    </h4>
    <div className="group-content">{children}</div>
  </section>;
}

export default function SlideshowStudio({ options, change, reset, copyConfiguration, copyState, configCode, sizeMode, setSizeMode, activeEffect, selectEffect, sliderRef }) {
  const optionKeys = Object.keys(CAMERA_DEFAULTS);
  const editableSettingCount = Object.values(CAMERA_DEFAULTS).filter((value) => typeof value !== 'function').length;
  const callbackOptionCount = optionKeys.length - editableSettingCount;
  const customEffect = options.fx !== 'random' && !CAMERA_EFFECTS.includes(options.fx);
  const controlVisibility = options.controlsOnHover ? 'hidden' : options.navigationHover ? 'dim' : 'always';

  function chooseEffect(value) {
    if (value === 'custom') {
      if (!customEffect) change('fx', 'curtainTopLeft, mosaic');
      return;
    }
    selectEffect(value);
  }

  function changeControlVisibility(value) {
    change('navigationHover', value === 'dim');
    change('controlsOnHover', value === 'hidden');
    change('mobileNavHover', '');
  }

  return (
    <section className="studio-section" id="playground">
      <div className="section-heading">
        <div><div className="eyebrow">THE INTERACTIVE STUDIO</div><h2>Set the scene.</h2></div>
        <p>Pick an effect, change the controls, then resize the stage to see the layout adapt. Every setting updates the slideshow as you go.</p>
      </div>

      <div className="studio-layout">
        <div className="preview-column">
          <div className="preview-toolbar">
            <div className="preview-label"><span className="preview-led" /> {sizeMode === 'code' ? 'LIVE CONFIG' : 'LIVE PREVIEW'} <span className="preview-current">· {sizeMode === 'code' ? 'ready to copy' : activeEffect}</span></div>
            <div className="device-switch" role="group" aria-label="Preview width">
              {[['desktop', 'Desktop', Monitor], ['tablet', 'Tablet', Tablet], ['mobile', 'Mobile', Smartphone], ['code', 'Code', Code2]].map(([value, label, Icon]) => <button type="button" key={value} className={sizeMode === value ? 'selected' : ''} aria-pressed={sizeMode === value} onClick={() => setSizeMode(value)}><Icon aria-hidden="true" />{label}</button>)}
            </div>
          </div>
          <div className={`preview-frame preview-${sizeMode}`}>
            <div className="preview-inner" hidden={sizeMode === 'code'}>
              <div className="camera_wrap" ref={sliderRef} aria-label="Travel photo slideshow">
              </div>
            </div>
            {sizeMode === 'code' ? <div className="config-preview">
              <div className="config-preview-head">
                <div><span className="config-kicker">GENERATED FROM CURRENT SETTINGS</span><strong>Paste this into your app</strong></div>
                <button type="button" className="copy-config" onClick={copyConfiguration}>
                  <Copy aria-hidden="true" />
                  {copyState}
                </button>
              </div>
              <pre className="config-code"><code>{configCode}</code></pre>
              <div className="config-preview-foot">Includes all active options and callback examples · {Object.keys(options).filter((key) => typeof options[key] !== 'function').length} settings</div>
            </div> : <div className="stage-caption"><span>{sizeMode.toUpperCase()} PREVIEW</span><span>{sizeMode === 'desktop' ? 'Full fluid width' : sizeMode === 'tablet' ? '768 px stage' : '390 px stage'}</span></div>}
          </div>
          <div className="effect-section-head"><div><div className="eyebrow">TRANSITION LIBRARY</div><h3>Choose a transition</h3></div><span>{CAMERA_EFFECTS.length} EFFECTS</span></div>
          <div className="effect-browser">
            <div className="effect-random-row">
              <span className="effect-group-label">Automatic</span>
              <button type="button" aria-pressed={activeEffect === 'random'} className={activeEffect === 'random' ? 'effect-chip selected' : 'effect-chip'} onClick={() => selectEffect('random')}><span><Sparkles aria-hidden="true" /></span>random</button>
            </div>
            {effectGroups.map((group) => <section className="effect-group" key={group.title}>
              <div className="effect-group-heading"><h4>{group.title}</h4><span>{group.effects.length} {group.effects.length === 1 ? 'effect' : 'effects'}</span></div>
              <div className="effect-grid">
                {group.effects.map((effect) => <button type="button" key={effect} aria-pressed={activeEffect === effect} className={activeEffect === effect ? 'effect-chip selected' : 'effect-chip'} onClick={() => selectEffect(effect)}><span>{String(CAMERA_EFFECTS.indexOf(effect) + 1).padStart(2, '0')}</span>{effect}</button>)}
              </div>
            </section>)}
          </div>
        </div>

        <aside className="options-panel">
          <div className="panel-top">
            <div><div className="eyebrow">SLIDESHOW SETTINGS</div><h3>Quick setup</h3></div>
            <div className="panel-actions">
              <button type="button" className="copy-config panel-copy-config" onClick={copyConfiguration}>
                <Copy aria-hidden="true" />
                {copyState}
              </button>
              <button type="button" className="reset-button" onClick={reset}><RotateCcw aria-hidden="true" />Reset</button>
            </div>
          </div>
          <div className="panel-scroll">
            <SettingGroup number="01" title="Transition effect" className="quick-setup">
              <Field label="Transition effect">
                <select value={customEffect ? 'custom' : options.fx} onChange={(event) => chooseEffect(event.target.value)}>
                  <option value="random">Random</option>
                  {CAMERA_EFFECTS.map((effect) => <option key={effect} value={effect}>{effect}</option>)}
                  <option value="custom">Custom sequence</option>
                </select>
              </Field>
              {customEffect && <Field label="Effect sequence" value={options.fx} suffix="comma-separated">
                <input value={options.fx} onChange={(event) => change('fx', event.target.value)} aria-label="Comma-separated transition effect sequence" />
              </Field>}
              <Field label="Image brightness" value={options.imageBrightness} suffix={`${options.imageBrightness}%`}>
                <input type="range" min="0" max="100" step="1" aria-label="Image brightness percentage" value={options.imageBrightness} onChange={(event) => change('imageBrightness', Number(event.target.value))} />
              </Field>
            </SettingGroup>

            <SettingGroup number="02" title="Colors">
              <ColorField label="Caption background" value={options.captionBgColor} fallback="#183a31" onChange={(value) => change('captionBgColor', value)} />
              <ColorField label="Control background" value={options.controlBgColor} fallback="#183a31" onChange={(value) => change('controlBgColor', value)} />
              <ColorField label="Control icon color" value={options.controlColor} fallback="#ffffff" onChange={(value) => change('controlColor', value)} />
              <ColorField label="Control border color" value={options.controlBorderColor} fallback="#ffffff" allowTransparent onChange={(value) => change('controlBorderColor', value)} />
              <ColorField label="Hover background" value={options.controlHoverBgColor} fallback="#ffffff" allowTransparent onChange={(value) => change('controlHoverBgColor', value)} />
              <ColorField label="Hover icon color" value={options.controlHoverColor} fallback="#173c33" onChange={(value) => change('controlHoverColor', value)} />
              <ColorField label="Hover border color" value={options.controlHoverBorderColor} fallback="#ffffff" allowTransparent onChange={(value) => change('controlHoverBorderColor', value)} />
              <ColorField label="Pagination dot color" value={options.paginationColor} fallback="#566663" onChange={(value) => change('paginationColor', value)} />
              <ColorField label="Active dot color" value={options.paginationActiveColor} fallback="#85ddc8" onChange={(value) => change('paginationActiveColor', value)} />
              <ColorField label="Thumbnail highlight border" value={options.thumbnailActiveBorderColor} fallback="#1e5249" onChange={(value) => change('thumbnailActiveBorderColor', value)} />
              <ColorField label="Timer color" value={options.loaderColor} fallback="#d9fff4" onChange={(value) => change('loaderColor', value)} />
              <ColorField label="Timer background" value={options.loaderBgColor} fallback="#14221f" allowTransparent onChange={(value) => change('loaderBgColor', value)} />
            </SettingGroup>

            <SettingGroup number="03" title="Playback & loading">
              <Toggle label="Auto advance" hint="Move to the next slide on a timer" checked={options.autoAdvance} onChange={(value) => change('autoAdvance', value)} />
              <Toggle label="Mobile autoplay" checked={options.mobileAutoAdvance} onChange={(value) => change('mobileAutoAdvance', value)} />
              <Toggle label="Pause on hover" checked={options.hover} onChange={(value) => change('hover', value)} />
              <Toggle label="Pause on slide click" checked={options.pauseOnClick} onChange={(value) => change('pauseOnClick', value)} />
              <Field label="Slide interval" value={options.time} suffix={`${options.time} ms`}>
                <input type="range" min="2500" max="12000" step="500" value={options.time} onChange={(event) => change('time', Number(event.target.value))} />
              </Field>
              <Field label="Transition time" value={options.transPeriod} suffix={`${options.transPeriod} ms`}>
                <input type="range" min="300" max="2400" step="100" value={options.transPeriod} onChange={(event) => change('transPeriod', Number(event.target.value))} />
              </Field>
              <Field label="Autoplay timer">
                <select value={options.loader} onChange={(event) => change('loader', event.target.value)}>
                  <option value="none">Off</option><option value="pie">Ring</option><option value="bar">Bar</option>
                </select>
              </Field>
              {options.loader !== 'none' && <Field label={options.loader === 'bar' ? 'Bar position' : 'Ring position'}>
                <select value={options.loader === 'bar' ? options.barPosition : options.piePosition} onChange={(event) => change(options.loader === 'bar' ? 'barPosition' : 'piePosition', event.target.value)}>
                  {(options.loader === 'bar' ? ['bottom', 'top'] : ['rightTop', 'leftTop', 'leftBottom', 'rightBottom']).map((position) => <option key={position} value={position}>{position}</option>)}
                </select>
              </Field>}
              {options.loader === 'bar' && <Field label="Bar fill direction">
                <select value={options.barDirection} onChange={(event) => change('barDirection', event.target.value)}>
                  {['leftToRight', 'rightToLeft', 'topToBottom', 'bottomToTop'].map((direction) => <option key={direction} value={direction}>{direction}</option>)}
                </select>
              </Field>}
              <Toggle label="CDN image loading spinner" hint="Show while the next slide image downloads" checked={options.loadingSpinner} onChange={(value) => change('loadingSpinner', value)} />
            </SettingGroup>

            <SettingGroup number="04" title="Controls & navigation">
              <Toggle label="Previous / next" checked={options.navigation} onChange={(value) => change('navigation', value)} />
              <Toggle label="Pagination dots" checked={options.pagination} onChange={(value) => change('pagination', value)} />
              <Toggle label="Thumbnail strip" checked={options.thumbnails} onChange={(value) => change('thumbnails', value)} />
              <Toggle label="Show thumbnails on mobile" hint="Keep the thumbnail rail visible on narrow layouts" checked={options.mobileThumbnails} onChange={(value) => change('mobileThumbnails', value)} />
              <Toggle label="Play / pause button" checked={options.playPause} onChange={(value) => change('playPause', value)} />
              <Field label="Desktop control visibility">
                <select value={controlVisibility} onChange={(event) => changeControlVisibility(event.target.value)}>
                  <option value="always">Always visible</option><option value="dim">Dim until hover</option><option value="hidden">Hide until hover</option>
                </select>
              </Field>
            </SettingGroup>

            <SettingGroup number="05" title="Image & motion">
              <Field label="Image motion">
                <select value={options.imageMotion} onChange={(event) => change('imageMotion', event.target.value)}>
                  <option value="none">Off</option><option value="panLeft">Slow pan left</option><option value="panRight">Slow pan right</option><option value="panUp">Slow pan up</option><option value="panDown">Slow pan down</option>
                </select>
              </Field>
              <Field label="Frame height">
                <select value={options.height} onChange={(event) => change('height', event.target.value)}><option value="56%">Wide · 56%</option><option value="66%">Classic · 66%</option><option value="360px">Fixed · 360 px</option><option value="auto">Image ratio · auto</option></select>
              </Field>
              <Field label="Minimum height"><input value={options.minHeight} onChange={(event) => change('minHeight', event.target.value)} /></Field>
              <Field label="Image alignment">
                <select value={options.alignment} onChange={(event) => change('alignment', event.target.value)}>{['topLeft', 'topCenter', 'topRight', 'centerLeft', 'center', 'centerRight', 'bottomLeft', 'bottomCenter', 'bottomRight'].map((value) => <option key={value} value={value}>{value}</option>)}</select>
              </Field>
              <Toggle label="Show full portrait image" checked={options.portrait} onChange={(value) => change('portrait', value)} />
              <Field label="Slide direction">
                <select value={options.slideOn} onChange={(event) => change('slideOn', event.target.value)}><option value="random">Random</option><option value="next">Reveal incoming</option><option value="prev">Reveal outgoing</option></select>
              </Field>
              <Field label="Desktop easing">
                <select value={options.easing} onChange={(event) => change('easing', event.target.value)}>{['easeInOutExpo', 'easeOutCubic', 'easeInOutCubic', 'easeOutBack', 'easeOutBounce', 'linear'].map((value) => <option key={value} value={value}>{value}</option>)}</select>
              </Field>
              <Field label="Mobile transition">
                <select value={options.mobileFx} onChange={(event) => change('mobileFx', event.target.value)}><option value="simpleFade">simpleFade</option><option value="scrollHorz">scrollHorz</option><option value="mosaic">mosaic</option><option value="default">Use desktop effect</option></select>
              </Field>
              <Field label="Mobile easing">
                <select value={options.mobileEasing} onChange={(event) => change('mobileEasing', event.target.value)}>{['easeOutCubic', 'easeInOutExpo', 'easeOutBack', 'linear', ''].map((value) => <option key={value} value={value}>{value || 'Use desktop easing'}</option>)}</select>
              </Field>
            </SettingGroup>

            <SettingGroup number="06" title="Layout & control size">
              <Field label="Thumbnail position">
                <select value={options.thumbnailsPosition} onChange={(event) => change('thumbnailsPosition', event.target.value)}>{['bottom', 'top', 'left', 'right'].map((value) => <option key={value} value={value}>{value}</option>)}</select>
              </Field>
              <Field label="Thumbnail size" value={options.thumbnailSize} suffix={`${options.thumbnailSize} px`}>
                <input type="range" min="56" max="180" step="8" value={options.thumbnailSize} onChange={(event) => change('thumbnailSize', Number(event.target.value))} />
              </Field>
              <Field label="Play / pause position">
                <select value={options.playPausePosition} onChange={(event) => change('playPausePosition', event.target.value)}>{['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map((value) => <option key={value} value={value}>{value}</option>)}</select>
              </Field>
              <Field label="Play / pause size" value={options.playPauseSize} suffix={`${options.playPauseSize} px`}>
                <input type="range" min="30" max="64" step="2" value={options.playPauseSize} onChange={(event) => change('playPauseSize', Number(event.target.value))} />
              </Field>
              <Field label="Previous / next size" value={options.navigationSize} suffix={`${options.navigationSize} px`}>
                <input type="range" min="24" max="80" step="2" value={options.navigationSize} onChange={(event) => change('navigationSize', Number(event.target.value))} />
              </Field>
              <Field label="Control icon size" value={options.controlIconSize} suffix={`${options.controlIconSize} px`}>
                <input type="range" min="8" max="40" step="2" value={options.controlIconSize} onChange={(event) => change('controlIconSize', Number(event.target.value))} />
              </Field>
              <Field label="Control corner radius">
                <select value={options.controlRadius} onChange={(event) => change('controlRadius', event.target.value)}>{[['0px', 'Square'], ['4px', 'Soft'], ['10px', 'Rounded'], ['50%', 'Circular']].map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
              </Field>
              <Field label="Video play button radius">
                <select value={options.videoButtonRadius} onChange={(event) => change('videoButtonRadius', event.target.value)}>{[['0px', 'Square'], ['4px', 'Soft'], ['10px', 'Rounded'], ['50%', 'Circular']].map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
              </Field>
              <Field label="Pagination position">
                <select value={options.paginationPosition} onChange={(event) => change('paginationPosition', event.target.value)}>{['top', 'bottom'].map((value) => <option key={value} value={value}>{value}</option>)}</select>
              </Field>
              <Toggle label="Dots inside slideshow" hint="Place pagination over the image stage" checked={options.paginationInside} onChange={(value) => change('paginationInside', value)} />
              <Field label="Pagination dot size" value={options.paginationSize} suffix={`${options.paginationSize} px`}>
                <input type="range" min="4" max="14" step="1" value={options.paginationSize} onChange={(event) => change('paginationSize', Number(event.target.value))} />
              </Field>
              <Field label="Pagination spacing" value={options.paginationGap} suffix={`${options.paginationGap} px`}>
                <input type="range" min="0" max="16" step="1" value={options.paginationGap} onChange={(event) => change('paginationGap', Number(event.target.value))} />
              </Field>
            </SettingGroup>

            <section className="advanced-settings">
              <h4 className="advanced-heading">Advanced options</h4>
              <div className="advanced-grid">
                <Field label="Control border width" value={options.controlBorderWidth} suffix={`${options.controlBorderWidth} px`}>
                  <input type="range" min="0" max="4" step="1" value={options.controlBorderWidth} onChange={(event) => change('controlBorderWidth', Number(event.target.value))} />
                </Field>
                <Field label="Navigation and play opacity" value={Math.round(options.controlOpacity * 100)} suffix="%">
                  <input type="range" min="0" max="1" step="0.05" value={options.controlOpacity} onChange={(event) => change('controlOpacity', Number(event.target.value))} />
                </Field>
                <Field label="Navigation and play hover opacity" value={Math.round(options.controlHoverOpacity * 100)} suffix="%">
                  <input type="range" min="0" max="1" step="0.05" value={options.controlHoverOpacity} onChange={(event) => change('controlHoverOpacity', Number(event.target.value))} />
                </Field>
                <Field label="Grid columns"><input type="number" min="1" max="24" value={options.cols} onChange={(event) => change('cols', Number(event.target.value))} /></Field>
                <Field label="Grid rows"><input type="number" min="1" max="16" value={options.rows} onChange={(event) => change('rows', Number(event.target.value))} /></Field>
                <Field label="Slice columns"><input type="number" min="0" max="24" value={options.slicedCols} onChange={(event) => change('slicedCols', Number(event.target.value))} /></Field>
                <Field label="Slice rows"><input type="number" min="0" max="16" value={options.slicedRows} onChange={(event) => change('slicedRows', Number(event.target.value))} /></Field>
                <Field label="Grid delay"><input type="number" min="0" max="1000" step="50" value={options.gridDifference} onChange={(event) => change('gridDifference', Number(event.target.value))} /></Field>
                <Field label="Timer opacity"><input type="range" min="0.1" max="1" step="0.1" value={options.loaderOpacity} onChange={(event) => change('loaderOpacity', Number(event.target.value))} /></Field>
                <Field label="Timer padding"><input type="number" min="0" max="12" value={options.loaderPadding} onChange={(event) => change('loaderPadding', Number(event.target.value))} /></Field>
                <Field label="Timer stroke"><input type="number" min="1" max="12" value={options.loaderStroke} onChange={(event) => change('loaderStroke', Number(event.target.value))} /></Field>
                <Field label="Pie diameter"><input type="number" min="20" max="80" value={options.pieDiameter} onChange={(event) => change('pieDiameter', Number(event.target.value))} /></Field>
                <Field label="Mobile navigation dimming">
                  <select value={options.mobileNavHover === '' ? '' : options.mobileNavHover ? 'true' : 'false'} onChange={(event) => change('mobileNavHover', event.target.value === '' ? '' : event.target.value === 'true')}><option value="">Follow desktop dim setting</option><option value="false">Always visible</option><option value="true">Dim until interaction</option></select>
                </Field>
                <Toggle label="Block image context menu" hint="Suppress the browser right-click menu over the slideshow" checked={options.overlayer} onChange={(value) => change('overlayer', value)} />
                <Toggle label="Fade grid tiles" checked={options.opacityOnGrid} onChange={(value) => change('opacityOnGrid', value)} />
              </div>
            </section>
          </div>
          <div className="option-count"><span>{editableSettingCount} editable settings</span><span>{CAMERA_EFFECTS.length} effects</span><span>{callbackOptionCount} callback examples</span></div>
        </aside>
      </div>
    </section>
  );
}
