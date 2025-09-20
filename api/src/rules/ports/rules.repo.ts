import { CreateRuleDto, UpdateRuleDto, Rule as RuleDTO } from '../types';
export interface IRulesRepo {
  findAll(): Promise<RuleDTO[]>;
  create(dto: CreateRuleDto): Promise<RuleDTO>;
  update(id: number, dto: UpdateRuleDto): Promise<RuleDTO>;
  remove(id: number): Promise<void>;
}
export const RULES_REPO = Symbol('RULES_REPO');
