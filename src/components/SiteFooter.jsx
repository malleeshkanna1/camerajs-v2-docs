import React from "react";
import { ArrowUp, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/packageInfo.js';

function Wordmark() {
  return <a className="wordmark" href="#top" aria-label={`${SITE_CONFIG.siteName} home`}>
    <img className="camera-brand-logo" src="/camera-pixedelic-logo.png" alt="Camera" />
    <span className="wordmark-version">V2</span>
  </a>;
}

export default function SiteFooter() {
  return <footer className="site-footer">
    <Wordmark />
    <div className="origin-credit">
      <span className="origin-credit-note">Original CameraJS</span>
      <a className="origin-credit-link" href={SITE_CONFIG.originalCameraUrl} target="_blank" rel="noreferrer" aria-label={`Original CameraJS by ${SITE_CONFIG.originalPublisherName}`}><span>by {SITE_CONFIG.originalPublisherName}</span><ExternalLink aria-hidden="true" /></a>
      <a className="unsplash-credit" href={SITE_CONFIG.unsplashUrl} target="_blank" rel="noopener noreferrer" aria-label="Demo photos sourced from Unsplash">Demo photos from Unsplash <ExternalLink aria-hidden="true" /></a>
    </div>
    <a className="linkedin-credit" href={SITE_CONFIG.maintainerLinkedInUrl} target="_blank" rel="noopener noreferrer" aria-label={`${SITE_CONFIG.maintainerName} on LinkedIn`}>
      <svg className="linkedin-brand-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
      </svg>
      <span>Reworked by {SITE_CONFIG.maintainerName}</span>
      <ExternalLink aria-hidden="true" />
    </a>
    <a href="#top">BACK TO TOP <ArrowUp aria-hidden="true" /></a>
  </footer>;
}
