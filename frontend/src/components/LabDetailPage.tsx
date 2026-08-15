'use client';

import { ArrowLeft, CalendarDays, ExternalLink, Mail, MapPin, Newspaper, User } from 'lucide-react';
import { LabLogo } from '@/components/LabLogo';
import { LabMembers } from '@/components/LabMembers';
import type { Lab, SubKK } from '@/types';

type LabDetailPageProps = {
  lab: Lab;
  subKK: SubKK;
  onBack: () => void;
};

export function LabDetailPage({ lab, subKK, onBack }: LabDetailPageProps) {
  return (
    <main className="lab-page">
      <div className="lab-page-top" style={{ background: subKK.color }}>
        <div className="lab-page-hero-img"><img src={lab.image} alt={lab.name} /></div>
        <div className="lab-page-hero-overlay" style={{ background: `linear-gradient(180deg, ${subKK.color}f2 0%, ${subKK.color}c8 60%, ${subKK.color} 100%)` }} />
        <div className="container">
          <button className="lab-back" onClick={onBack}><ArrowLeft size={17} /> Kembali ke daftar Sub-KK</button>
          <div className="lab-breadcrumb">
            <span>KK Insight</span><b>/</b><span>{subKK.name}</span><b>/</b><strong>{lab.name}</strong>
          </div>
          <div className="lab-hero-grid">
            <div>
              <span className="lab-kicker"><LabLogo name={lab.name} color="#ffffff" size={24} variant="circle" /> Laboratorium riset</span>
              <h1>{lab.name}</h1>
              <p>{lab.fullName}</p>
            </div>
            <div className="lab-profile-feature">
              <div className="lab-profile-frame">
                <div className="lab-profile-frame-inner">
                  {lab.leaderPhoto ? (
                    <img src={lab.leaderPhoto} alt={`Pas foto ${lab.leader}`} loading="lazy" />
                  ) : (
                    <div className="lab-profile-placeholder">
                      <User size={48} strokeWidth={1.5} />
                      <span>Foto belum tersedia</span>
                    </div>
                  )}
                </div>
                <div className="lab-profile-frame-plate">
                  <span className="lab-profile-frame-role">Kepala Lab</span>
                  <strong className="lab-profile-frame-name">{lab.leader}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="lab-page-content">
        <div className="container">
          <div className="lab-philosophy" style={{ borderLeftColor: subKK.color }}>
            <div className="eyebrow" style={{ color: subKK.color }}><span style={{ background: subKK.color }} /> Filosofi Lab</div>
            <p>{lab.philosophy}</p>
          </div>
          <div className="lab-content-grid">
            <div>
              <div className="eyebrow"><span /> Tentang lab</div>
              <h2>Riset yang berdampak,<br /><em>dibangun bersama.</em></h2>
              <p className="lab-description">{lab.desc} Laboratorium ini menjadi ruang untuk mempertemukan penelitian, pembelajaran, dan kolaborasi dengan mitra untuk menghasilkan solusi yang relevan.</p>
              <div className="lab-meta-grid">
                <div><span>Sub-KK</span><strong>{subKK.name}</strong></div>
                <div><span>Fokus</span><strong>{lab.fullName}</strong></div>
                <div><span>Koordinator Sub-KK</span><strong>{subKK.coordinator}</strong></div>
                <div><span>Kontak</span><strong>Hubungi KK Insight</strong></div>
              </div>
            </div>
            <aside className="lab-contact-card">
              <span className="lab-contact-icon"><Mail size={20} /></span>
              <h3>Ingin berkolaborasi?</h3>
              <p>Diskusikan peluang riset, program mahasiswa, atau kerja sama bersama {lab.name}.</p>
              <button className="button button-primary" onClick={() => document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })}>Mulai percakapan <ExternalLink size={15} /></button>
            </aside>
          </div>
          <div className="lab-news-section">
            <div className="lab-news-heading">
              <div>
                <div className="eyebrow"><span /> Berita &amp; agenda</div>
                <h2>Perkembangan terbaru<br /><em>dari {lab.name}.</em></h2>
              </div>
              <span className="lab-news-count"><Newspaper size={16} /> {lab.news.length} kabar</span>
            </div>
            <div className="lab-news-grid">
              {lab.news.map((item) => (
                <article className="lab-news-card" key={item.title}>
                  <div className="lab-news-card-top"><span>{item.category}</span><CalendarDays size={15} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="lab-news-date"><CalendarDays size={14} /> {item.date}</div>
                </article>
              ))}
            </div>
          </div>
          <div className="lab-location-strip">
            <MapPin size={18} />
            <span>Ruang kolaborasi dan informasi lab tersedia melalui KK Insight.</span>
            <button className="text-button" onClick={onBack}>Lihat semua lab <ArrowLeft size={16} /></button>
          </div>
          {lab.dbId && <LabMembers labId={lab.dbId} accentColor={subKK.color} />}
        </div>
      </section>
    </main>
  );
}
