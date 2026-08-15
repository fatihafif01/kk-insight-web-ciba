import { ArrowRight, BarChart3, BookOpen, ClipboardCheck, ExternalLink, FileCheck2, FileSpreadsheet } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Research } from '@/components/Research';
import { Innovation } from '@/components/Innovation';

const linktreeUrl = 'https://linktr.ee/PPM_TUKJ';

const researchResources = [
  { icon: FileSpreadsheet, number: '01', title: 'Rekap Data Penelitian Dosen', description: 'Rujukan utama untuk melihat rekam kegiatan dan luaran penelitian dosen Telkom University Jakarta.' },
  { icon: FileCheck2, number: '02', title: 'SK Penelitian', description: 'Dokumen penetapan resmi penelitian yang dapat digunakan untuk menelusuri kegiatan yang telah berjalan.' },
  { icon: BookOpen, number: '03', title: 'Penelitian Telkom University', description: 'Pusat informasi penelitian Telkom University untuk referensi program, skema, dan panduan penelitian.' },
  { icon: ClipboardCheck, number: '04', title: 'Dokumen Persiapan Penelitian', description: 'Dokumen panduan untuk menyiapkan usulan, administrasi, dan pelaporan penelitian.' },
  { icon: BarChart3, number: '05', title: 'Data Eligible Skema Hibah Dosen 2026', description: 'Informasi kelayakan dan peluang skema hibah penelitian dosen tahun 2026.' },
];

function ResearchInformation() {
  return (
    <section className="section research-information">
      <div className="container">
        <div className="research-information-heading">
          <div>
            <div className="eyebrow"><span /> Rekam Jejak & Akses Penelitian</div>
            <h2>Temukan informasi penelitian<br /><em>yang sudah dan sedang berjalan.</em></h2>
          </div>
          <p>Informasi penelitian resmi KK Insight terhubung dengan pusat PPM Telkom University Jakarta. Gunakan rekap data dan dokumen resmi untuk melihat kegiatan, peneliti, skema hibah, serta luaran yang tersedia.</p>
        </div>
        <div className="research-resource-grid">
          {researchResources.map((resource) => {
            const Icon = resource.icon;
            return (
              <a className="research-resource" href={linktreeUrl} target="_blank" rel="noopener noreferrer" key={resource.title}>
                <span className="research-resource-icon"><Icon size={20} /></span>
                <div>
                  <strong>{resource.title}</strong>
                  <p>{resource.description}</p>
                </div>
                <ArrowRight className="research-resource-arrow" size={18} />
              </a>
            );
          })}
        </div>
        <div className="research-information-cta">
          <div>
            <strong>Pusat informasi penelitian PPM TUKJ</strong>
            <p>Daftar kegiatan, dokumen, dan tautan penelitian dapat diakses melalui linktree resmi PPM.</p>
          </div>
          <a className="button button-primary" href={linktreeUrl} target="_blank" rel="noopener noreferrer">Buka informasi PPM <ExternalLink size={15} /></a>
        </div>
      </div>
    </section>
  );
}

export default function PenelitianPage() {
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Bidang Riset"
        title={<>Peta <em>riset</em> KK Insight</>}
        description="Bidang keahlian, rekam jejak penelitian, dan roadmap yang menghubungkan empat Sub-KK dalam satu ekosistem kolaborasi KK Insight."
        crumbs={[{ label: 'Penelitian' }]}
      />
      <Research />
      <ResearchInformation />
      <Innovation />
    </main>
  );
}
