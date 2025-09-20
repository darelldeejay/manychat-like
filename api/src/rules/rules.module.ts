import { Module } from '@nestjs/common';
import { RulesController } from './rules.controller';
import { RulesExpandedController } from './rules.expand.controller'; // si no creaste este, borra esta línea y quítalo de controllers
import { RulesService } from './rules.service';

import { RULES_REPO } from './ports/rules.repo';
import { PgRulesRepo } from './repos/pg.repo';

@Module({
  controllers: [
    RulesController,
    RulesExpandedController, // <-- quita esta línea si no tienes rules.expand.controller.ts
  ],
  providers: [
    PgRulesRepo,
    { provide: RULES_REPO, useExisting: PgRulesRepo },
    RulesService,
  ],
  exports: [RulesService],
})
export class RulesModule {}
