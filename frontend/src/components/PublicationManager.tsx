'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FilePlus2, LoaderCircle, Trash2, Upload } from 'lucide-react';
import * as XLSX from 'xlsx';
import { api } from '@/services/api';
import type { Publication } from '@/types';

type PublicationManagerProps = { onSaved?: () => void };

type FormState = {
  title: string;
  authors: string;
  external_authors: string;
  journal_or_proceeding: string;
  publication_type: string;
  article_url: string;
  loa_url: string;
  year: string;
};

type ExcelRow = (string | number | null | undefined)[];
const initialForm: FormState = { title: '', authors: '', external_authors: '', journal_or_proceeding: '', publication_type: 'JURNAL NASIONAL TERINDEKS', article_url: '', loa_url: '', year: String(new Date().getFullYear()) };

function cell(row: ExcelRow, index: number): string { return String(row[index] ?? '').trim(); }
function optionalUrl(value: string): string | null { return value && value !== 'Tautan' ? value : null; }
function excelToRows(rows: ExcelRow[]) {
  return rows.slice(1).filter((row) => cell(row, 1)).map((row) => ({
    title: cell(row, 1),
    authors: cell(row, 2),
    external_authors: cell(row, 3) || null,
    journal_or_proceeding: cell(row, 4),
    publication_type: cell(row, 5) || 'Publikasi lainnya',
    article_url: optionalUrl(cell(row, 6)),
    loa_url: optionalUrl(cell(row, 7)),
    year: Number(cell(row, 8)) || Number(cell(row, 9)) || new Date().getFullYear(),
  }));
}

export function PublicationManager({ onSaved }: PublicationManagerProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [recent, setRecent] = useState<Publication[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadRecent = async () => {
    try {
      const data = await api.publications.getAll();
      setRecent((data || []).slice(0, 5));
    } catch { setRecent([]); }
  };

  useEffect(() => { void loadRecent(); }, []);

  const update = (key: keyof FormState, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true); setMessage(''); setError('');
    try {
      await api.publications.create({ ...form, external_authors: form.external_authors || null, article_url: form.article_url || null, loa_url: form.loa_url || null, year: Number(form.year) });
      setForm(initialForm);
      setMessage('Publikasi berhasil ditambahkan ke katalog.');
      await loadRecent();
      onSaved?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Publikasi belum tersimpan. Periksa kembali data yang diisi.');
    }
    setSaving(false);
  };

  const uploadExcel = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setUploading(true); setMessage(''); setError('');
    try {
      const workbook = XLSX.read(await file.arrayBuffer(), { type: 'array' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = excelToRows(XLSX.utils.sheet_to_json<ExcelRow>(sheet, { header: 1, raw: false }));
      if (!rows.length) throw new Error('File Excel tidak berisi data publikasi.');
      await api.publications.bulkCreate(rows);
      setMessage(`${rows.length} publikasi berhasil diunggah ke katalog.`);
      await loadRecent();
      onSaved?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'File Excel tidak dapat diproses.');
    } finally {
      setUploading(false);
    }
  };

  const remove = async (id: string) => {
    try {
      await api.publications.delete(id);
      setRecent((items) => items.filter((item) => item.id !== id));
      setMessage('Publikasi dihapus dari katalog.');
    } catch { setError('Publikasi tidak dapat dihapus.'); }
  };

  return <div className="publication-manager">
    <div className="manager-heading"><div><span className="publication-card-kicker"><FilePlus2 size={14} /> KK Insight only</span><h3>Kelola publikasi</h3><p>Tambahkan satu publikasi atau unggah seluruh katalog melalui file Excel.</p></div></div>
    <div className="publication-upload-box"><div><strong>Unggah file Excel</strong><small>Gunakan format katalog publikasi KK Insight. Data akan langsung masuk ke tabel publik.</small></div><button type="button" className="button button-outline" onClick={() => fileInputRef.current?.click()} disabled={uploading}>{uploading ? <LoaderCircle className="spin" size={15} /> : <Upload size={15} />} {uploading ? 'Mengunggah...' : 'Pilih file Excel'}</button><input ref={fileInputRef} hidden type="file" accept=".xlsx,.xls" onChange={(event) => void uploadExcel(event)} /></div>
    <div className="publication-manager-divider"><span>atau input manual</span></div>
    <form className="publication-form" onSubmit={submit}>
      <label className="field-wide">Judul artikel<input required value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="Masukkan judul artikel" /></label>
      <label>Penulis internal<textarea required value={form.authors} onChange={(event) => update('authors', event.target.value)} placeholder="Satu nama per baris" /></label>
      <label>Penulis eksternal<textarea value={form.external_authors} onChange={(event) => update('external_authors', event.target.value)} placeholder="Opsional" /></label>
      <label>Jurnal / prosiding<input required value={form.journal_or_proceeding} onChange={(event) => update('journal_or_proceeding', event.target.value)} /></label>
      <label>Jenis publikasi<select value={form.publication_type} onChange={(event) => update('publication_type', event.target.value)}><option>JURNAL INTERNASIONAL TERINDEKS (Q1)</option><option>JURNAL INTERNASIONAL TERINDEKS (Q2)</option><option>JURNAL INTERNASIONAL TERINDEKS (Q3)</option><option>JURNAL INTERNASIONAL TERINDEKS (Q4)</option><option>JURNAL NASIONAL TERINDEKS (S1-S3)</option><option>JURNAL NASIONAL TERINDEKS (S4-S6)</option><option>JURNAL NASIONAL TIDAK TERINDEKS</option><option>PROSIDING INTERNASIONAL TERINDEKS</option><option>PROSIDING NASIONAL</option></select></label>
      <label>Tahun<input required type="number" min="2000" max="2100" value={form.year} onChange={(event) => update('year', event.target.value)} /></label>
      <label>Tautan artikel<input type="url" value={form.article_url} onChange={(event) => update('article_url', event.target.value)} placeholder="https://" /></label>
      <label>Tautan LoA<input type="url" value={form.loa_url} onChange={(event) => update('loa_url', event.target.value)} placeholder="https://" /></label>
      <div className="field-wide publication-form-footer"><span className="form-feedback">{message && <><CheckCircle2 size={15} /> {message}</>}{error && error}</span><button className="button button-primary" disabled={saving}>{saving ? <LoaderCircle size={15} /> : <FilePlus2 size={15} />} {saving ? 'Menyimpan...' : 'Submit publikasi'}</button></div>
    </form>
    {recent.length > 0 && <div className="manager-recent"><span className="publication-card-kicker">Submit terbaru</span>{recent.map((publication) => <div className="manager-recent-row" key={publication.id}><div><strong>{publication.title}</strong><small>{publication.year} · {publication.journal_or_proceeding}</small></div><button onClick={() => void remove(publication.id)} aria-label={`Hapus ${publication.title}`}><Trash2 size={15} /></button></div>)}</div>}
  </div>;
}
