import { KKInsightLogo } from '@/components/Logo';

export function LogoPhilosophy() {
  return (
    <section className="logo-philosophy section" id="filosofi">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow"><span /> Filosofi Logo</div>
          <h2>Sederhana, namun <em>menyimpan makna dalam.</em></h2>
          <p className="philosophy-tagline">
            <strong>KK INSIGHT</strong> — <em>Integrated System Intelligence and Human Oriented Technologies</em>
          </p>
        </div>
        <div className="philosophy-layout-simple">
          <div className="philosophy-logo-card">
            <KKInsightLogo size={200} variant="full" />
            <small>Integrated System Intelligence<br />&amp; Human Oriented Technologies</small>
          </div>
          <div className="philosophy-essence">
            <p>
              Heksagon merah maroon — <strong>keseimbangan</strong> enam pilar akademis.
              Manusia di pusat — <strong>Human Oriented</strong>.
              Jaringan saraf — <strong>Intelligence</strong>.
              Empat jejak sirkuit — <strong>Integrated System</strong>.
              Maroon &amp; emas — ilmu yang melahirkan wawasan, wawasan yang melahirkan dampak.
            </p>
            <p className="philosophy-essence-footer">
              Sebuah identitas yang lahir dari <strong>riset</strong>, tumbuh di <strong>Telkom University</strong>,
              dan hadir untuk manusia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
