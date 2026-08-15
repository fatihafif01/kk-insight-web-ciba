import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

type Crumb = { label: string; path?: string };
type PageHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  crumbs?: Crumb[];
};

export function PageHeader({ eyebrow, title, description, crumbs }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="container">
        {crumbs && crumbs.length > 0 && (
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            {crumbs.map((crumb) => (
              <span key={crumb.label} className="page-breadcrumb-item">
                <ChevronRight size={13} />
                {crumb.path ? <Link href={crumb.path}>{crumb.label}</Link> : <strong>{crumb.label}</strong>}
              </span>
            ))}
          </nav>
        )}
        <div className="eyebrow"><span /> {eyebrow}</div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </header>
  );
}
