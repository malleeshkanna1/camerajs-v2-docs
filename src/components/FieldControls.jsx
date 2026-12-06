import React from "react";

export function Toggle({ label, checked, onChange, hint }) {
  return <label className="toggle-row">
    <span className="toggle-copy"><span>{label}</span>{hint && <small>{hint}</small>}</span>
    <input type="checkbox" checked={Boolean(checked)} onChange={(event) => onChange(event.target.checked)} />
    <span className="toggle-ui" aria-hidden="true" />
  </label>;
}

export function Field({ label, value, onChange, children, suffix }) {
  return <label className="field-row">
    <span>{label}</span>
    {children || <input value={value} onChange={(event) => onChange(event.target.value)} />}
    {suffix && <small>{suffix}</small>}
  </label>;
}

function colorPickerValue(value, fallback = '#ffffff') {
  const color = String(value ?? '').trim();
  if (/^#[\da-f]{6}$/i.test(color)) return color;
  if (/^#[\da-f]{8}$/i.test(color)) return color.slice(0, 7);
  const shortHex = color.match(/^#([\da-f])([\da-f])([\da-f])$/i);
  if (shortHex) return `#${shortHex[1]}${shortHex[1]}${shortHex[2]}${shortHex[2]}${shortHex[3]}${shortHex[3]}`;
  const shortHexAlpha = color.match(/^#([\da-f])([\da-f])([\da-f])[\da-f]$/i);
  if (shortHexAlpha) return `#${shortHexAlpha[1]}${shortHexAlpha[1]}${shortHexAlpha[2]}${shortHexAlpha[2]}${shortHexAlpha[3]}${shortHexAlpha[3]}`;
  const rgb = color.match(/^rgba?\(([^)]+)\)$/i);
  if (rgb) {
    const channels = rgb[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3).map((channel) => {
      const number = Number.parseFloat(channel);
      const scaled = channel.endsWith('%') ? number * 2.55 : number;
      return Math.round(Math.max(0, Math.min(255, scaled))).toString(16).padStart(2, '0');
    });
    if (channels.length === 3) return `#${channels.join('')}`;
  }
  return fallback;
}

function colorOpacity(value) {
  const color = String(value ?? '').trim();
  if (/^#[\da-f]{8}$/i.test(color)) return Math.round((parseInt(color.slice(7, 9), 16) / 255) * 100);
  const shortHexAlpha = color.match(/^#[\da-f]{3}([\da-f])$/i);
  if (shortHexAlpha) return Math.round((parseInt(shortHexAlpha[1] + shortHexAlpha[1], 16) / 255) * 100);
  const rgb = color.match(/^rgba?\(([^)]+)\)$/i);
  if (!rgb) return 100;
  const channels = rgb[1].replace(/,/g, ' ').replace(/\//g, ' / ').trim().split(/\s+/);
  const slashIndex = channels.indexOf('/');
  const alpha = slashIndex >= 0 ? channels[slashIndex + 1] : channels[3];
  if (!alpha) return 100;
  const parsed = Number.parseFloat(alpha);
  if (!Number.isFinite(parsed)) return 100;
  return Math.round(Math.max(0, Math.min(1, alpha.endsWith('%') ? parsed / 100 : parsed)) * 100);
}

function colorWithOpacity(hex, opacity) {
  const channels = String(hex).match(/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
  const alpha = Math.max(0, Math.min(100, Number(opacity))) / 100;
  if (!channels || alpha >= 1) return hex;
  return `rgba(${parseInt(channels[1], 16)}, ${parseInt(channels[2], 16)}, ${parseInt(channels[3], 16)}, ${Number(alpha.toFixed(2))})`;
}

export function ColorField({ label, value, onChange, fallback, allowTransparent = true, allowTheme = false }) {
  const transparent = allowTransparent && value === 'transparent';
  const theme = allowTheme && value === '';
  const pickerValue = colorPickerValue(value, fallback);
  const opacity = transparent ? 0 : colorOpacity(value);
  return <div className="field-row color-field-row">
    <span>{label}</span>
    <div className="color-field-controls">
      <div className="color-field-main">
        <input type="color" aria-label={label} value={pickerValue} disabled={transparent || theme} onChange={(event) => onChange(colorWithOpacity(event.target.value, opacity))} />
      {allowTransparent && <label className="color-mode"><input type="checkbox" checked={transparent} onChange={(event) => onChange(event.target.checked ? 'transparent' : pickerValue)} />Transparent</label>}
      {allowTheme && <label className="color-mode"><input type="checkbox" checked={theme} onChange={(event) => onChange(event.target.checked ? '' : pickerValue)} />Theme</label>}
      </div>
      <label className="color-opacity">
        <span>Opacity</span>
        <input type="range" min="0" max="100" step="1" aria-label={`${label} opacity`} value={opacity} disabled={transparent || theme} onChange={(event) => onChange(colorWithOpacity(pickerValue, event.target.value))} />
        <small>{opacity}%</small>
      </label>
    </div>
  </div>;
}
