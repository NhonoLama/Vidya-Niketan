import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SchoolsService } from './schools.service.js';
import { SchoolsController } from './schools.controller.js';
import { School } from './entities/school.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([School])],
  providers: [SchoolsService],
  controllers: [SchoolsController]
})
export class SchoolsModule {}
