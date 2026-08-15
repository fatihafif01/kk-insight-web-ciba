import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class AuthService {
  constructor(private supabase: SupabaseService) {}

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.supabase.auth.signInWithPassword({ email, password });
    if (error) throw new UnauthorizedException('Email atau kata sandi belum dapat diproses.');

    const { data: profile } = await this.supabase.supabase
      .from('profiles')
      .select('role, approval_status, research_group_id, lab_id, full_name')
      .eq('user_id', data.user!.id)
      .maybeSingle();

    return {
      session: data.session,
      user: {
        id: data.user!.id,
        email: data.user!.email,
        role: profile?.role || '',
        approval_status: profile?.approval_status || 'pending',
        full_name: profile?.full_name || data.user!.user_metadata?.full_name || '',
        research_group_id: profile?.research_group_id || null,
        lab_id: profile?.lab_id || null,
      },
    };
  }

  async signUp(email: string, password: string, fullName: string, role: string) {
    const { data, error } = await this.supabase.supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, role } },
    });
    if (error) throw new UnauthorizedException('Pendaftaran belum dapat diproses. Periksa kembali data Anda.');

    return {
      user: data.user ? {
        id: data.user.id,
        email: data.user.email,
      } : null,
      session: data.session,
      message: data.session
        ? 'Akun berhasil dibuat dan sedang menunggu persetujuan KK Insight.'
        : 'Akun berhasil dibuat. Silakan masuk setelah proses verifikasi akun selesai.',
    };
  }

  async signOut(accessToken: string) {
    if (!accessToken) return { success: true };
    const client = this.supabase.createClientWithToken(accessToken);
    await client.auth.signOut();
    return { success: true };
  }

  async getMe(accessToken: string) {
    const { data: userData, error } = await this.supabase.supabase.auth.getUser(accessToken);
    if (error || !userData.user) throw new UnauthorizedException('Invalid or expired token');

    const { data: profile } = await this.supabase.supabase
      .from('profiles')
      .select('role, approval_status, research_group_id, lab_id, full_name')
      .eq('user_id', userData.user.id)
      .maybeSingle();

    return {
      id: userData.user.id,
      email: userData.user.email,
      role: profile?.role || '',
      approval_status: profile?.approval_status || 'pending',
      full_name: profile?.full_name || userData.user.user_metadata?.full_name || '',
      research_group_id: profile?.research_group_id || null,
      lab_id: profile?.lab_id || null,
    };
  }
}
