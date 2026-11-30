
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SchoolsModule } from './modules/schools/schools.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: config.getOrThrow<string>('DATABASE_URL'),
        ssl: true,
        autoLoadEntities: true,
        synchronize: false,
        logging: config.get('NODE_ENV') === 'development'
          ? ['error', 'warn']
          : ['error'],
        retryAttempts: 3,
        retryDelay: 3000,
        extra: {
          max: 5,
          connectionTimeoutMillis: 10000,
        },
      }),
    }),

    SchoolsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
