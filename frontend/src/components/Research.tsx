import { ArrowRight, BookOpen, Map, Network } from 'lucide-react';
import Link from 'next/link';

type RoadmapColumn = { title: string; meta?: string; color: string; items: { label: string }[] };
type ExpertiseColumn = { theme: string; title: string; color: string; items: string[] };
type Roadmap = { title: string; subtitle: string; description: string; icon: typeof BookOpen; accent: string; bands: string[]; columns: RoadmapColumn[]; footer: string };

const expertiseColumns: ExpertiseColumn[] = [
  { theme: 'TEMA 1 • TI&IF', title: 'Data Science & SAFE AI', color: '#C90018', items: ['AI & Machine Learning Core', 'Computer Vision, Speech & Language Processing', 'Cybersecurity & Network Protection', 'AIoT, IoT & Embedded Systems'] },
  { theme: 'TEMA 2 • TT', title: 'Infrastruktur Digital', color: '#1C1C1C', items: ['Advanced Network & Communication Systems', 'Antenna, RF & Microwave Engineering', 'AIoT, IoT & Embedded Systems', 'Cybersecurity & Multimedia Security', 'Optical & Wireless Technology'] },
  { theme: 'TEMA 3 • SI', title: 'Transformasi Digital', color: '#7A00D9', items: ['Enterprise Architecture & IT Governance', 'Business Intelligence, Data & Cloud Analytics', 'Enterprise Systems & Accounting IS', 'Human-Centered Design & Business Process'] },
  { theme: 'TEMA 4 • DKV', title: 'Interaksi Manusia & Media', color: '#2051D8', items: ['Visual Branding & Advertising', 'Digital Media & Visual Technology', 'Design for Sustainability & Culture'] },
];

const roadmaps: Roadmap[] = [
  {
    title: 'Roadmap Penelitian', subtitle: 'Peta jalan penelitian KK Insight 2026–2030',
    description: 'Arah penelitian lintas Sub-KK yang menghubungkan Data Science, SAFE AI, infrastruktur digital, transformasi digital, serta interaksi manusia dan media.',
    icon: BookOpen, accent: '#C90018',
    bands: ['PETA JALAN PENELITIAN KELOMPOK KEAHLIAN INSIGHT 2026—2030', 'FOKUS RISET BERLANDASKAN PRINSIP SAFE AI & PRIORITAS RISET NASIONAL'],
    columns: [
      { title: 'DATA SCIENCE & SAFE AI', meta: 'TI & IF', color: '#C9002B', items: [{ label: 'AI & Machine Learning Core' }, { label: 'Computer Vision, Speech & Language Processing' }, { label: 'Cybersecurity & Network Protection' }, { label: 'AIoT, IoT & Embedded Systems' }] },
      { title: 'INFRASTRUKTUR DIGITAL', meta: 'TT', color: '#1C2D54', items: [{ label: 'Advanced Network & Communication Systems' }, { label: 'Antenna, RF & Microwave Engineering' }, { label: 'AIoT, IoT & Embedded Systems' }, { label: 'Cybersecurity & Multimedia Security' }, { label: 'Optical & Wireless Technology' }] },
      { title: 'TRANSFORMASI DIGITAL', meta: 'SI', color: '#7A3FC3', items: [{ label: 'Enterprise Architecture & IT Governance' }, { label: 'Business Intelligence, Data & Cloud Analytics' }, { label: 'Enterprise Systems & Accounting IS' }, { label: 'Human-Centered Design & Business Process' }] },
      { title: 'INTERAKSI MANUSIA & MEDIA', meta: 'DKV', color: '#C51F70', items: [{ label: 'Visual Branding & Advertising' }, { label: 'Digital Media & Visual Technology' }, { label: 'Design for Sustainability & Culture' }] },
    ],
    footer: 'FONDASI ETIK — SAFE AI: SUSTAINABLE · ACCOUNTABLE · FAIR · EXPLAINABLE',
  },
  {
    title: 'Roadmap Abdimas', subtitle: 'Peta jalan pengabdian masyarakat KK Insight 2026–2030',
    description: 'Fokus pengabdian untuk pemberdayaan UMKM digital, literasi dan keamanan siber, solusi lokal berbasis IoT dan AI, serta media edukasi.',
    icon: Network, accent: '#0D8475',
    bands: ['PETA JALAN PENGABDIAN MASYARAKAT KELOMPOK KEAHLIAN INSIGHT 2026—2030', 'FOKUS PKM BERLANDASKAN SDGs & PEMBERDAYAAN MASYARAKAT DIGITAL'],
    columns: [
      { title: 'PEMBERDAYAAN UMKM DIGITAL', color: '#0D927D', items: [{ label: 'Pelatihan E-Commerce & Pemasaran Digital' }, { label: 'Branding & Identitas Digital UMKM' }, { label: 'Implementasi Sistem Informasi Sederhana' }, { label: 'Pendampingan Adopsi AI Etis' }] },
      { title: 'LITERASI DIGITAL & KEAMANAN SIBER', color: '#7740C2', items: [{ label: 'Sosialisasi Keamanan Data & Etika Digital' }, { label: 'Deteksi Hoaks & Literasi Informasi' }, { label: 'Perlindungan Privasi Digital' }] },
      { title: 'IoT & AI UNTUK SOLUSI LOKAL', color: '#2E6FC8', items: [{ label: 'Monitoring Lingkungan Berbasis IoT' }, { label: 'Pertanian Presisi' }, { label: 'Manajemen Energi Cerdas' }, { label: 'Sistem Peringatan Dini Berbasis AI' }] },
      { title: 'MEDIA & KONTEN EDUKASI', color: '#C51F70', items: [{ label: 'Konten Interaktif & Komik Digital' }, { label: 'Video Edukasi' }, { label: 'Platform Pembelajaran Adaptif' }] },
    ],
    footer: 'FONDASI — MENDUKUNG SDGs & PEMBERDAYAAN MASYARAKAT BERKELANJUTAN',
  },
];

