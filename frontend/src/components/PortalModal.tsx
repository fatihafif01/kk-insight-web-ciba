'use client';

import { ArrowRight, CheckCircle2, LogOut, Plus, X } from 'lucide-react';
import { KKInsightLogo } from '@/components/Logo';
import type { Role, RoleInfo } from '@/types';
import { NewsManager } from '@/components/NewsManager';
import { AccountManager } from '@/components/AccountManager';
import { PublicationManager } from '@/components/PublicationManager';

type PortalModalProps = {
  userEmail: string;
  selectedRoleInfo: RoleInfo;
  role: Role;
  onOpenNews: (id: string) => void;
  onClose: () => void;
  onSignOut: () => void;
};

export function PortalModal({ userEmail, selectedRoleInfo, role, onOpenNews, onClose, onSignOut }: PortalModalProps) {
  return (
    <div className="modal-backdrop portal-backdrop" onClick={onClose}>
      <div className="portal-modal" onClick={(event) => event.stopPropagation()}>
        <div className="portal-head">
          <div>
            <div className="eyebrow"><span /> Portal internal</div>
            <h2>{selectedRoleInfo.dashboard}</h2>
            <p>{userEmail}</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Tutup"><X size={18} /></button>
        </div>
        <div className="portal-role">
          <span className="role-icon"><KKInsightLogo size={22} /></span>
          <div><strong>{selectedRoleInfo.title}</strong><small>{selectedRoleInfo.subtitle}</small></div>
          <CheckCircle2 size={18} />
        </div>
        <div className="portal-stats">
          <div><span>Aktif</span><strong>08</strong><small>Proyek berjalan</small></div>
          <div><span>Luaran</span><strong>24</strong><small>Publikasi &amp; karya</small></div>
          <div><span>Tim</span><strong>16</strong><small>Anggota terhubung</small></div>
        </div>
        {role === 'kk_insight' && <AccountManager />}
        {role === 'kk_insight' && <PublicationManager />}
        <NewsManager role={role} onOpenNews={onOpenNews} />
        <div className="portal-actions">
          <h3>Akses cepat</h3>
          {selectedRoleInfo.permissions.map((permission) => (
            <button key={permission}><span>{permission}</span><ArrowRight size={16} /></button>
          ))}
        </div>
        <div className="portal-footer">
          <button className="button button-primary"><Plus size={16} /> Buat aktivitas baru</button>
          <button className="signout" onClick={onSignOut}><LogOut size={16} /> Keluar</button>
        </div>
      </div>
    </div>
  );
}
