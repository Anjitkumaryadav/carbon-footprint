import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SuggestionsService } from './suggestions.service';
import { SuggestionsController } from './suggestions.controller';
import { SuggestionRule, SuggestionRuleSchema } from './schemas/suggestion-rule.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: SuggestionRule.name, schema: SuggestionRuleSchema }])
  ],
  controllers: [SuggestionsController],
  providers: [SuggestionsService],
  exports: [SuggestionsService] // Exporting for use in Analytics
})
export class SuggestionsModule { }
