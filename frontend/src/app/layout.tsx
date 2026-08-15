import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'KK Insight — Telkom University Jakarta',
  description: 'Ekosistem kolaboratif riset, inovasi, dan pengabdian masyarakat KK Insight, Telkom University Jakarta.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
