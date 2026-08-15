import { Module } from '@nestjs/common';
import { SupabaseModule } from './supabase/supabase.module';
import { AuthModule } from './auth/auth.module';
import { ProfilesModule } from './profiles/profiles.module';
import { NewsModule } from './news/news.module';
import { PublicationsModule } from './publications/publications.module';
import { StorageModule } from './storage/storage.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    SupabaseModule,
    AuthModule,
    ProfilesModule,
    NewsModule,
    PublicationsModule,
    StorageModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
