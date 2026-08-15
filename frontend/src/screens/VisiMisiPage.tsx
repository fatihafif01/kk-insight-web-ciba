import { PageHeader } from '@/components/PageHeader';
import { VisiMisiTujuan } from '@/components/VisiMisiTujuan';
import { Innovation } from '@/components/Innovation';

export default function VisiMisiPage() {
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Arah & Tujuan"
        title={<>Visi, Misi &amp; <em>Tujuan</em></>}
        description="Arah, maksud, dan tujuan yang menjadi pegangan KK Insight Telkom University Jakarta dalam setiap kegiatan riset, pengabdian, dan kolaborasi industri."
        crumbs={[{ label: 'Visi & Misi' }]}
      />
      <VisiMisiTujuan />
      <Innovation />
    </main>
  );
}
