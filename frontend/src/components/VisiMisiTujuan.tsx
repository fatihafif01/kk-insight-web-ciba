import { Eye, Target, Rocket, ShieldCheck, Users, Sparkles, Globe2, GraduationCap } from 'lucide-react';

const objectives = [
  {
    icon: GraduationCap,
    title: 'Pemberdayaan Talenta Riset',
    desc: 'Mendukung akademisi dan mahasiswa dalam meraih hibah penelitian serta menghasilkan publikasi yang berdampak dan diakui secara global.',
  },
  {
    icon: Sparkles,
    title: 'Penguatan Kapasitas Inovasi',
    desc: 'Menumbuhkan budaya inovasi melalui program akselerator, kolaborasi industri, dan transfer teknologi yang berkelanjutan.',
  },
  {
    icon: Rocket,
    title: 'Peningkatan Ekosistem Riset',
    desc: 'Mengoordinasikan pendanaan internal, memantau pencapaian KPI riset, dan memfasilitasi sinergi antar kelompok penelitian.',
  },
  {
    icon: Globe2,
    title: 'Pendorong Pembangunan Berkelanjutan',
    desc: 'Menyelaraskan upaya riset dengan Sustainable Development Goals (SDGs), berfokus pada dampak nyata bagi masyarakat dan lingkungan.',
  },
];

const pillars = [
  { icon: ShieldCheck, label: 'Intelligent' },
  { icon: Users, label: 'Human-Centered' },
  { icon: Target, label: 'Impactful' },
];

export function VisiMisiTujuan() {
  return (
    <section className="visi-misi section" id="visi-misi">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow"><span /> Visi, Misi &amp; Tujuan</div>
          <h2>Arah, maksud, dan<br /><em>tujuan yang kami pegang.</em></h2>
        </div>

        <div className="vm-grid">
          <div className="vm-card vm-card-visi">
            <div className="vm-card-icon">
              <Eye size={26} />
            </div>
            <span className="vm-label">Visi</span>
            <p>
              Memimpin kemajuan dalam inovasi digital yang <strong>cerdas, aman, dan berpusat pada manusia</strong> untuk pertumbuhan masyarakat yang berkelanjutan.
            </p>
            <div className="vm-pillars">
              {pillars.map((p) => (
                <span key={p.label}>
                  <p.icon size={15} />
                  {p.label}
                </span>
              ))}
            </div>
          </div>

          <div className="vm-card vm-card-misi">
            <div className="vm-card-icon">
              <Target size={26} />
            </div>
            <span className="vm-label">Misi</span>
            <p>
              Menyelenggarakan penelitian interdisipliner yang mendorong <strong>teknologi cerdas</strong>, menumbuhkan <strong>kepercayaan digital</strong>, dan <strong>meningkatkan pengalaman manusia</strong> dalam setiap aspek kehidupan.
            </p>
          </div>
        </div>

        <div className="vm-tujuan">
          <div className="vm-tujuan-heading">
            <div className="eyebrow"><span /> Tujuan</div>
            <h3>Empat pilar yang menjadi pegangan kami.</h3>
          </div>
          <div className="vm-tujuan-grid">
            {objectives.map((obj) => (
              <div className="vm-tujuan-card" key={obj.title}>
                <div className="vm-tujuan-icon">
                  <obj.icon size={22} />
                </div>
                <strong>{obj.title}</strong>
                <p>{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
