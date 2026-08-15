'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { KKInsightLogo } from '@/components/Logo';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

type FooterProps = {
  onAccessClick: () => void;
};

export function Footer({ onAccessClick }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-institution-text">
            <strong>Direktorat Kampus Jakarta</strong>
            <span>Telkom University</span>
          </div>
          <Link className="brand footer-brand" href="/">
            <KKInsightLogo size={38} />
            <span><strong>KK INSIGHT</strong><small>Integrated System Intelligence<br />&amp; Human Oriented Technologies</small></span>
          </Link>
          <p>Riset, inovasi, dan kolaborasi yang berakar pada Telkom University Jakarta.</p>
        </div>
        <div className="footer-column">
          <h4>Jelajahi</h4>
          <nav className="footer-link-list" aria-label="Jelajahi">
            <Link href="/profil">Profil kami</Link>
            <Link href="/fokus-kami">Fokus kegiatan</Link>
            <Link href="/penelitian">Bidang riset</Link>
            <Link href="/sub-kk">Sub KK &amp; Lab</Link>
          </nav>
        </div>
        <div className="footer-column">
          <h4>Terhubung</h4>
          <nav className="footer-link-list" aria-label="Terhubung">
            <Link href="/kolaborasi">Mitra industri</Link>
            <Link href="/kolaborasi">Kontak</Link>
            <a href="https://wa.me/6281293047571" target="_blank" rel="noreferrer" className="footer-wa"><WhatsAppIcon size={16} /> WhatsApp</a>
            <button onClick={onAccessClick}>Akses portal</button>
          </nav>
        </div>
        <div>
          <h4>Portal internal</h4>
          <p>Kelola aktivitas riset sesuai peran Anda.</p>
          <button className="footer-access" onClick={onAccessClick}>Pilih akses <ArrowRight size={15} /></button>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 KK Insight</span>
        <span>Riset untuk masa depan yang lebih baik.</span>
      </div>
    </footer>
  );
}
