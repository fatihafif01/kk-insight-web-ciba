'use client';

import { ArrowRight, ChevronRight, X } from 'lucide-react';
import { roles } from '@/services/content';
import type { Role } from '@/types';

type RoleModalProps = {
  selectedRole: Role | '';
  setSelectedRole: (value: Role | '') => void;
  onClose: () => void;
  onContinue: () => void;
};

export function RoleModal({ selectedRole, setSelectedRole, onClose, onContinue }: RoleModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="role-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Tutup"><X size={18} /></button>
        <div className="eyebrow"><span /> Portal KK Insight</div>
        <h2>Pilih akses Anda</h2>
        <p className="modal-intro">Pilih ruang kerja sesuai tanggung jawab Anda di dalam ekosistem KK Insight.</p>
        <div className="role-list">
          {roles.map((role) => {
            const Icon = role.icon;
            const value: Role = role.title === 'KK Insight' ? 'kk_insight' : role.title === 'Sub KK' ? 'sub_kk' : role.title === 'PPM' ? 'ppm' : 'kepala_lab';
            return (
              <button
                className={selectedRole === value ? 'role-card active' : 'role-card'}
                key={role.title}
                onClick={() => setSelectedRole(value)}
              >
                <span className="role-icon"><Icon size={19} /></span>
                <span><strong>{role.title}</strong><small>{role.subtitle}</small><em>{role.copy}</em></span>
                <ChevronRight size={17} />
              </button>
            );
          })}
        </div>
        <button className="button button-primary modal-submit" disabled={!selectedRole} onClick={onContinue}>Lanjutkan ke akses <ArrowRight size={16} /></button>
        <small className="modal-note">Akun baru akan menunggu persetujuan administrator.</small>
      </div>
    </div>
  );
}
