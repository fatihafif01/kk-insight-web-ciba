'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CalendarDays, FileText, LoaderCircle } from 'lucide-react';
import { api } from '@/services/api';
import type { Publication } from '@/types';

function formatAuthors(authors: string): string {
  const names = authors.split('\n').filter(Boolean);
  return names.length <= 2 ? names.join(', ') : `${names.slice(0, 2).join(', ')} +${names.length - 2}`;
}

function shortType(type: string): string {
  if (type.includes('INTERNASIONAL')) return type.includes('JURNAL') ? 'Jurnal internasional' : 'Prosiding internasional';
  if (type.includes('NASIONAL')) return type.includes('JURNAL') ? 'Jurnal nasional' : 'Prosiding nasional';
  return 'Publikasi lainnya';
}

export function Publications() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [selectedYear, setSelectedYear] = useState('all');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    void (async () => {
      try {
        const data = await api.publications.getAll();
        setPublications(data || []);
      } catch { setLoadError('Data publikasi belum dapat dimuat.'); }
      setLoading(false);
    })();
  }, []);

  const years = useMemo(() => [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a), [publications]);
  const filtered = selectedYear === 'all' ? publications : publications.filter((p) => String(p.year) === selectedYear);

  return (
    <section className="publications section" id="publikasi">
      <div className="container">
        <div className="publications-heading">
          <div>
            <div className="eyebrow"><span /> Publikasi KK Insight</div>
            <h2>Informasi <em>publikasi</em> riset.</h2>
          </div>
          <p>Daftar publikasi KK Insight Telkom University Jakarta berdasarkan tahun terbit pada jurnal dan prosiding nasional maupun internasional.</p>
        </div>

        <div className="publications-toolbar">
          <div className="publications-toolbar-copy">
            <CalendarDays size={17} />
            <span>Tahun terbit</span>
          </div>
          <div className="year-filter" role="group" aria-label="Filter tahun publikasi">
            <button className={selectedYear === 'all' ? 'selected' : ''} onClick={() => setSelectedYear('all')}>Semua</button>
            {years.map((year) => (
              <button key={year} className={selectedYear === String(year) ? 'selected' : ''} onClick={() => setSelectedYear(String(year))}>{year}</button>
            ))}
          </div>
        </div>

        {loadError && <div className="publications-notice">{loadError}</div>}

        {loading ? (
          <div className="publications-loading"><LoaderCircle size={20} /> Memuat data publikasi...</div>
        ) : (
          <div className="publication-table-wrap">
            <div className="publication-table-meta">
              <span><FileText size={15} /> {filtered.length} publikasi terbit</span>
              <strong>{selectedYear === 'all' ? 'Semua tahun' : `Tahun ${selectedYear}`}</strong>
            </div>
            <div className="publication-table-scroll">
              <table className="publication-table">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Informasi publikasi</th>
                    <th>Penulis</th>
                    <th>Jurnal / prosiding</th>
                    <th>Tahun</th>
                    <th aria-label="Tautan" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((publication, index) => (
                    <tr key={publication.id}>
                      <td className="publication-table-number">{String(index + 1).padStart(2, '0')}</td>
                      <td>
                        <span className="publication-type">{shortType(publication.publication_type)}</span>
                        <strong className="publication-table-title">{publication.title}</strong>
                      </td>
                      <td className="publication-table-authors">{formatAuthors(publication.authors)}</td>
                      <td><span className="publication-table-journal">{publication.journal_or_proceeding}</span></td>
                      <td className="publication-table-year">{publication.year}</td>
                      <td>
                        {publication.article_url && (
                          <a className="publication-table-link" href={publication.article_url} target="_blank" rel="noreferrer" aria-label={`Buka artikel ${publication.title}`}>
                            <ArrowUpRight size={16} />
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="publications-empty">Belum ada publikasi pada tahun yang dipilih.</div>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
