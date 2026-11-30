
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School } from './entities/school.entity.js';

@Injectable()
export class SchoolsService {
  constructor(
    @InjectRepository(School)
    private readonly schoolsRepository: Repository<School>,
  ) {}

  async findById(id: string): Promise<School | null> {
    return this.schoolsRepository.findOneBy({ id });
  }

  async findBySlug(slug: string): Promise<School | null> {
    return this.schoolsRepository.findOneBy({ slug });
  }
}
