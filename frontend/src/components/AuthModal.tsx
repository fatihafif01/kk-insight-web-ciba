'use client';

import { ArrowRight, X } from 'lucide-react';
import { roleLabels } from '@/services/content';
import type { Role } from '@/types';

type AuthModalProps = {
  authMode: 'signin' | 'signup';
  setAuthMode: (value: 'signin' | 'signup') => void;
  selectedRole: Role | '';
  authError: string;
  authMessage: string;
  authLoading: boolean;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

export function AuthModal({ authMode, setAuthMode, selectedRole, authError, authMessage, authLoading, onClose, onSubmit }: AuthModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="auth-modal role-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Tutup"><X size={18} /></button>
        <div className="eyebrow"><span /> {selectedRole ? roleLabels[selectedRole] : 'Portal KK Insight'}</div>
        <h2>{authMode === 'signin' ? 'Masuk ke portal' : 'Buat akun portal'}</h2>
        <p className="modal-intro">{authMode === 'signin' ? 'Gunakan email terdaftar untuk membuka ruang kerja Anda.' : `Buat akun sebagai ${selectedRole ? roleLabels[selectedRole] : 'pengguna'} dan mulai berkolaborasi.`}</p>
        <form onSubmit={onSubmit} className="auth-form">
          {authMode === 'signup' && <label>Nama lengkap<input name="fullName" required placeholder="Nama lengkap" /></label>}
          <label>Email<input name="email" type="email" required placeholder="nama@institusi.ac.id" /></label>
          <label>Kata sandi<input name="password" type="password" required minLength={6} placeholder="Minimal 6 karakter" /></label>
          {authError && <p className="form-error">{authError}</p>}
          {authMessage && <p className="form-success">{authMessage}</p>}
          <button className="button button-primary modal-submit" disabled={authLoading}>
            {authLoading ? 'Memproses...' : authMode === 'signin' ? 'Masuk ke portal' : 'Buat akun'} <ArrowRight size={16} />
          </button>
        </form>
        <button className="auth-switch" onClick={() => { setAuthMode(authMode === 'signin' ? 'signup' : 'signin'); }}>
          {authMode === 'signin' ? 'Belum punya akun? Buat akun' : 'Sudah punya akun? Masuk'}
        </button>
      </div>
    </div>
  );
}
