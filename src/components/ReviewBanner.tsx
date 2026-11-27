'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId, useRef } from 'react';

export function ReviewBanner({ reviews }: { reviews: readonly string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();

  function move(direction: number) {
    const slider = track.current;
    if (!slider || !slider.clientWidth) return;
    const current = Math.round(slider.scrollLeft / slider.clientWidth);
    const next = (current + direction + reviews.length) % reviews.length;
    slider.scrollTo({ left: next * slider.clientWidth });
  }

  if (!reviews.length) return null;

  return <section className="wrap content-section" aria-labelledby="reviews-title">
    <div className="review-banner">
      <div className="review-header" data-reveal>
        <div>
          <p className="review-note">Sample reviews</p>
          <h2 id="reviews-title">What our customers say</h2>
        </div>
        {reviews.length > 1 && <div className="review-controls">
          <button className="icon-button" type="button" aria-label="Previous review" aria-controls={trackId} onClick={() => move(-1)}><ChevronLeft size={18} aria-hidden="true" /></button>
          <button className="icon-button" type="button" aria-label="Next review" aria-controls={trackId} onClick={() => move(1)}><ChevronRight size={18} aria-hidden="true" /></button>
        </div>}
      </div>
      <div className="review-track" id={trackId} role="group" aria-label="Sample customer quotes" tabIndex={reviews.length > 1 ? 0 : undefined}>
        {reviews.map(review => <blockquote key={review} data-reveal>“{review}”</blockquote>)}
      </div>
    </div>
  </section>;
}
