import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTemplateDto {
  @IsString() @IsNotEmpty()
  name!: string;

  @IsString() @IsNotEmpty()
  content!: string;
}

export class UpdateTemplateDto {
  @IsString() @IsOptional()
  name?: string;

  @IsString() @IsOptional()
  content?: string;
}

export type TemplateDTO = {
  id: number;
  name: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};
