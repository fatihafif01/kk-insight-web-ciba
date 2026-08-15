'use client';

import { useState } from 'react';
import type { Lab, SubKK } from '@/types';
import { PageHeader } from '@/components/PageHeader';
import { SubKKSection } from '@/components/SubKKSection';
import { LabDetailPage } from '@/components/LabDetailPage';

export default function SubKKPage() {
  const [activeSubKK, setActiveSubKK] = useState(0);
  const [selectedLab, setSelectedLab] = useState<{ lab: Lab; subKK: SubKK } | null>(null);

  if (selectedLab) return <LabDetailPage lab={selectedLab.lab} subKK={selectedLab.subKK} onBack={() => setSelectedLab(null)} />;

  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Struktur Keahlian"
        title={<>Empat Sub-KK,<br /><em>satu ekosistem riset.</em></>}
        description="KK Insight menaungi empat Sub-KK dengan lab riset yang menjadi rumah bagi penelitian, inovasi, dan kolaborasi lintas disiplin Telkom University Jakarta."
        crumbs={[{ label: 'Sub KK' }]}
      />
      <SubKKSection activeSubKK={activeSubKK} setActiveSubKK={setActiveSubKK} setSelectedLab={setSelectedLab} />
    </main>
  );
}
