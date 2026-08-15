import { Controller, Get, Post, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { RequireRoles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { UseGuards as UseGuardsFn } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthUser } from '../common/guards/auth.guard';

class ApproveDto { approved: boolean; }
class UpdateProfileDto { full_name: string; }

@Controller('profiles')
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}

  @Get('pending')
  @UseGuardsFn(AuthGuard, new RolesGuard(['kk_insight']))
  async getPending() {
    return this.profilesService.getPendingAccounts();
  }

  @Post(':id/approve')
  @UseGuardsFn(AuthGuard, new RolesGuard(['kk_insight']))
  async approve(@Param('id') id: string, @Body() dto: ApproveDto, @CurrentUser() user: AuthUser) {
    return this.profilesService.approveProfile(id, dto.approved, user);
  }

  @Put('me')
  @UseGuardsFn(AuthGuard)
  async updateMe(@Body() dto: UpdateProfileDto, @CurrentUser() user: AuthUser) {
    return this.profilesService.updateProfile(dto.full_name, user);
  }

  @Get('research-groups')
  @UseGuardsFn(AuthGuard)
  async getGroups() {
    return this.profilesService.getResearchGroups();
  }

  @Get('labs')
  @UseGuardsFn(AuthGuard)
  async getLabs() {
    return this.profilesService.getLabs();
  }
}
