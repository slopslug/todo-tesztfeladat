import { defineConfig } from 'drizzle-kit';
import { dbConfig } from './src/db';

export default defineConfig({
    schema: './src/db.ts',
    out: './drizzle',
    dialect: 'mysql',
    dbCredentials: dbConfig
})