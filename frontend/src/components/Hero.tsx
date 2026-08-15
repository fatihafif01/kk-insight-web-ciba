'use client';

import { ArrowRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { KKInsightLogo } from '@/components/Logo';
import { images } from '@/services/content';

type HeroProps = {
  onAccessClick: () => void;
};

export function Hero({ onAccessClick }: HeroProps) {
  return (
    <section className="hero" id="home">
      <img className="hero-image" src={images.hero} alt="Tim peneliti berdiskusi di laboratorium" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-kicker"><KKInsightLogo size={22} /><span /> KK INSIGHT • RISET &amp; INOVASI</div>
        <h1>Mendorong riset,<br /><em>menggerakkan dampak.</em></h1>
        <p>Ekosistem kolaboratif untuk menghasilkan penelitian, pengabdian, dan inovasi digital yang relevan bagi masyarakat dan industri.</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/fokus-kami">Jelajahi fokus kami <ArrowRight size={17} /></Link>
          <button className="hero-link" onClick={onAccessClick}>Masuk ke portal <ChevronRight size={17} /></button>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="container hero-bottom-inner">
          <span>Riset yang berdampak</span>
          <span>01 / 04</span>
        </div>
      </div>
    </section>
  );
}
