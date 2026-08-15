import { ArrowRight, ExternalLink, Globe2, MessageCircle } from 'lucide-react';
import { partners } from '@/services/content';

export function Partners() {
  return (
    <section className="partners section" id="mitra">
      <div className="container">
        <div className="partners-heading">
          <div>
            <div className="eyebrow"><span /> Mitra & Kolaborasi</div>
            <h2>Kolaborasi yang<br /><em>membuka kemungkinan.</em></h2>
          </div>
          <p>Kami percaya tantangan besar membutuhkan kemitraan yang kuat antara kampus, industri, pemerintah, dan komunitas. Berikut mitra yang terdokumentasi melalui kegiatan resmi bersama Telkom University Jakarta.</p>
        </div>
        <div className="partner-grid">
          {partners.map((partner, index) => (
            <div className="partner-card" key={partner.name}>
              <div className="partner-card-head">
                <span>0{index + 1}</span>
                <div className="partner-logo-wrap"><img src={partner.logo} alt={partner.alt} /></div>
              </div>
              <strong>{partner.shortName || partner.name}</strong>
              <small>{partner.name}</small>
              <span className="partner-category">{partner.category}</span>
              <p className="partner-desc">{partner.description}</p>
              <div className="partner-sources">
                {partner.source.map((src) => (
                  <a key={src.url} href={src.url} target="_blank" rel="noopener noreferrer" className="partner-source-link">
                    {src.label} <ExternalLink size={13} />
                  </a>
                ))}
                <a
                  className="partner-contact-link"
                  href={`https://wa.me/6281293047571?text=${encodeURIComponent(`Halo tim KK Insight, saya ingin membahas peluang kolaborasi dengan ${partner.name}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Hubungi pengelola <MessageCircle size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="partner-footer">
          <span><Globe2 size={17} /> Terhubung dengan ekosistem lokal dan global</span>
          <a
            className="text-button"
            href={`https://wa.me/6281293047571?text=${encodeURIComponent('Halo tim KK Insight, saya ingin memulai pembicaraan kolaborasi.')}`}
            target="_blank"
            rel="noopener noreferrer"
          >Mulai kolaborasi <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