function ExpertiseVisual() {
  return (
    <div className="expertise-visual">
      {expertiseColumns.map((column) => (
        <div className="expertise-column" key={column.title}>
          <div className="expertise-column-title" style={{ backgroundColor: column.color }}>
            <small>{column.theme}</small><strong>{column.title}</strong>
          </div>
          <div className="expertise-items" style={{ '--expertise-color': column.color } as React.CSSProperties}>
            {column.items.map((item) => <div className="expertise-item" key={item}>{item}</div>)}
          </div>
        </div>
      ))}
    </div>
  );
}

function RoadmapVisual({ roadmap }: { roadmap: Roadmap }) {
  return (
    <div className="roadmap-visual" style={{ '--roadmap-accent': roadmap.accent } as React.CSSProperties}>
      {roadmap.bands.map((band, index) => <div className={`roadmap-band roadmap-band-${index}`} key={band}>{band}</div>)}
      <div className="roadmap-columns">
        {roadmap.columns.map((column) => (
          <div className="roadmap-column" key={column.title}>
            <div className="roadmap-column-title" style={{ backgroundColor: column.color }}>
              <strong>{column.title}</strong>{column.meta && <small>{column.meta}</small>}
            </div>
            <div className="roadmap-column-items">
              {column.items.map((item) => <div className="roadmap-item" key={item.label} style={{ backgroundColor: column.color }}><span>{item.label}</span></div>)}
            </div>
          </div>
        ))}
      </div>
      <div className="roadmap-band roadmap-band-footer">{roadmap.footer}</div>
    </div>
  );
}

export function Research() {
  return (
    <section className="research section" id="penelitian">
      <div className="container">
        <div className="section-heading research-heading">
          <div className="eyebrow"><span /> Peta Riset KK Insight</div>
          <h2>Bidang keahlian dan<br /><em>arah perjalanan kami.</em></h2>
          <p>Seluruh keahlian laboratorium riset dirangkum menjadi peta keahlian dan roadmap terpadu sebagai arah kolaborasi penelitian serta pengabdian masyarakat KK Insight.</p>
        </div>
        <article className="expertise-map-card">
          <div className="expertise-map-heading">
            <div><span className="expertise-map-kicker"><Map size={15} /> Bidang Keahlian</span><h3>Empat tema keahlian utama,<br /><em>satu ekosistem kolaborasi.</em></h3></div>
            <span className="expertise-map-meta">4 Sub-KK • 10 Lab Riset</span>
          </div>
          <ExpertiseVisual />
          <div className="expertise-map-footer"><span>Laboratorium yang saling terhubung dalam tema riset lintas disiplin.</span><Link className="text-button" href="/sub-kk">Jelajahi Sub-KK <ArrowRight size={16} /></Link></div>
        </article>
        <div className="roadmap-heading"><div className="eyebrow"><span /> Roadmap 2026—2030</div><h3>Dari gagasan menjadi<br /><em>dampak yang terarah.</em></h3></div>
        <div className="roadmap-grid">
          {roadmaps.map((roadmap) => { const Icon = roadmap.icon; return (
            <article className="roadmap-card" key={roadmap.title}>
              <div className="roadmap-card-header" style={{ borderTopColor: roadmap.accent }}><span className="roadmap-icon" style={{ color: roadmap.accent }}><Icon size={20} /></span><div><span className="roadmap-label">KK INSIGHT • 2026—2030</span><h3>{roadmap.title}</h3></div></div>
              <div className="roadmap-copy"><strong>{roadmap.subtitle}</strong><p>{roadmap.description}</p></div>
              <RoadmapVisual roadmap={roadmap} />
            </article>
          ); })}
        </div>
        <div className="research-footer"><span><Network size={17} /> 2 Roadmap • 4 Tema Keahlian • 10 Lab Riset</span><Link className="text-button" href="/kolaborasi">Buka peluang kolaborasi <ArrowRight size={16} /></Link></div>
      </div>
    </section>
  );
}
