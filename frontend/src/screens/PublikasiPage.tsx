import { PageHeader } from '@/components/PageHeader';
import { Publications } from '@/components/Publications';

export default function PublikasiPage() {
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Publikasi KK Insight"
        title={<>Informasi <em>publikasi</em> riset.</>}
        description="Daftar publikasi KK Insight Telkom University Jakarta berdasarkan tahun terbit pada jurnal dan prosiding nasional maupun internasional."
        crumbs={[{ label: 'Publikasi' }]}
      />
      <Publications />
    </main>
  );
}
