import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import type { AuthUser } from '../common/guards/auth.guard';

@Injectable()
export class ProfilesService {
  constructor(private supabase: SupabaseService) {}

  async getPendingAccounts() {
    const { data, error } = await this.supabase.supabase
      .from('profiles')
      .select('id, full_name, role, approval_status, created_at')
      .eq('approval_status', 'pending')
      .order('created_at', { ascending: true });
    if (error) throw new Error('Daftar akun belum dapat dimuat.');
    return data;
  }

  async approveProfile(profileId: string, approved: boolean, actor: AuthUser) {
    if (actor.role !== 'kk_insight' || actor.approval_status !== 'approved') {
      throw new ForbiddenException('Not authorized');
    }
    const { data, error } = await this.supabase.supabase
      .rpc('fn_approve_profile', { p_profile_id: profileId, p_approved: approved } as any);
    if (error) throw new ForbiddenException('Status akun belum dapat diperbarui.');
    if (!data) throw new NotFoundException('Profile not found or already processed');
    return data;
  }

  async updateProfile(fullName: string, user: AuthUser) {
    const { data, error } = await this.supabase.supabase
      .from('profiles')
      .update({ full_name: fullName } as any)
      .eq('user_id', user.id)
      .select('id, full_name, role, approval_status, research_group_id, lab_id')
      .maybeSingle();
    if (error) throw new Error('Profil belum dapat diperbarui.');
    return data;
  }

  async getResearchGroups() {
    const { data, error } = await this.supabase.supabase
      .from('research_groups')
      .select('id, name, code')
      .order('name');
    if (error) throw new Error('Data kelompok keahlian belum dapat dimuat.');
    return data;
  }

  async getLabs() {
    const { data, error } = await this.supabase.supabase
      .from('labs')
      .select('id, name, research_group_id')
      .order('name');
    if (error) throw new Error('Data lab belum dapat dimuat.');
    return data;
  }
}
