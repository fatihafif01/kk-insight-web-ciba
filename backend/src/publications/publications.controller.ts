import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { PublicationsService } from './publications.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthUser } from '../common/guards/auth.guard';

class CreatePublicationDto {
  title: string;
  authors: string;
  external_authors: string;
  journal_or_proceeding: string;
  publication_type: string;
  article_url: string;
  loa_url: string;
  year: string;
}

class BulkCreateDto {
  rows: Record<string, unknown>[];
}

@Controller('publications')
export class PublicationsController {
  constructor(private publicationsService: PublicationsService) {}

  @Get()
  async getPublications() {
    return this.publicationsService.getPublications();
  }

  @Get('recent')
  @UseGuards(AuthGuard)
  async getRecent() {
    return this.publicationsService.getRecent();
  }

  @Post()
  @UseGuards(AuthGuard)
  async create(@Body() dto: CreatePublicationDto, @CurrentUser() user: AuthUser) {
    const payload = {
      ...dto,
      external_authors: dto.external_authors || null,
      article_url: dto.article_url || null,
      loa_url: dto.loa_url || null,
      year: Number(dto.year),
    };
    return this.publicationsService.createPublication(payload, user);
  }

  @Post('bulk')
  @UseGuards(AuthGuard)
  async bulkCreate(@Body() dto: BulkCreateDto, @CurrentUser() user: AuthUser) {
    return this.publicationsService.bulkCreatePublications(dto.rows, user);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async delete(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.publicationsService.deletePublication(id, user);
  }
}
