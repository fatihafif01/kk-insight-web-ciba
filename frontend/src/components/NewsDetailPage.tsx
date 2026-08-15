'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, ChevronRight, LoaderCircle, Newspaper } from 'lucide-react';
import { api } from '@/services/api';

type NewsCategory = 'penelitian' | 'abdimas' | 'inovasi' | 'mitra_industri';
type NewsItem = {
  id: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  body: string;
  cover_image_path: string | null;
  status: string;
  created_at: string;
};

const categoryLabels: Record<NewsCategory, string> = {
  penelitian: 'Penelitian',
  abdimas: 'Abdimas',
  inovasi: 'Inovasi',
  mitra_industri: 'Mitra Industri',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function NewsDetailPage({ newsId, onBack, onOpenNews }: { newsId: string; onBack: () => void; onOpenNews?: (id: string) => void }) {
  const [item, setItem] = useState<NewsItem | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState<Partial<NewsItem>[]>([]);
  const [relatedCovers, setRelatedCovers] = useState<Record<string, string>>({});

  useEffect(() => {
    void (async () => {
      setLoading(true);
      try {
        const data = await api.news.getPublicById(newsId);
        setItem(data.item);
        setCoverUrl(data.coverUrl);
        setRelated(data.related || []);
        setRelatedCovers(data.relatedCovers || {});
      } catch { setItem(null); }
      setLoading(false);
    })();
  }, [newsId]);

  if (loading) return <div className="news-detail-page"><div className="container news-detail-loading"><LoaderCircle className="spin" size={28} /></div></div>;
  if (!item) return <div className="news-detail-page"><div className="container"><button className="lab-back" onClick={onBack}><ArrowLeft size={17} /> Kembali</button><p className="news-detail-notfound">Berita tidak ditemukan.</p></div></div>;

  return (
    <main className="news-detail-page">
      <div className="news-detail-hero" style={{ background: '#1a0f12' }}>
        {coverUrl && <img src={coverUrl} alt={item.title} className="news-detail-hero-img" />}
        <div className="news-detail-hero-overlay" />
        <div className="container news-detail-hero-content">
          <button className="lab-back" onClick={onBack}><ArrowLeft size={17} /> Kembali</button>
          <div className="news-detail-breadcrumb"><span>KK Insight</span><ChevronRight size={13} /><span>Berita</span><ChevronRight size={13} /><strong>{categoryLabels[item.category]}</strong></div>
          <span className="news-detail-category-badge">{categoryLabels[item.category]}</span>
          <h1>{item.title}</h1>
          <div className="news-detail-meta"><CalendarDays size={15} /> {formatDate(item.created_at)}</div>
        </div>
      </div>
      <div className="container news-detail-body-wrap">
        <article className="news-detail-article">
          <p className="news-detail-excerpt">{item.excerpt}</p>
          <div className="news-detail-body">{item.body.split('\n').map((para, i) => para.trim() ? <p key={i}>{para}</p> : null)}</div>
        </article>
        <aside className="news-detail-sidebar">
          <div className="news-detail-sidebar-head"><Newspaper size={18} /><span>Berita lainnya</span></div>
          {related.length === 0 ? <p className="news-detail-sidebar-empty">Belum ada berita lain.</p> : related.map((r) => {
            const rid = r.id ?? '';
            const rTitle = r.title ?? '';
            const rCategory = (r.category ?? 'penelitian') as NewsCategory;
            const rCreatedAt = r.created_at ?? '';
            return (
            <button className="news-detail-related-card" key={rid} onClick={() => onOpenNews && rid ? onOpenNews(rid) : onBack()}>
              {relatedCovers[rid] && <img src={relatedCovers[rid]} alt={rTitle} loading="lazy" />}
              <div>
                <span>{categoryLabels[rCategory]}</span>
                <strong>{rTitle}</strong>
                <small>{formatDate(rCreatedAt)}</small>
              </div>
            </button>
            );
          })}
        </aside>
      </div>
    </main>
  );
}
