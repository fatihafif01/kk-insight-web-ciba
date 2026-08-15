'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, LoaderCircle, Newspaper } from 'lucide-react';
import { api } from '@/services/api';

type NewsCategory = 'penelitian' | 'abdimas' | 'inovasi' | 'mitra_industri';
type NewsItem = {
  id: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  cover_image_path: string | null;
  created_at: string;
};

const categoryLabels: Record<NewsCategory, string> = {
  penelitian: 'Penelitian',
  abdimas: 'Abdimas',
  inovasi: 'Inovasi',
  mitra_industri: 'Mitra Industri',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function PublicNews({ onOpenNews }: { onOpenNews: (id: string) => void }) {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [covers, setCovers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const data = await api.news.getPublic(4);
        setItems(data.items || []);
        setCovers(data.covers || {});
      } catch { setItems([]); }
      setLoading(false);
    })();
  }, []);

  return (
    <section className="public-news section" id="berita">
      <div className="container">
        <div className="public-news-heading">
          <div>
            <div className="eyebrow"><span /> Publikasi terbaru</div>
            <h2>Berita yang <em>menggerakkan</em> ekosistem.</h2>
          </div>
          <p>Ikuti perkembangan penelitian, pengabdian, inovasi, dan kolaborasi industri dari KK Insight Telkom University Jakarta.</p>
        </div>
        {loading ? <div className="public-news-empty"><LoaderCircle className="spin" size={22} /> Memuat berita terbaru...</div> : items.length === 0 ? (
          <div className="public-news-empty"><Newspaper size={24} /><strong>Berita segera hadir</strong><span>Publikasi terbaru akan tampil setelah disetujui oleh pengelola.</span></div>
        ) : (
          <div className="public-news-grid">
            {items.map((item, index) => (
              <button className={`public-news-card ${index === 0 ? 'featured' : ''}`} key={item.id} onClick={() => onOpenNews(item.id)}>
                <div className="public-news-cover">
                  {covers[item.id] ? <img src={covers[item.id]} alt={item.title} loading="lazy" /> : <div className="public-news-placeholder"><Newspaper size={30} /></div>}
                  <span className="public-news-arrow"><ArrowUpRight size={17} /></span>
                </div>
                <div className="public-news-body">
                  <div className="public-news-meta"><span>{categoryLabels[item.category]}</span><span><CalendarDays size={13} /> {formatDate(item.created_at)}</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <span className="public-news-read">Baca selengkapnya <ArrowUpRight size={14} /></span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
