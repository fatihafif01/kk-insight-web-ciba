'use client';

import { useEffect, useState, useCallback } from 'react';
import { GraduationCap, Plus, Pencil, Trash2, X, ExternalLink, User, Upload } from 'lucide-react';
import { api, supabase } from '@/services/api';
import type { LabMember } from '@/types';

type LabMembersProps = {
  labId: string;
  accentColor: string;
};

type EditState = {
  id?: string;
  full_name: string;
  expertise: string;
  scholar_url: string;
  scopus_url: string;
  photo_path: string | null;
  photo_url: string | null;
};

const emptyEdit: EditState = {
  full_name: '',
  expertise: '',
  scholar_url: '',
  scopus_url: '',
  photo_path: null,
  photo_url: null,
};

export function LabMembers({ labId, accentColor }: LabMembersProps) {
  const [members, setMembers] = useState<LabMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [canEdit, setCanEdit] = useState(false);
  const [editing, setEditing] = useState<EditState | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const checkPermission = useCallback(async () => {
    try {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.user) return;
      const { data: profile } = await supabase
        .from('profiles')
        .select('role, lab_id, approval_status')
        .eq('user_id', session.session.user.id)
        .maybeSingle();
      if (profile?.role === 'kepala_lab' && profile.approval_status === 'approved' && profile.lab_id === labId) {
        setCanEdit(true);
      }
    } catch { /* not logged in or no permission */ }
  }, [labId]);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.members.getByLab(labId);
      setMembers(data);
    } catch {
      setError('Data anggota belum dapat dimuat.');
    } finally {
      setLoading(false);
    }
  }, [labId]);

  useEffect(() => {
    void loadMembers();
    void checkPermission();
  }, [loadMembers, checkPermission]);

  const handleSave = async () => {
    if (!editing || !editing.full_name.trim()) return;
    setSaving(true);
    setError('');
    try {
      if (editing.id) {
        await api.members.update(editing.id, {
          full_name: editing.full_name,
          expertise: editing.expertise || null,
          scholar_url: editing.scholar_url || null,
          scopus_url: editing.scopus_url || null,
          photo_path: editing.photo_path,
        });
      } else {
        await api.members.create(labId, {
          full_name: editing.full_name,
          expertise: editing.expertise || undefined,
          scholar_url: editing.scholar_url || undefined,
          scopus_url: editing.scopus_url || undefined,
          photo_path: editing.photo_path || undefined,
        });
      }
      setEditing(null);
      await loadMembers();
    } catch {
      setError('Data anggota belum dapat disimpan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus anggota ini?')) return;
    try {
      await api.members.delete(id);
      await loadMembers();
    } catch {
      setError('Anggota belum dapat dihapus.');
    }
  };

  const handlePhotoUpload = async (file: File) => {
    if (!editing) return;
    setUploading(true);
    try {
      const { path } = await api.storage.uploadMemberPhoto(file);
      setEditing({ ...editing, photo_path: path, photo_url: api.storage.getMemberPhotoUrl(path) });
    } catch {
      setError('Foto belum dapat diunggah.');
    } finally {
      setUploading(false);
    }
  };

  const startEdit = (m?: LabMember) => {
    if (m) {
      setEditing({
        id: m.id,
        full_name: m.full_name,
        expertise: m.expertise || '',
        scholar_url: m.scholar_url || '',
        scopus_url: m.scopus_url || '',
        photo_path: m.photo_path,
        photo_url: m.photo_url || null,
      });
    } else {
      setEditing({ ...emptyEdit });
    }
  };

  return (
    <div className="lab-members-section">
      <div className="lab-members-heading">
        <div>
          <div className="eyebrow"><span /> Tim peneliti</div>
          <h2>Anggota<br /><em>{labId ? 'Laboratorium' : ''}</em></h2>
        </div>
        {canEdit && (
          <button className="lab-members-add" style={{ background: accentColor }} onClick={() => startEdit()}>
            <Plus size={16} /> Tambah anggota
          </button>
        )}
      </div>

      {error && <p className="lab-members-error">{error}</p>}

      {loading ? (
        <p className="lab-members-empty">Memuat data anggota...</p>
      ) : members.length === 0 ? (
        <p className="lab-members-empty">
          {canEdit ? 'Belum ada anggota. Klik "Tambah anggota" untuk mulai.' : 'Belum ada anggota terdaftar untuk lab ini.'}
        </p>
      ) : (
        <div className="lab-members-grid">
          {members.map((m) => (
            <article className="lab-member-card" key={m.id}>
              <div className="lab-member-photo">
                {m.photo_url ? (
                  <img src={m.photo_url} alt={`Pas foto ${m.full_name}`} loading="lazy" />
                ) : (
                  <div className="lab-member-photo-placeholder"><User size={36} strokeWidth={1.5} /></div>
                )}
              </div>
              <div className="lab-member-info">
                <strong>{m.full_name}</strong>
                {m.expertise && <p>{m.expertise}</p>}
                <div className="lab-member-links">
                  {m.scholar_url && (
                    <a href={m.scholar_url} target="_blank" rel="noreferrer" className="lab-member-link">
                      <GraduationCap size={14} /> Google Scholar <ExternalLink size={12} />
                    </a>
                  )}
                  {m.scopus_url && (
                    <a href={m.scopus_url} target="_blank" rel="noreferrer" className="lab-member-link">
                      <GraduationCap size={14} /> Scopus <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
              {canEdit && (
                <div className="lab-member-actions">
                  <button onClick={() => startEdit(m)} aria-label="Edit anggota"><Pencil size={15} /></button>
                  <button onClick={() => handleDelete(m.id)} aria-label="Hapus anggota"><Trash2 size={15} /></button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="lab-member-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setEditing(null)} aria-label="Tutup"><X size={20} /></button>
            <h3>{editing.id ? 'Edit anggota' : 'Tambah anggota'}</h3>
            <div className="lab-member-form">
              <label className="lab-member-form-photo">
                <div className="lab-member-form-photo-preview">
                  {editing.photo_url ? (
                    <img src={editing.photo_url} alt="Pratinjau" />
                  ) : (
                    <div className="lab-member-photo-placeholder"><User size={36} strokeWidth={1.5} /></div>
                  )}
                </div>
                <span className="lab-member-form-photo-btn">
                  <Upload size={14} /> {uploading ? 'Mengunggah...' : 'Unggah pas foto'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) void handlePhotoUpload(f); }}
                  disabled={uploading}
                />
              </label>
              <div className="lab-member-form-fields">
                <input
                  type="text"
                  placeholder="Nama lengkap"
                  value={editing.full_name}
                  onChange={(e) => setEditing({ ...editing, full_name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Keahlian (mis. Computer Vision, IoT, Machine Learning)"
                  value={editing.expertise}
                  onChange={(e) => setEditing({ ...editing, expertise: e.target.value })}
                />
                <input
                  type="url"
                  placeholder="Link Google Scholar (opsional)"
                  value={editing.scholar_url}
                  onChange={(e) => setEditing({ ...editing, scholar_url: e.target.value })}
                />
                <input
                  type="url"
                  placeholder="Link Scopus (opsional)"
                  value={editing.scopus_url}
                  onChange={(e) => setEditing({ ...editing, scopus_url: e.target.value })}
                />
              </div>
            </div>
            <div className="lab-member-form-actions">
              <button className="button button-primary" onClick={handleSave} disabled={saving || !editing.full_name.trim()}>
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
              <button className="text-button" onClick={() => setEditing(null)}>Batal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
