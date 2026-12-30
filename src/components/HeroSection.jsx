import React from 'react';
import { Download } from 'lucide-react';
import { CAMERA_DOWNLOAD_URL, SITE_CONFIG } from '../data/packageInfo.js';

export default function HeroSection({ image }) {
  return <section className="hero" id="top">
    <div className="hero-copy">
      <div className="eyebrow"><span className="live-dot" /> CAMERA V2 · RESPONSIVE SLIDESHOW</div>
      <h1>Stories move<br />with <em>Camera V2.</em></h1>
      <div className="hero-intro">
        <p>A modern, responsive rework of the original <strong>CameraJS</strong> by {SITE_CONFIG.originalPublisherName}. Explore the original release and try out every control in the live studio. Special thanks to <strong>{SITE_CONFIG.originalAuthorName}</strong> for creating the original CameraJS. Please consider starring the <a href={SITE_CONFIG.originalCameraRepositoryUrl} target="_blank" rel="noopener noreferrer"><strong>original Camera project on GitHub</strong></a> to show your support.</p>
        <p>Reworked and maintained by <a href={SITE_CONFIG.maintainerLinkedInUrl} target="_blank" rel="noopener noreferrer" aria-label={`${SITE_CONFIG.maintainerName} LinkedIn profile`}><strong>{SITE_CONFIG.maintainerName}</strong></a>.</p>
      </div>
      <div className="hero-actions">
        <a className="primary-link github-link" href={SITE_CONFIG.repositoryUrl} target="_blank" rel="noopener noreferrer" title="Camera V2 source code" aria-label="Camera V2 source code on GitHub"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.48-1.34-5.48-5.96 0-1.32.47-2.39 1.23-3.23-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.63-2.81 5.65-5.49 5.95.43.38.81 1.12.81 2.26v3.35c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" /></svg> GitHub <span>View source</span></a>
        <a className="primary-link download-link" href={CAMERA_DOWNLOAD_URL} aria-label="Download CameraJS V2 distribution"><Download aria-hidden="true" /> Download</a>
      </div>
      <div className="hero-meta"><span>NO JQUERY</span><i /> <span>28 TRANSITIONS</span><i /> <span>TOUCH READY</span></div>
    </div>
    <div className="hero-visual" aria-label="Mountain landscape photograph">
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      <img src={image} alt="Sunset over a mountain landscape" />
      <div className="hero-stamp"><span>BUILT FOR</span><b>the wide<br />open</b><small>and every screen.</small></div>
    </div>
    <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
  </section>;
}
