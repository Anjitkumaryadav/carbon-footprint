import { Controller, Get, UseGuards } from '@nestjs/common';
import { SuggestionsService } from './suggestions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/v1/suggestions')
export class SuggestionsController {
    constructor(private readonly suggestionsService: SuggestionsService) { }

    // Intentionally blank. Suggestions are currently generated strictly via the Analytics Dashboard DTO
    // But having the controller here allows future endpoints like: GET /suggestions/all
}
