import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function Intro() {
  return (
    <section className="intro section" id="tentang">
      <div className="container intro-grid">
        <div>
          <div className="eyebrow"><span /> Tentang KK Insight</div>
          <h2>Menjadikan pengetahuan<br /><em>bernilai dan berdampak.</em></h2>
        </div>
        <div className="intro-copy">
          <p>KK Insight hadir sebagai rumah bersama bagi peneliti, mahasiswa, mitra industri, dan masyarakat untuk menumbuhkan solusi berbasis teknologi yang bertanggung jawab.</p>
          <Link className="text-button" href="/penelitian">Kenali ekosistem kami <ArrowRight size={16} /></Link>
        </div>
      </div>
      <div className="container stats-row">
        <div><strong>4</strong><small>Sub-KK keahlian</small></div>
        <div><strong>10</strong><small>Lab riset</small></div>
        <div><strong>6</strong><small>Mitra terdokumentasi</small></div>
        <div><strong>86<span>+</span></strong><small>Publikasi &amp; karya</small></div>
      </div>
    </section>
  );
}
