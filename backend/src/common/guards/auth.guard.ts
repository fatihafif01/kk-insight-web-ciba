import { Injectable, CanActivate, ExecutionContext, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';

export type AuthUser = {
  id: string;
  email: string;
  role: string;
  approval_status: string;
  research_group_id: string | null;
  lab_id: string | null;
  full_name: string;
};

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private supabase: SupabaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing access token');
    }
    const token = authHeader.replace('Bearer ', '');

    const { data: userData, error } = await this.supabase.supabase.auth.getUser(token);
    if (error || !userData.user) {
      throw new UnauthorizedException('Invalid or expired token');
    }

    const { data: profile } = await this.supabase.supabase
      .from('profiles')
      .select('role, approval_status, research_group_id, lab_id, full_name')
      .eq('user_id', userData.user.id)
      .maybeSingle();

    request.user = {
      id: userData.user.id,
      email: userData.user.email || '',
      role: profile?.role || '',
      approval_status: profile?.approval_status || 'pending',
      research_group_id: profile?.research_group_id || null,
      lab_id: profile?.lab_id || null,
      full_name: profile?.full_name || userData.user.user_metadata?.full_name || '',
    } as AuthUser;

    return true;
  }
}
