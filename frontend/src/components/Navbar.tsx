'use client';

import { ChevronDown, Menu, MoveUpRight, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavbarProps = {
  menuOpen: boolean;
  setMenuOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  onAccessClick: () => void;
};

const navItems = [
  { label: 'Beranda', path: '/' },
  { label: 'Profil', path: '/profil' },
  { label: 'Visi & Misi', path: '/visi-misi' },
  { label: 'Fokus Kami', path: '/fokus-kami' },
  { label: 'Penelitian', path: '/penelitian' },
  { label: 'Sub KK', path: '/sub-kk' },
  { label: 'Berita', path: '/berita' },
  { label: 'Publikasi', path: '/publikasi' },
  { label: 'Kolaborasi', path: '/kolaborasi' },
];

export function Navbar({ menuOpen, setMenuOpen, onAccessClick }: NavbarProps) {
  const pathname = usePathname() || '/';
  const isActive = (path: string) => path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <header className="header">
      <div className="container nav-wrap">
        <div className="nav-identity">
          <Link className="brand campus-brand" href="/" aria-label="Kembali ke beranda">
            <div className="nav-institution">
              <img src="/logos/Telkom-univ-removebg-preview.png" alt="Logo Telkom University" />
            </div>
            <span>
              <strong>DIREKTORAT KAMPUS JAKARTA</strong>
              <small>Telkom University</small>
            </span>
          </Link>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label="Buka menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map((item) => (
            <Link key={item.path} className={isActive(item.path) ? 'active' : ''} href={item.path} onClick={() => setMenuOpen(false)}>
              {item.label} {item.label === 'Fokus Kami' && <ChevronDown size={13} />}
            </Link>
          ))}
          <button className="nav-access" onClick={onAccessClick}>Akses Portal <MoveUpRight size={14} /></button>
        </nav>
      </div>
    </header>
  );
}
