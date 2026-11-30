
import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DataSource } from 'typeorm';

import { School } from '../modules/schools/entities/school.entity.js';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not configured');
}

const certificatePath = resolve(
  process.cwd(),
  'certs',
  'prod-ca-2021.crt',
);

const ca = readFileSync(certificatePath, 'utf8');

export default new DataSource({
  type: 'postgres',

  url: databaseUrl,

  ssl: {
    ca,
    rejectUnauthorized: true,
  },

  entities: [School],

  migrations: [
    'src/database/migrations/*.ts',
  ],

  synchronize: false,
  migrationsRun: false,
  logging: ['error', 'warn'],
});
