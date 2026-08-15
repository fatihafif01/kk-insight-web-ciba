import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import type { AuthUser } from '../common/guards/auth.guard';

@Injectable()
export class NewsService {
  constructor(private supabase: SupabaseService) {}

  async getPublicNews(limit = 4) {
    const { data, error } = await this.supabase.supabase
      .from('news')
      .select('id, category, title, excerpt, cover_image_path, created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw new Error('Berita belum dapat dimuat.');
    return data;
  }

  async getPublicNewsById(id: string) {
    const { data, error } = await this.supabase.supabase
      .from('news')
      .select('id, category, title, excerpt, body, cover_image_path, status, created_at')
      .eq('id', id)
      .maybeSingle();
    if (error) throw new Error('Berita belum dapat dimuat.');
    return data;
  }

  async getRelatedNews(id: string, limit = 4) {
    const { data, error } = await this.supabase.supabase
      .from('news')
      .select('id, category, title, excerpt, cover_image_path, created_at')
      .eq('status', 'approved')
      .neq('id', id)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw new Error('Berita terkait belum dapat dimuat.');
    return data;
  }

  async getSignedCoverUrl(path: string): Promise<string | null> {
    const { data } = await this.supabase.supabase.storage
      .from('news-covers')
      .createSignedUrl(path, 3600);
    return data?.signedUrl || null;
  }

  async getSignedCoverUrls(items: { id: string; cover_image_path: string | null }[]): Promise<Record<string, string>> {
    const result: Record<string, string> = {};
    await Promise.all(
      items.filter((i) => i.cover_image_path).map(async (item) => {
        const url = await this.getSignedCoverUrl(item.cover_image_path!);
        if (url) result[item.id] = url;
      }),
    );
    return result;
  }

  async getAllNews(user: AuthUser) {
    const { data, error } = await this.supabase.supabase
      .from('news')
      .select('id, category, title, excerpt, body, cover_image_path, research_group_id, lab_id, status, rejection_note, created_at')
      .order('created_at', { ascending: false });
    if (error) throw new Error('Berita belum dapat dimuat.');
    return data;
  }

  async createNews(payload: Record<string, unknown>, user: AuthUser) {
    const insertData = {
      ...payload,
      status: 'draft',
    };
    const { data, error } = await this.supabase.supabase
      .from('news')
      .insert(insertData as any)
      .select()
      .maybeSingle();
    if (error) throw new Error('Berita belum dapat disimpan.');
    return data;
  }

  async updateNews(id: string, payload: Record<string, unknown>, user: AuthUser) {
    const { data, error } = await this.supabase.supabase
      .from('news')
      .update(payload as any)
      .eq('id', id)
      .select()
      .maybeSingle();
    if (error) throw new Error('Berita belum dapat diperbarui.');
    return data;
  }

  async deleteNews(id: string, user: AuthUser) {
    const { error } = await this.supabase.supabase
      .from('news')
      .delete()
      .eq('id', id);
    if (error) throw new Error('Berita belum dapat dihapus.');
    return { success: true };
  }

  async submitForApproval(id: string, user: AuthUser) {
    const { data, error } = await this.supabase.supabase
      .from('news')
      .update({ status: 'pending' } as any)
      .eq('id', id)
      .select()
      .maybeSingle();
    if (error) throw new Error('Berita belum dapat diajukan.');
    return data;
  }

  async approveNews(id: string, approved: boolean, rejectionNote: string | null, user: AuthUser) {
    if (user.role !== 'kk_insight' && user.role !== 'sub_kk') {
      throw new ForbiddenException('Not authorized to approve news');
    }
    const { data, error } = await this.supabase.supabase
      .rpc('fn_approve_news', {
        p_news_id: id,
        p_approved: approved,
        p_rejection_note: approved ? null : (rejectionNote || 'Mohon lengkapi materi berita sebelum diajukan kembali.'),
      } as any);
    if (error) throw new ForbiddenException('Persetujuan belum dapat diproses.');
    return data;
  }
}
