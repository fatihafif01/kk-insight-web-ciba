import { ArrowRight, ExternalLink, Lightbulb, Sprout, Droplets, Radio, Trophy } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';

const innovationProjects = [
  {
    icon: Trophy,
    label: 'Innovillage 2024',
    title: 'Sembilan tim Tel-U Jakarta lolos tahap pendanaan implementasi',
    description: 'Mahasiswa Telkom University Jakarta mengembangkan proyek sosial berbasis teknologi untuk menjawab tantangan lingkungan dan pemberdayaan ekonomi masyarakat.',
    href: 'https://jakarta.telkomuniversity.ac.id/sembilan-tim-telkom-university-jakarta-lolos-ke-innovillage-2024',
  },
  {
    icon: Sprout,
    label: 'Teknologi Pertanian',
    title: 'AGRITERA: solusi cerdas IoT untuk petani padi',
    description: 'Inovasi yang memanfaatkan Internet of Things untuk mendukung kebutuhan petani padi dan mendorong praktik pertanian yang lebih terukur.',
    href: 'https://jakarta.telkomuniversity.ac.id/agritera-solusi-cerdas-iot-untuk-petani-padi-lampung/',
  },
  {
    icon: Radio,
    label: 'Energi & Pertanian',
    title: 'SWJS: Solar Water Jetting System',
    description: 'Proyek sosial yang memanfaatkan energi surya untuk mendukung pemanfaatan air dalam sektor pertanian.',
    href: 'https://jakarta.telkomuniversity.ac.id/swjs-solar-water-jetting-system-untuk-pemanfaatan-pertanian/',
  },
  {
    icon: Droplets,
    label: 'Air Bersih',
    title: 'SWAG: Smart Water System untuk Desa Sorong',
    description: 'Solusi teknologi untuk membantu memperluas akses air bersih bagi masyarakat desa melalui pendekatan inovasi yang aplikatif.',
    href: 'https://jakarta.telkomuniversity.ac.id/swag-smart-water-sistem-solusi-akses-air-bersih-desa-sorong/',
  },
];

export default function InovasiPage() {
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Produk & Hilirisasi"
        title={<>Inovasi yang tumbuh dari<br /><em>riset dan kebutuhan nyata.</em></>}
        description="Telkom University Jakarta mendorong mahasiswa dan sivitas akademika mengubah gagasan menjadi solusi yang dapat diuji, diterapkan, dan memberi manfaat nyata bagi masyarakat."
        crumbs={[{ label: 'Inovasi' }]}
      />

      <section className="section innovation-intro">
        <div className="container innovation-intro-grid">
          <div>
            <div className="eyebrow"><span /> Portofolio Inovasi Tel-U Jakarta</div>
            <h2>Dari prototipe menuju<br /><em>dampak yang terasa.</em></h2>
          </div>
          <div>
            <p>Berikut adalah contoh inovasi yang diberitakan melalui kanal resmi Telkom University Jakarta. Daftar ini menjadi titik awal untuk memahami bagaimana teknologi, kewirausahaan sosial, dan kebutuhan masyarakat dipertemukan.</p>
            <div className="innovation-principles">
              <span><b>01</b> Prototipe & validasi</span>
              <span><b>02</b> Implementasi sosial</span>
              <span><b>03</b> Hilirisasi & dampak</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section innovation-projects">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow"><span /> Karya & Program Terverifikasi</div>
            <h2>Contoh inovasi<br /><em>Telkom University Jakarta.</em></h2>
          </div>
          <div className="innovation-project-grid">
            {innovationProjects.map((project) => {
              const Icon = project.icon;
              return (
                <a className="innovation-project" href={project.href} target="_blank" rel="noopener noreferrer" key={project.title}>
                  <div className="innovation-project-top"><span className="innovation-project-icon"><Icon size={21} /></span><span className="innovation-project-label">{project.label}</span><ExternalLink className="innovation-project-external" size={16} /></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="text-button">Baca sumber resmi <ArrowRight size={16} /></span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section innovation-path">
        <div className="container innovation-path-inner">
          <div className="innovation-path-icon"><Lightbulb size={26} /></div>
          <div>
            <div className="eyebrow light"><span /> Jalur pengembangan inovasi</div>
            <h2>Ide, uji, lindungi,<br /><em>dan terapkan.</em></h2>
          </div>
          <p>Ekosistem inovasi dibangun melalui prototipe, validasi kebutuhan, penguatan kekayaan intelektual, dan kolaborasi dengan mitra agar solusi siap digunakan.</p>
        </div>
      </section>
    </main>
  );
}
