import React from "react";
import { Code2, Hand, Monitor, Sparkles } from 'lucide-react';

const features = [
  [Sparkles, '28 named effects', 'mosaics, curtains, scrolls'],
  [Hand, 'Touch ready', 'swipe and thumbnail navigation'],
  [Monitor, 'Viewport aware', 'desktop, tablet, and phone'],
  [Code2, 'Vanilla core', 'no jQuery or UI plugins']
];

export default function FeatureRail() {
  return <section className="feature-rail" aria-label="Camera features">
    {features.map(([Icon, title, detail]) => <div key={title}><Icon className="feature-rail-icon" aria-hidden="true" /><b>{title}</b><small>{detail}</small></div>)}
  </section>;
}
