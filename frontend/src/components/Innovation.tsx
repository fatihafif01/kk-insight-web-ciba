import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function Innovation() {
  return (
    <section className="innovation section" id="inovasi">
      <div className="container innovation-grid">
        <div>
          <div className="eyebrow"><span /> Lab Inovasi</div>
          <h2>Dari ide menjadi<br /><em>solusi yang digunakan.</em></h2>
        </div>
        <div className="innovation-copy">
          <p>Inovasi adalah jembatan dari temuan menuju perubahan. Kami membantu ide tumbuh melalui prototipe, validasi, hilirisasi, dan perlindungan kekayaan intelektual.</p>
          <div className="innovation-points">
            <span><b>01</b> Prototipe &amp; validasi</span>
            <span><b>02</b> Hilirisasi riset</span>
            <span><b>03</b> Kekayaan intelektual</span>
          </div>
          <Link className="text-button" href="/inovasi">Lihat contoh inovasi <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
