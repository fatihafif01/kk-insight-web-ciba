'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Edit3, ImagePlus, LoaderCircle, Newspaper, Plus, Send, Trash2, X } from 'lucide-react';
import { api } from '@/services/api';
import type { Role } from '@/types';

type NewsCategory = 'penelitian' | 'abdimas' | 'inovasi' | 'mitra_industri';
type NewsStatus = 'draft' | 'pending' | 'approved' | 'rejected';
type NewsItem = {
  id: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  body: string;
  cover_image_path: string | null;
  research_group_id: string | null;
  lab_id: string | null;
  status: NewsStatus;
  rejection_note: string | null;
  created_at: string;
};
type NewsForm = Omit<NewsItem, 'id' | 'status' | 'rejection_note' | 'created_at' | 'cover_image_path'> & { cover_image_path: string | null };
type Group = { id: string; name: string; code: string };
type Lab = { id: string; name: string; research_group_id: string | null };

const categories: { value: NewsCategory; label: string }[] = [
  { value: 'penelitian', label: 'Penelitian' },
  { value: 'abdimas', label: 'Abdimas' },
  { value: 'inovasi', label: 'Inovasi' },
  { value: 'mitra_industri', label: 'Mitra Industri' },
];
const emptyForm: NewsForm = { category: 'penelitian', title: '', excerpt: '', body: '', cover_image_path: null, research_group_id: null, lab_id: null };
const statusLabels: Record<NewsStatus, string> = { draft: 'Draf', pending: 'Menunggu tinjauan', approved: 'Terbit', rejected: 'Perlu revisi' };

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function NewsManager({ role, onOpenNews }: { role: Role; onOpenNews: (id: string) => void }) {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [covers, setCovers] = useState<Record<string, string>>({});
  const [form, setForm] = useState<NewsForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const canApprove = role === 'kk_insight' || role === 'sub_kk';
  const [groups, setGroups] = useState<Group[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const [scopeGroupId, setScopeGroupId] = useState<string | null>(null);
  const [scopeLabId, setScopeLabId] = useState<string | null>(null);

  const loadNews = async () => {
    setLoading(true);
    try {
      const data = await api.news.getAll();
      setItems(data.items || []);
      setCovers(data.covers || {});
    } catch { setError('Berita belum dapat dimuat. Silakan coba lagi.'); }
    setLoading(false);
  };

  useEffect(() => { void loadNews(); }, []);

  useEffect(() => {
    void (async () => {
      try {
        const me = await api.auth.me();
        const [groupData, labData] = await Promise.all([
          api.profiles.getGroups(),
          api.profiles.getLabs(),
        ]);
        setGroups(groupData || []);
        setLabs(labData || []);
        if (role === 'sub_kk' || role === 'kepala_lab') {
          setScopeGroupId(me?.research_group_id || null);
          setScopeLabId(me?.lab_id || null);
          setForm((current) => ({ ...current, research_group_id: me?.research_group_id || null, lab_id: me?.lab_id || null }));
        }
      } catch { setGroups([]); setLabs([]); }
    })();
  }, [role]);

  const updateForm = (key: keyof NewsForm, value: string | null) => setForm((current) => ({ ...current, [key]: value }));

  const uploadCover = async (file: File) => {
    const result = await api.storage.uploadCover(file);
    updateForm('cover_image_path', result.path);
  };

  const saveNews = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true); setError(''); setMessage('');
    const payload = { category: form.category, title: form.title.trim(), excerpt: form.excerpt.trim(), body: form.body.trim(), cover_image_path: form.cover_image_path, research_group_id: form.research_group_id, lab_id: form.lab_id };
    try {
      if (editingId) await api.news.update(editingId, payload);
      else await api.news.create(payload);
      setMessage(editingId ? 'Berita berhasil diperbarui.' : 'Berita berhasil disimpan sebagai draf.');
      setShowForm(false); setEditingId(null); setForm(emptyForm); await loadNews();
    } catch { setError('Berita belum dapat disimpan. Periksa kembali isian Anda.'); }
    setSaving(false);
  };

  const deleteNews = async (id: string) => {
    if (!window.confirm('Hapus berita ini?')) return;
    try { await api.news.delete(id); await loadNews(); }
    catch { setError('Berita belum dapat dihapus.'); }
  };

  const submitForApproval = async (id: string) => {
    try { await api.news.submit(id); setMessage('Berita diajukan untuk ditinjau.'); await loadNews(); }
    catch { setError('Berita belum dapat diajukan.'); }
  };

  const approveNews = async (id: string, approved: boolean) => {
    try { await api.news.approve(id, approved); setMessage(approved ? 'Berita disetujui dan dipublikasikan.' : 'Berita dikembalikan untuk diperbaiki.'); await loadNews(); }
    catch { setError('Persetujuan belum dapat diproses.'); }
  };

  const startEdit = (item: NewsItem) => {
    setEditingId(item.id);
    setForm({ category: item.category, title: item.title, excerpt: item.excerpt, body: item.body, cover_image_path: item.cover_image_path, research_group_id: item.research_group_id, lab_id: item.lab_id });
    setShowForm(true);
  };

  return (
    <section className="news-manager">
      <div className="news-manager-head">
        <div><span className="portal-kicker">Pusat konten</span><h3>Kelola berita &amp; luaran</h3><p>Gunakan format yang sama untuk menjaga tampilan berita tetap rapi dan konsisten.</p></div>
        <button className="button button-primary" onClick={() => { setEditingId(null); setForm(emptyForm); setShowForm(true); }}><Plus size={16} /> Berita baru</button>
      </div>
      {message && <p className="form-success">{message}</p>}
      {error && <p className="form-error">{error}</p>}
      {showForm && (
        <form className="news-form" onSubmit={saveNews}>
          <div className="news-form-head">
            <div><span className="portal-kicker">Template berita</span><h4>{editingId ? 'Edit berita' : 'Tulis berita baru'}</h4></div>
            <button type="button" className="modal-close" onClick={() => setShowForm(false)} aria-label="Tutup"><X size={17} /></button>
          </div>
          <div className="news-form-grid">
            <label>Kategori<select value={form.category} onChange={(e) => updateForm('category', e.target.value)}>{categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</select></label>
            <label>Judul berita<input required value={form.title} onChange={(e) => updateForm('title', e.target.value)} placeholder="Judul yang singkat dan informatif" /></label>
          </div>
          <div className="news-form-grid">
            <label>Sub-KK<select required value={form.research_group_id || ''} disabled={role === 'sub_kk' || role === 'kepala_lab'} onChange={(e) => updateForm('research_group_id', e.target.value || null)}><option value="">Pilih Sub-KK</option>{groups.filter((g) => !scopeGroupId || g.id === scopeGroupId).map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</select></label>
            <label>Lab Riset<select required value={form.lab_id || ''} disabled={role === 'kepala_lab'} onChange={(e) => updateForm('lab_id', e.target.value || null)}><option value="">Pilih Lab Riset</option>{labs.filter((l) => (!scopeGroupId || l.research_group_id === scopeGroupId) && (!scopeLabId || l.id === scopeLabId)).map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
          </div>
          <label>Ringkasan singkat<textarea required rows={2} value={form.excerpt} onChange={(e) => updateForm('excerpt', e.target.value)} placeholder="Ringkasan yang tampil di kartu berita" /></label>
          <label>Isi berita<textarea required rows={7} value={form.body} onChange={(e) => updateForm('body', e.target.value)} placeholder="Tulis isi berita secara lengkap" /></label>
          <label className="news-upload">Foto sampul <span>JPG, PNG, atau WebP maksimal 5 MB</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => { const f = e.target.files?.[0]; if (f) void uploadCover(f).catch(() => setError('Foto belum dapat diunggah. Pastikan format dan ukurannya sesuai.')); }} />
            <span className="news-upload-button"><ImagePlus size={17} /> {form.cover_image_path ? 'Foto berhasil dipilih' : 'Pilih foto sampul'}</span>
          </label>
          <div className="news-form-actions">
            <button type="button" className="button button-quiet" onClick={() => setShowForm(false)}>Batal</button>
            <button className="button button-primary" disabled={saving}>{saving ? <LoaderCircle className="spin" size={16} /> : <Check size={16} />} Simpan draf</button>
          </div>
        </form>
      )}
      {loading ? (
        <div className="news-empty"><LoaderCircle className="spin" size={22} /> Memuat berita...</div>
      ) : items.length === 0 ? (
        <div className="news-empty"><Send size={22} /><strong>Belum ada berita</strong><span>Mulai dari template berita baru untuk mengisi portal.</span></div>
      ) : (
        <div className="news-list">
          {items.map((item) => (
            <article className="news-admin-card" key={item.id}>
              <div className="news-admin-card-cover" onClick={() => item.status === 'approved' && onOpenNews(item.id)}>
                {covers[item.id] ? <img src={covers[item.id]} alt={item.title} loading="lazy" /> : <div className="news-admin-card-placeholder"><Newspaper size={28} /></div>}
                {item.status === 'approved' && <span className="news-admin-card-open"><ArrowUpRight size={16} /></span>}
              </div>
              <div className="news-admin-card-body">
                <div className="news-admin-card-top">
                  <span className={`news-status ${item.status}`}>{statusLabels[item.status]}</span>
                  <span>{categories.find((c) => c.value === item.category)?.label}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.excerpt}</p>
                <div className="news-admin-card-date">{formatDate(item.created_at)}</div>
                <div className="news-admin-actions">
                  {item.status === 'draft' || item.status === 'rejected' ? <button onClick={() => void submitForApproval(item.id)}><Send size={14} /> Ajukan</button> : null}
                  {canApprove && item.status === 'pending' ? <><button className="approve-action" onClick={() => void approveNews(item.id, true)}><Check size={14} /> Setujui</button><button onClick={() => void approveNews(item.id, false)}>Kembalikan</button></> : null}
                  <button onClick={() => startEdit(item)}><Edit3 size={14} /> Edit</button>
                  <button className="delete-action" onClick={() => void deleteNews(item.id)}><Trash2 size={14} /> Hapus</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
