import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { NewsService } from './news.service';
import { AuthGuard } from '../common/guards/auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthUser } from '../common/guards/auth.guard';

class CreateNewsDto {
  category: string;
  title: string;
  excerpt: string;
  body: string;
  cover_image_path: string | null;
  research_group_id: string | null;
  lab_id: string | null;
}

class UpdateNewsDto extends CreateNewsDto {}

class ApproveNewsDto {
  approved: boolean;
  rejection_note?: string | null;
}

@Controller('news')
export class NewsController {
  constructor(private newsService: NewsService) {}

  @Get('public')
  async getPublicNews(@Query('limit') limit?: string) {
    const items = await this.newsService.getPublicNews(limit ? Number(limit) : 4);
    const covers = await this.newsService.getSignedCoverUrls(items);
    return { items, covers };
  }

  @Get('public/:id')
  async getPublicNewsById(@Param('id') id: string) {
    const item = await this.newsService.getPublicNewsById(id);
    if (!item || item.status !== 'approved') return { item: null };
    let coverUrl: string | null = null;
    if (item.cover_image_path) coverUrl = await this.newsService.getSignedCoverUrl(item.cover_image_path);
    const related = await this.newsService.getRelatedNews(id);
    const relatedCovers = await this.newsService.getSignedCoverUrls(related);
    return { item, coverUrl, related, relatedCovers };
  }

  @Get()
  @UseGuards(AuthGuard)
  async getAllNews(@CurrentUser() user: AuthUser) {
    const items = await this.newsService.getAllNews(user);
    const covers = await this.newsService.getSignedCoverUrls(items);
    return { items, covers };
  }

  @Post()
  @UseGuards(AuthGuard)
  async createNews(@Body() dto: CreateNewsDto, @CurrentUser() user: AuthUser) {
    return this.newsService.createNews(dto as unknown as Record<string, unknown>, user);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  async updateNews(@Param('id') id: string, @Body() dto: UpdateNewsDto, @CurrentUser() user: AuthUser) {
    return this.newsService.updateNews(id, dto as unknown as Record<string, unknown>, user);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async deleteNews(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.newsService.deleteNews(id, user);
  }

  @Post(':id/submit')
  @UseGuards(AuthGuard)
  async submitForApproval(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.newsService.submitForApproval(id, user);
  }

  @Post(':id/approve')
  @UseGuards(AuthGuard)
  async approveNews(@Param('id') id: string, @Body() dto: ApproveNewsDto, @CurrentUser() user: AuthUser) {
    return this.newsService.approveNews(id, dto.approved, dto.rejection_note || null, user);
  }
}
