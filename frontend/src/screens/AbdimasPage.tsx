import { ArrowRight, ExternalLink, FileText, Users, GraduationCap, Building2, HeartHandshake } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { images } from '@/services/content';

const abdimasPillars = [
  { icon: GraduationCap, title: 'Pendampingan Pendidikan', desc: 'Penguatan kompetensi digital bagi guru dan siswa di sekolah mitra.' },
  { icon: Users, title: 'Pemberdayaan UMKM', desc: 'Akselerasi digitalisasi, pengembangan produk, dan pemasaran UMKM lokal.' },
  { icon: Building2, title: 'Penguatan Pemerintah Daerah', desc: 'Pengembangan sistem informasi dan layanan digital untuk pemerintah daerah.' },
  { icon: HeartHandshake, title: 'Kolaborasi Komunitas', desc: 'Kemitraan berkelanjutan bersama komunitas teknologi dan sosial.' },
];

const ppmResources = [
  { label: 'Dokumen Persiapan Abdimas', desc: 'Panduan dan template penyusunan usulan pengabdian masyarakat.', icon: FileText },
  { label: 'Website SIPEMA', desc: 'Sistem informasi pengabdian masyarakat untuk pengajuan dan pelaporan.', icon: ExternalLink },
  { label: 'Rekap Data Abdimas Dosen', desc: 'Catatan realisasi kegiatan abdimas dosen Telkom University Jakarta.', icon: FileText },
  { label: 'Abdimas Telkom University', desc: 'Linktree khusus informasi dan dokumen abdimas lintas kampus.', icon: ExternalLink },
  { label: 'Pengajuan Dokumen IA', desc: 'Alur dan template pengajuan perjanjian kerja sama pelaksanaan.', icon: FileText },
  { label: 'Berkas Surat Tugas & Keterangan', desc: 'Dokumen pendukung administrasi kegiatan pengabdian masyarakat.', icon: FileText },
];

const linktreeUrl = 'https://linktr.ee/PPM_TUKJ';

export default function AbdimasPage() {
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Pengabdian Masyarakat"
        title={<>Abdimas — pengetahuan yang<br /><em>hadir dan bergerak.</em></>}
        description="Pengabdian kepada masyarakat (Abdimas) KK Insight membawa pengetahuan, teknologi, dan pendampingan langsung kepada sekolah, UMKM, komunitas, dan pemerintah daerah."
        crumbs={[{ label: 'Abdimas' }]}
      />

      <section className="section abdimas-hero">
        <div className="container abdimas-hero-grid">
          <div className="abdimas-hero-copy">
            <div className="eyebrow"><span /> Beranda Kegiatan Abdimas</div>
            <h2>Mendengar, belajar, dan tumbuh bersama masyarakat.</h2>
            <p>Abdimas menjadi ruang nyata bagi dosen dan mahasiswa KK Insight untuk menerjemahkan riset menjadi nilai bagi masyarakat. Setiap program dirancang berkelanjutan, beretika, dan berdampak terukur — selaras dengan prinsip <em>SAFE AI</em>.</p>
            <a className="button button-primary" href={linktreeUrl} target="_blank" rel="noopener noreferrer">Akses informasi PPM TUKJ <ExternalLink size={15} /></a>
          </div>
          <div className="abdimas-hero-image">
            <img src={images.community} alt="Kegiatan pengabdian masyarakat Telkom University Jakarta" />
            <div className="abdimas-hero-badge">
              <span>SAFE AI</span>
              <strong>Sustainable • Accountable • Fair • Explainable</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section abdimas-pillars">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow"><span /> Empat Pilar Abdimas</div>
            <h2>Empat jalur dampak yang<br /><em>berakar di masyarakat.</em></h2>
          </div>
          <div className="abdimas-pillar-grid">
            {abdimasPillars.map((p) => {
              const Icon = p.icon;
              return (
                <div className="abdimas-pillar" key={p.title}>
                  <span className="abdimas-pillar-icon"><Icon size={24} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section abdimas-resources">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow"><span /> Informasi & Dokumen Resmi</div>
            <h2>Pusat informasi dan dokumen<br /><em>PPM Telkom University Jakarta.</em></h2>
            <p className="section-heading-sub">Akses panduan, sistem pengajuan, dan dokumen administrasi Abdimas melalui kanal resmi PPM Telkom University Jakarta.</p>
          </div>
          <div className="abdimas-resource-grid">
            {ppmResources.map((r) => {
              const Icon = r.icon;
              return (
                <a className="abdimas-resource" key={r.label} href={linktreeUrl} target="_blank" rel="noopener noreferrer">
                  <span className="abdimas-resource-icon"><Icon size={20} /></span>
                  <div>
                    <strong>{r.label}</strong>
                    <p>{r.desc}</p>
                  </div>
                  <ArrowRight className="abdimas-resource-arrow" size={18} />
                </a>
              );
            })}
          </div>
          <div className="abdimas-resources-cta">
            <p>Gunakan akun Telkom University untuk mengakses dokumen tertentu. Pertanyaan administrasi dapat disampaikan melalui kanal resmi PPM.</p>
            <a className="button button-primary" href={linktreeUrl} target="_blank" rel="noopener noreferrer">Buka pusat informasi PPM <ExternalLink size={15} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
