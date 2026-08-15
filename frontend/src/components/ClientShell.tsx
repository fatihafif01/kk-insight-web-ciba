'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RoleModal } from '@/components/RoleModal';
import { AuthModal } from '@/components/AuthModal';
import { PortalModal } from '@/components/PortalModal';
import { ScrollToTop } from '@/components/ScrollToTop';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { api, setToken } from '@/services/api';
import { roles, roleLabels } from '@/services/content';
import type { Role, RoleInfo, AuthUser } from '@/types';

export function ClientShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | ''>('');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profileApproved, setProfileApproved] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authError, setAuthError] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const me = await api.auth.me();
        if (me && me.id) {
          setUser(me);
          setProfileApproved(me.approval_status === 'approved');
          if (me.role && me.role in roleLabels) setSelectedRole(me.role);
        }
      } catch { /* not logged in */ }
    })();
  }, []);

  const openAccess = () => {
    setRoleOpen(false);
    if (user && selectedRole && profileApproved) {
      if (user.role === 'kk_insight') { router.push('/dashboard/kk-insight'); return; }
      if (user.role === 'sub_kk') { router.push('/dashboard/sub-kk'); return; }
      setPortalOpen(true);
    } else {
      setAuthOpen(true);
    }
  };

  const handleAccessClick = () => { setRoleOpen(true); setSelectedRole(''); };

  const selectedRoleInfo: RoleInfo | undefined = roles.find((r) =>
    r.title === (user ? roleLabels[user.role as Role] : roleLabels[selectedRole as Role])
  );

  const submitAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthLoading(true); setAuthError(''); setAuthMessage('');
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '');
    const password = String(form.get('password') || '');
    const fullName = String(form.get('fullName') || '');
    try {
      if (authMode === 'signin') {
        const result = await api.auth.signIn(email, password);
        if (result.session?.access_token) {
          setToken(result.session.access_token);
          const me = await api.auth.me();
          if (me && me.id) {
            setUser(me);
            if (me.approval_status !== 'approved') {
              setProfileApproved(false);
              setAuthMessage('Akun Anda masih menunggu persetujuan KK Insight.');
            } else {
              setProfileApproved(true);
              setSelectedRole(me.role);
              setAuthOpen(false);
              if (me.role === 'kk_insight') {
                router.push('/dashboard/kk-insight');
              } else if (me.role === 'sub_kk') {
                router.push('/dashboard/sub-kk');
              } else {
                setPortalOpen(true);
              }
            }
          }
        } else {
          setAuthError('Email atau kata sandi belum dapat diproses. Periksa kembali data Anda.');
        }
      } else {
        const result = await api.auth.signUp(email, password, fullName, selectedRole);
        setAuthMessage(result.message || 'Akun berhasil dibuat dan sedang menunggu persetujuan KK Insight.');
      }
    } catch (e) {
      setAuthError(e instanceof Error ? e.message : 'Email atau kata sandi belum dapat diproses. Periksa kembali data Anda.');
    }
    setAuthLoading(false);
  };

  const handleSignOut = async () => {
    try { await api.auth.signOut(); } catch { /* ignore */ }
    setToken(null);
    setUser(null);
    setProfileApproved(false);
    setSelectedRole('');
    setPortalOpen(false);
  };

  return (
    <div className="site-shell">
      <ScrollToTop />
      <div className="topline">
        <div className="container topline-inner">
          <nav className="topline-links" aria-label="Tautan utama">
            <a href="https://telkomuniversity.ac.id" target="_blank" rel="noreferrer">Telkom University</a>
            <a href="https://jakarta.telkomuniversity.ac.id" target="_blank" rel="noreferrer">Telkom University Jakarta</a>
            <a href="/">Direktorat Kampus Jakarta</a>
            <a href="https://smb.telkomuniversity.ac.id/jakarta" target="_blank" rel="noreferrer">Admisi</a>
          </nav>
          <span className="topline-contact">Pusat Keunggulan Riset <span className="dot" /> Kolaborasi Industri</span>
        </div>
      </div>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} onAccessClick={handleAccessClick} />
      {children}
      <Footer onAccessClick={handleAccessClick} />
      <WhatsAppFloat />

      {roleOpen && (
        <RoleModal
          selectedRole={selectedRole}
          setSelectedRole={setSelectedRole}
          onClose={() => setRoleOpen(false)}
          onContinue={openAccess}
        />
      )}
      {authOpen && (
        <AuthModal
          authMode={authMode}
          setAuthMode={setAuthMode}
          selectedRole={selectedRole}
          authError={authError}
          authMessage={authMessage}
          authLoading={authLoading}
          onClose={() => setAuthOpen(false)}
          onSubmit={submitAuth}
        />
      )}
      {portalOpen && user && selectedRoleInfo && (
        <PortalModal
          userEmail={user.email}
          selectedRoleInfo={selectedRoleInfo}
          role={user.role}
          onOpenNews={() => {}}
          onClose={() => setPortalOpen(false)}
          onSignOut={handleSignOut}
        />
      )}
    </div>
  );
}
