'use client';

import Image from 'next/image';
import { ArrowUpRight, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { BRAND, COPY } from '@/config/brand';

export function FeaturedReel() {
  const player = useRef<HTMLVideoElement>(null);
  const [watching, setWatching] = useState(false);
  const [failed, setFailed] = useState(false);

  function showFallback() {
    setWatching(false);
    setFailed(true);
  }

  function play() {
    const video = player.current;
    if (!video) return;
    setWatching(true);
    video.focus({ preventScroll: true });
    void video.play().catch(showFallback);
  }

  return <section className="wrap shop-feature" aria-labelledby="shop-feature-title">
    <div className="shop-reel" data-watching={watching}>
      <video
        ref={player}
        controls={watching}
        playsInline
        preload="none"
        poster={BRAND.reelPoster}
        tabIndex={watching ? 0 : -1}
        aria-label="Inside Red Flames in Ilorin"
        onError={showFallback}
      >
        <source src={BRAND.reel} type="video/mp4" />
      </video>
      <div className="shop-reel-cover">
        <Image src={BRAND.dining} alt="" fill preload sizes="(max-width: 767px) 94vw, 1240px" />
      </div>
      <div className="shop-feature-copy">
        <p className="shop-location">Ilorin, Kwara</p>
        <h1 id="shop-feature-title">{BRAND.tagline.split(/(?<=\.)\s+/).map(line => <span key={line}>{line}</span>)}</h1>
        <p className="shop-feature-lead">{COPY.heroLead}</p>
        <div className="shop-reel-actions" hidden={watching}>
          {failed
            ? <a className="reel-play" href={BRAND.reelPost} target="_blank" rel="noreferrer"><ArrowUpRight size={17} aria-hidden="true" /> Watch on Instagram</a>
            : <button type="button" className="reel-play" onClick={play}><Play size={16} fill="currentColor" aria-hidden="true" /> Watch the reel</button>}
        </div>
      </div>
    </div>
  </section>;
}
