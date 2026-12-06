import { CalendarDays, Clock3, History } from 'lucide-react';
import CHANGELOG from '../data/changelog.js';
import React from "react";

export default function ChangelogDocs() {
  return <div className="docs-content changelog-content">
    <div className="docs-intro-row">
      <div><span className="docs-kicker">RELEASE HISTORY</span><h3>{CHANGELOG.title}.</h3></div>
      <p>See what’s new in the Camera V2 rebuild and view its release details.</p>
    </div>
    <ol className="changelog-list">
      {CHANGELOG.releases.map((release) => <li className="changelog-entry" key={release.version}>
        <div className="changelog-marker" aria-hidden="true"><History /></div>
        <article className="changelog-card">
          <div className="changelog-meta">
            <span className="changelog-version">v{release.version}</span>
            <span className="changelog-date">
              {release.releaseDate === 'Pending' ? <Clock3 aria-hidden="true" /> : <CalendarDays aria-hidden="true" />}
              {release.releaseDate === 'Pending' ? 'Release date pending' : release.releaseDate}
            </span>
          </div>
          <h4>{release.name}</h4>
          <p>{release.message}</p>
        </article>
      </li>)}
    </ol>
  </div>;
}
