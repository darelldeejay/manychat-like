import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRuleDto, UpdateRuleDto, Rule as RuleDTO } from './types';
import { IRulesRepo, RULES_REPO } from './ports/rules.repo';

@Injectable()
export class RulesService {
  constructor(@Inject(RULES_REPO) private readonly repo: IRulesRepo) {}

  findAll(): Promise<RuleDTO[]> {
    return this.repo.findAll();
  }

  create(dto: CreateRuleDto): Promise<RuleDTO> {
    return this.repo.create(dto);
  }

  update(id: number, dto: UpdateRuleDto): Promise<RuleDTO> {
    return this.repo.update(id, dto).catch(() => { throw new NotFoundException('Rule not found'); });
  }

  remove(id: number): Promise<void> {
    return this.repo.remove(id).catch(() => { throw new NotFoundException('Rule not found'); });
  }
}
