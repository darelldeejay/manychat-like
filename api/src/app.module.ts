import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { InfraModule } from './infra/infra.module';
import { HealthModule } from './health/health.module';
import { StatusModule } from './status/status.module';
import { AuthModule } from './auth/auth.module';
import { WebhooksModule } from './webhooks/webhooks.module';
import { RulesModule } from './rules/rules.module';
import { MigrationsModule } from './migrations/migrations.module';
import { TemplatesModule } from './templates/templates.module';
import { InstagramModule } from './instagram/instagram.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    InfraModule,
    MigrationsModule,
    HealthModule,
    StatusModule,
    AuthModule,
    WebhooksModule,
    RulesModule,
    TemplatesModule,
    InstagramModule,
  ],
})
export class AppModule {}
