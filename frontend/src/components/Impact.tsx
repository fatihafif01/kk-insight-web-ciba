import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { images } from '@/services/content';

export function Impact() {
  return (
    <section className="impact section" id="abdimas">
      <div className="container impact-grid">
        <div className="impact-content">
          <div className="eyebrow light"><span /> Pengabdian kepada masyarakat</div>
          <h2>Pengetahuan yang<br /><em>hadir dan bergerak.</em></h2>
          <p>Abdimas menjadi ruang untuk mendengar, belajar, dan tumbuh bersama sekolah, UMKM, komunitas, dan pemerintah daerah.</p>
          <div className="impact-actions">
            <Link className="button button-outline" href="/abdimas">Lihat detail abdimas <ArrowRight size={17} /></Link>
            <Link className="hero-link" href="/kolaborasi">Peluang kolaborasi <ArrowRight size={14} /></Link>
          </div>
        </div>
        <div className="impact-image">
          <img src={images.community} alt="Pelatihan teknologi bersama masyarakat" />
          <div className="impact-quote">
            <span>01</span>
            <p>Teknologi akan berarti ketika ia membuat hidup seseorang menjadi lebih baik.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
