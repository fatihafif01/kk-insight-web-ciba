'use client';

import { useState } from 'react';
import { Hero } from '@/components/Hero';
import { Intro } from '@/components/Intro';
import { VisiMisiTujuan } from '@/components/VisiMisiTujuan';
import { Programs } from '@/components/Programs';
import { Research } from '@/components/Research';
import { Impact } from '@/components/Impact';
import { Innovation } from '@/components/Innovation';
import { SubKKSection } from '@/components/SubKKSection';
import { PublicNews } from '@/components/PublicNews';
import { Publications } from '@/components/Publications';
import { Partners } from '@/components/Partners';
import { LogoPhilosophy } from '@/components/LogoPhilosophy';
import { Contact } from '@/components/Contact';
import { LabDetailPage } from '@/components/LabDetailPage';
import { useRouter } from 'next/navigation';
import type { Lab, SubKK } from '@/types';

export default function HomePage() {
  const router = useRouter();
  const [activeProgram, setActiveProgram] = useState(0);
  const [activeSubKK, setActiveSubKK] = useState(0);
  const [selectedLab, setSelectedLab] = useState<{ lab: Lab; subKK: SubKK } | null>(null);

  if (selectedLab) {
    return <LabDetailPage lab={selectedLab.lab} subKK={selectedLab.subKK} onBack={() => setSelectedLab(null)} />;
  }

  return (
    <main>
      <Hero onAccessClick={() => {}} />
      <Intro />
      <VisiMisiTujuan />
      <Programs activeProgram={activeProgram} setActiveProgram={setActiveProgram} />
      <Research />
      <Impact />
      <Innovation />
      <SubKKSection activeSubKK={activeSubKK} setActiveSubKK={setActiveSubKK} setSelectedLab={setSelectedLab} />
      <PublicNews onOpenNews={() => router.push('/berita')} />
      <Publications />
      <Partners />
      <LogoPhilosophy />
      <Contact />
    </main>
  );
}
