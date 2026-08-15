import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

export function RequireRoles(...roles: string[]) {
  return SetMetadata(ROLES_KEY, roles);
}
