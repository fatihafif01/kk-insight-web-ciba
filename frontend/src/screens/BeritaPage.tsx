'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { PublicNews } from '@/components/PublicNews';
import { NewsDetailPage } from '@/components/NewsDetailPage';

export default function BeritaPage() {
  const [newsDetailId, setNewsDetailId] = useState<string | null>(null);
  if (newsDetailId) return <NewsDetailPage newsId={newsDetailId} onBack={() => setNewsDetailId(null)} onOpenNews={setNewsDetailId} />;

  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Berita & Agenda"
        title={<>Berita yang <em>menggerakkan</em><br />ekosistem.</>}
        description="Ikuti perkembangan penelitian, pengabdian, inovasi, dan kolaborasi industri dari KK Insight Telkom University Jakarta."
        crumbs={[{ label: 'Berita' }]}
      />
      <PublicNews onOpenNews={setNewsDetailId} />
    </main>
  );
}
