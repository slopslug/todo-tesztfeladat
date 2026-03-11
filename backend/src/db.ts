import { drizzle } from 'drizzle-orm/mysql2'
import { mysqlTable, varchar, int, datetime, text, date } from 'drizzle-orm/mysql-core'
import mysql from 'mysql2/promise'

export const dbConfig = {
    database: 'todomanyasz',
    host: 'localhost',
    user: 'root',
    port: 3307,
    supportBigNumbers: true,
}

const client = mysql.createPool(dbConfig)

export const db = drizzle({client})

export const Users = mysqlTable('users', {
    id: int('id').primaryKey().autoincrement(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    created: datetime('createdAt').notNull().default(new Date(Date.now())),
})

export const Events = mysqlTable('events', {
    id: int('id').primaryKey().autoincrement(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    date: datetime('date').notNull(),
    user: int('user').notNull().references(() => Users.id),
})