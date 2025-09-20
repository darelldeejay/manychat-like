import { IsArray, IsBoolean, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export type RuleAction =
  | { type: 'reply_template'; template?: string; templateId?: number }
  | { type: 'tag'; value: string };

export class CreateRuleDto {
  @IsString() @IsNotEmpty()
  name!: string;

  @IsString() @IsIn(['keyword', 'comment_to_dm', 'mention'])
  triggerType!: 'keyword' | 'comment_to_dm' | 'mention';

  @IsString() @IsNotEmpty()
  triggerValue!: string;

  @IsArray() @IsOptional()
  actions?: RuleAction[];

  @IsBoolean() @IsOptional()
  enabled?: boolean;

  @IsInt() @Min(0) @IsOptional()
  priority?: number;
}

export class UpdateRuleDto {
  @IsString() @IsOptional()
  name?: string;

  @IsString() @IsIn(['keyword', 'comment_to_dm', 'mention']) @IsOptional()
  triggerType?: 'keyword' | 'comment_to_dm' | 'mention';

  @IsString() @IsOptional()
  triggerValue?: string;

  @IsArray() @IsOptional()
  actions?: RuleAction[];

  @IsBoolean() @IsOptional()
  enabled?: boolean;

  @IsInt() @Min(0) @IsOptional()
  priority?: number;
}

export type Rule = {
  id: number;
  name: string;
  triggerType: 'keyword' | 'comment_to_dm' | 'mention';
  triggerValue: string;
  actions: RuleAction[];
  enabled: boolean;
  priority: number;
  createdAt: string;
  updatedAt: string;
};
