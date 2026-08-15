import { Quote, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Intro } from '@/components/Intro';
import { Impact } from '@/components/Impact';
import { Innovation } from '@/components/Innovation';
import { LogoPhilosophy } from '@/components/LogoPhilosophy';

export default function ProfilPage() {
  return (
    <main className="page-main">
      <PageHeader
        eyebrow="Profil KK Insight"
        title={<>KK <em>Insight</em></>}
        description="Integrated System Intelligence and Human Oriented Technologies — rumah bagi peneliti, mahasiswa, mitra industri, dan masyarakat untuk menumbuhkan solusi teknologi yang bertanggung jawab."
        crumbs={[{ label: 'Profil' }]}
      />
      <section className="chair-message">
        <div className="container chair-message-grid">
          <div className="chair-message-photo-wrap">
            <div className="chair-message-photo-frame">
              <img src="/images/kk-insight-leaders/LENSCAPE-01-141259.jpg" alt="Achmad Udin Zailani, S.Kom., M.Kom. — Ketua KK Insight" className="chair-message-photo" />
            </div>
            <span className="chair-message-badge"><Sparkles size={14} /> SAFE AI</span>
          </div>
          <div className="chair-message-copy">
            <span className="eyebrow"><span /> Sambutan Ketua</span>
            <Quote className="chair-message-quote" size={34} />
            <p className="chair-message-lead">Selamat datang di situs Kelompok Keahlian Insight.</p>
            <p>Kelompok Keahlian (KK) Insight Telkom University Jakarta adalah kelompok dosen yang mengorkestrasi keahlian multidisiplin — Data Computing, Engineering, dan Design — untuk menghasilkan riset yang berdampak, beretika, dan berkelanjutan berlandaskan prinsip SAFE AI (<em>Sustainable, Accountable, Fair, Explainable AI</em>).</p>
            <div className="chair-message-signature"><strong>Achmad Udin Zailani, S.Kom., M.Kom.</strong><span>Ketua Kelompok Keahlian Insight — Telkom University Jakarta</span></div>
          </div>
        </div>
      </section>
      <Intro />
      <Impact />
      <Innovation />
      <LogoPhilosophy />
    </main>
  );
}
