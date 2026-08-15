import { ArrowRight } from 'lucide-react';

type ContactProps = {
  onAccessClick?: () => void;
};

export function Contact({ onAccessClick }: ContactProps) {
  return (
    <section className="contact" id="kontak">
      <div className="container contact-inner">
        <div>
          <div className="eyebrow"><span /> Kolaborasi</div>
          <h2>Mari membangun<br /><em>masa depan bersama.</em></h2>
        </div>
        <div className="contact-right">
          <p>Buka percakapan dengan tim KK Insight untuk peluang riset, program mahasiswa, atau kerja sama industri.</p>
          <a href="https://wa.me/6281293047571" target="_blank" rel="noreferrer" className="button button-white">Mulai percakapan <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
