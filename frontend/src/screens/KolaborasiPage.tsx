import { PageHeader } from '@/components/PageHeader';
import { Partners } from '@/components/Partners';
import { Contact } from '@/components/Contact';

export default function KolaborasiPage() {
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Mitra & Kolaborasi"
        title={<>Kolaborasi yang<br /><em>membuka kemungkinan.</em></>}
        description="Kami percaya tantangan besar membutuhkan kemitraan yang kuat antara kampus, industri, pemerintah, dan komunitas. Berikut mitra yang terdokumentasi melalui kegiatan resmi bersama Telkom University Jakarta."
        crumbs={[{ label: 'Kolaborasi' }]}
      />
      <Partners />
      <Contact />
    </main>
  );
}
