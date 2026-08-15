'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Programs } from '@/components/Programs';
import { Impact } from '@/components/Impact';
import { Innovation } from '@/components/Innovation';

export default function FokusKamiPage() {
  const [activeProgram, setActiveProgram] = useState(0);
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Fokus Kegiatan"
        title={<>Empat jalur untuk<br /><em>menciptakan perubahan.</em></>}
        description="Penelitian, pengabdian masyarakat, inovasi, dan kolaborasi industri — empat pilar utama KK Insight Telkom University Jakarta."
        crumbs={[{ label: 'Fokus Kami' }]}
      />
      <Programs activeProgram={activeProgram} setActiveProgram={setActiveProgram} />
      <Impact />
      <Innovation />
    </main>
  );
}
