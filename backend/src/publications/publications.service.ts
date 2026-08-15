import { Injectable, ForbiddenException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import type { AuthUser } from '../common/guards/auth.guard';

@Injectable()
export class PublicationsService {
  constructor(private supabase: SupabaseService) {}

  async getPublications() {
    const { data, error } = await this.supabase.supabase
      .from('publications')
      .select('id, title, authors, external_authors, journal_or_proceeding, publication_type, article_url, loa_url, year')
      .order('year', { ascending: false })
      .order('created_at', { ascending: false });
    if (error) throw new Error('Data publikasi belum dapat dimuat.');
    return data;
  }

  async createPublication(payload: Record<string, unknown>, user: AuthUser) {
    if (user.role !== 'kk_insight') {
      throw new ForbiddenException('Hanya akun KK Insight yang dapat mengirim publikasi.');
    }
    const { data, error } = await this.supabase.supabase
      .from('publications')
      .insert(payload as any)
      .select()
      .maybeSingle();
    if (error) throw new Error('Publikasi belum tersimpan.');
    return data;
  }

  async bulkCreatePublications(rows: Record<string, unknown>[], user: AuthUser) {
    if (user.role !== 'kk_insight') {
      throw new ForbiddenException('Hanya akun KK Insight yang dapat mengunggah publikasi.');
    }
    const { data, error } = await this.supabase.supabase
      .from('publications')
      .insert(rows as any);
    if (error) throw new Error('Data dari file Excel belum dapat disimpan.');
    return { count: rows.length };
  }

  async deletePublication(id: string, user: AuthUser) {
    if (user.role !== 'kk_insight') {
      throw new ForbiddenException('Hanya akun KK Insight yang dapat menghapus publikasi.');
    }
    const { error } = await this.supabase.supabase
      .from('publications')
      .delete()
      .eq('id', id);
    if (error) throw new Error('Publikasi tidak dapat dihapus.');
    return { success: true };
  }

  async getRecent(limit = 5) {
    const { data, error } = await this.supabase.supabase
      .from('publications')
      .select('id, title, authors, external_authors, journal_or_proceeding, publication_type, article_url, loa_url, year')
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw new Error('Data publikasi belum dapat dimuat.');
    return data;
  }
}
