
import React from "react";
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/packageInfo.js';

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label={`${SITE_CONFIG.siteName} home`}>
      <img
        className="camera-brand-logo"
        src="/camera-pixedelic-logo.png"
        alt="Camera"
      />
      <span className="wordmark-version">V2</span>
    </a>
  );
}

export default function SiteHeader() {




  return (
    <>
      <div className="new-year-banner" aria-label="New Year greeting">
        <div className="new-year-marquee">
          <span className="new-year-message">🎉 Happy New Year 2027! Wishing developers and their families joy, health, and success. May this year bring big changes and bright ideas—keep building! 🚀✨</span>
          <span className="new-year-message" aria-hidden="true">🎉 Happy New Year 2027! Wishing developers and their families joy, health, and success. May this year bring big changes and bright ideas—keep building! 🚀✨</span>
        </div>
      </div>
      <header className="site-header">
        <Wordmark />

        <nav className="header-nav" aria-label="Main navigation">
          <a
            className="header-link header-link-primary"
            href="#playground"
          >
            Explore Studio <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </header>
    </>
  );
}
