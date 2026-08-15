'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, FlaskConical, Home, LogOut, Plus, Users } from 'lucide-react';
import { KKInsightLogo } from '@/components/Logo';
import { NewsManager } from '@/components/NewsManager';
import { api, setToken } from '@/services/api';
import { roles, roleLabels, subKKs } from '@/services/content';
import type { AuthUser, RoleInfo, SubKK } from '@/types';

type GroupInfo = { id: string; name: string; code: string };

export default function SubKKDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [group, setGroup] = useState<GroupInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const me = await api.auth.me();
        if (!me || !me.id) { router.push('/'); return; }
        if (me.role !== 'sub_kk') { router.push('/'); return; }
        if (me.approval_status !== 'approved') { router.push('/'); return; }
        setUser(me);
        if (me.research_group_id) {
          const groups = await api.profiles.getGroups();
          const found = (groups || []).find((g: GroupInfo) => g.id === me.research_group_id);
          if (found) setGroup(found);
        }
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

  const roleInfo: RoleInfo | undefined = roles.find((r) => r.title === roleLabels['sub_kk']);
  const subKK: SubKK | undefined = group ? subKKs.find((s) => s.code === group.code || s.name === group.name) : undefined;
  const groupDisplayName = subKK?.name || group?.name || 'Kelompok Keahlian';
  const groupFull = subKK?.fullName || group?.name || '';
  const coordinator = subKK?.coordinator || '';
  const focus = subKK?.focus || '';
  const labs = subKK?.labs || [];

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
            <h2>{roleInfo?.dashboard || 'Ruang kerja kelompok keahlian'}</h2>
            <p>{user.email}</p>
          </div>
        </div>
        <div className="portal-role">
          <span className="role-icon"><KKInsightLogo size={22} /></span>
          <div>
            <strong>{groupDisplayName}</strong>
            <small>{groupFull || roleInfo?.subtitle || 'Kelompok keahlian'}</small>
          </div>
          <CheckCircle2 size={18} />
        </div>
        <div className="portal-stats">
          <div><span>Aktif</span><strong>08</strong><small>Proyek berjalan</small></div>
          <div><span>Luaran</span><strong>24</strong><small>Publikasi &amp; karya</small></div>
          <div><span>Tim</span><strong>16</strong><small>Anggota terhubung</small></div>
        </div>
        {coordinator && (
          <section className="subkk-info-panel">
            <div className="subkk-info-head">
              <span className="portal-kicker">Profil kelompok keahlian</span>
              <h3>{groupDisplayName}</h3>
              {focus && <p>{focus}</p>}
            </div>
            <div className="subkk-info-meta">
              {coordinator && (
                <div className="subkk-info-meta-item">
                  <Users size={16} />
                  <div><span>Koordinator</span><strong>{coordinator}</strong></div>
                </div>
              )}
              {labs.length > 0 && (
                <div className="subkk-info-meta-item">
                  <FlaskConical size={16} />
                  <div><span>Lab Riset</span><strong>{labs.length} laboratorium</strong></div>
                </div>
              )}
            </div>
          </section>
        )}
        {labs.length > 0 && (
          <section className="subkk-labs-overview">
            <span className="portal-kicker">Lab dalam {groupDisplayName}</span>
            <div className="subkk-labs-grid">
              {labs.map((lab) => (
                <div className="subkk-lab-overview-card" key={lab.name}>
                  <div className="subkk-lab-overview-icon"><lab.icon size={20} /></div>
                  <div>
                    <strong>{lab.name}</strong>
                    <small>{lab.fullName}</small>
                    <p>{lab.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        <NewsManager role="sub_kk" onOpenNews={() => {}} />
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
