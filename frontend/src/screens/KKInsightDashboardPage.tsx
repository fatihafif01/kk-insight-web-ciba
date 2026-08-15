'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Home, LogOut, Plus } from 'lucide-react';
import { KKInsightLogo } from '@/components/Logo';
import { NewsManager } from '@/components/NewsManager';
import { AccountManager } from '@/components/AccountManager';
import { PublicationManager } from '@/components/PublicationManager';
import { api, setToken } from '@/services/api';
import { roles, roleLabels } from '@/services/content';
import type { AuthUser, RoleInfo } from '@/types';

export default function KKInsightDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const me = await api.auth.me();
        if (!me || !me.id) { router.push('/'); return; }
        if (me.role !== 'kk_insight') { router.push('/'); return; }
        if (me.approval_status !== 'approved') { router.push('/'); return; }
        setUser(me);
      } catch { router.push('/'); }
      setLoading(false);
    })();
  }, [router]);

  const handleSignOut = async () => {
    try { await api.auth.signOut(); } catch { /* ignore */ }
    setToken(null);
    router.push('/');
  };

  if (loading) return null;
  if (!user) return null;

  const roleInfo: RoleInfo | undefined = roles.find((r) => r.title === roleLabels['kk_insight']);

  return (
    <div className="dashboard-page">
      <header className="dashboard-topbar">
        <div className="container dashboard-topbar-inner">
          <a href="/" className="dashboard-brand"><KKInsightLogo size={26} /><span>KK Insight</span></a>
          <nav className="dashboard-topbar-nav">
            <button onClick={() => router.push('/')}><Home size={15} /> Beranda</button>
            <button onClick={handleSignOut}><LogOut size={15} /> Keluar</button>
          </nav>
        </div>
      </header>
      <main className="container dashboard-main">
        <div className="portal-head">
          <div>
            <div className="eyebrow"><span /> Portal internal</div>
            <h2>{roleInfo?.dashboard || 'Ringkasan seluruh ekosistem'}</h2>
            <p>{user.email}</p>
          </div>
        </div>
        <div className="portal-role">
          <span className="role-icon"><KKInsightLogo size={22} /></span>
          <div><strong>{roleInfo?.title || 'KK Insight'}</strong><small>{roleInfo?.subtitle || 'Pusat kendali riset & inovasi'}</small></div>
          <CheckCircle2 size={18} />
        </div>
        <div className="portal-stats">
          <div><span>Aktif</span><strong>08</strong><small>Proyek berjalan</small></div>
          <div><span>Luaran</span><strong>24</strong><small>Publikasi &amp; karya</small></div>
          <div><span>Tim</span><strong>16</strong><small>Anggota terhubung</small></div>
        </div>
        <AccountManager />
        <PublicationManager />
        <NewsManager role="kk_insight" onOpenNews={() => {}} />
        <div className="portal-actions">
          <h3>Akses cepat</h3>
          {roleInfo?.permissions.map((permission) => (
            <button key={permission}><span>{permission}</span><ArrowRight size={16} /></button>
          ))}
        </div>
        <div className="portal-footer">
          <button className="button button-primary"><Plus size={16} /> Buat aktivitas baru</button>
          <button className="signout" onClick={handleSignOut}><LogOut size={16} /> Keluar</button>
        </div>
      </main>
    </div>
  );
}
