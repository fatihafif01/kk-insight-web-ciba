'use client';

import { useEffect, useState } from 'react';
import { Check, LoaderCircle, UserRound, X } from 'lucide-react';
import { api } from '@/services/api';
import type { Role } from '@/types';
import { roleLabels } from '@/services/content';

type Account = { id: string; full_name: string; role: Role; approval_status: string; created_at: string };

export function AccountManager() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadAccounts = async () => {
    setLoading(true);
    try {
      const data = await api.profiles.getPending();
      setAccounts(data || []);
    } catch { setError('Daftar akun belum dapat dimuat.'); }
    setLoading(false);
  };

  useEffect(() => { void loadAccounts(); }, []);

  const approve = async (id: string, approved: boolean) => {
    setError(''); setMessage('');
    try {
      await api.profiles.approve(id, approved);
      setMessage(approved ? 'Akun berhasil disetujui.' : 'Akun ditolak.');
      await loadAccounts();
    } catch { setError('Status akun belum dapat diperbarui.'); }
  };

  return <section className="account-manager">
    <div className="account-manager-head"><div><span className="portal-kicker">Administrasi akses</span><h3>Persetujuan akun</h3><p>Periksa permintaan akses sebelum pengguna membuka portal internal.</p></div><span className="account-count"><UserRound size={15} /> {accounts.length} menunggu</span></div>
    {message && <p className="form-success">{message}</p>}{error && <p className="form-error">{error}</p>}
    {loading ? <div className="news-empty"><LoaderCircle className="spin" size={22} /> Memuat akun...</div> : accounts.length === 0 ? <div className="account-empty"><Check size={22} /><strong>Semua akun sudah diproses</strong><span>Permintaan akses baru akan muncul di sini.</span></div> : <div className="account-list">{accounts.map((account) => <article className="account-card" key={account.id}><div className="account-avatar"><UserRound size={18} /></div><div className="account-info"><strong>{account.full_name}</strong><span>{roleLabels[account.role] || account.role}</span></div><div className="account-actions"><button className="approve-action" onClick={() => void approve(account.id, true)}><Check size={14} /> Setujui</button><button onClick={() => void approve(account.id, false)}><X size={14} /> Tolak</button></div></article>)}</div>}
  </section>;
}
