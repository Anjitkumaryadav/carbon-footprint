import { Controller, Post, Get, Delete, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { ActivitiesService } from './activities.service';
import { CreateActivityDto } from './dto/create-activity.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/activities')
export class ActivitiesController {
    constructor(private readonly activitiesService: ActivitiesService) { }

    @Post()
    create(@Request() req: any, @Body() createActivityDto: CreateActivityDto) {
        return this.activitiesService.create(req.user.userId, createActivityDto);
    }

    @Get()
    findAll(
        @Request() req: any,
        @Query('limit') limit: string,
        @Query('page') page: string
    ) {
        return this.activitiesService.findAllByUser(
            req.user.userId,
            limit ? parseInt(limit, 10) : 20,
            page ? parseInt(page, 10) : 1
        );
    }

    @Delete(':id')
    delete(@Request() req: any, @Param('id') activityId: string) {
        return this.activitiesService.delete(req.user.userId, activityId);
    }
}
