
import React from "react";
import { ArrowUpRight } from 'lucide-react';

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Camera V2 home">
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
