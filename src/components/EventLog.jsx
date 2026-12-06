import React from "react";

export default function EventLog({ events }) {
  return <section className="event-log" aria-labelledby="event-log-title">
    <div><div className="eyebrow">CALLBACK FEED</div><h2 id="event-log-title">It’s talking back.</h2><p>Live events from the slideshow instance.</p></div>
    <div className="event-list" aria-live="polite">{events.length ? events.map((event, i) => <div className="event-item" key={`${event}-${i}`}><span className="event-dot" />{event}<time>{i === 0 ? 'NOW' : `${i * 2}S AGO`}</time></div>) : <div className="event-empty">Events appear here when a slide loads or moves.</div>}</div>
  </section>;
}
