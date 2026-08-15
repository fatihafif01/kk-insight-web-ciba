import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import type { AuthUser } from '../common/guards/auth.guard';

@Injectable()
export class StorageService {
  constructor(private supabase: SupabaseService) {}

  async uploadCover(file: Express.Multer.File, user: AuthUser) {
    const extension = file.originalname.split('.').pop()?.toLowerCase() || 'jpg';
    const path = `${user.id}/${crypto.randomUUID()}.${extension}`;
    const { error } = await this.supabase.supabase.storage
      .from('news-covers')
      .upload(path, file.buffer, { contentType: file.mimetype, upsert: false });
    if (error) throw new Error('Foto belum dapat diunggah.');
    return { path };
  }
}
