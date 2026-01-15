import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core';
import { userSchema } from "./user"
import generateSchemaTypes from 'src/lib/generate-schema-types';

export const taskSchema = pgTable('tasks', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description'),
  userId: uuid('user_id').references(() => userSchema.id),
  frequency: text('frequency').notNull(),
})

export const taskProgressSchema = pgTable('task_progress', {
  id: uuid('id').primaryKey().defaultRandom(),
  taskId: uuid('task_id').references(() => taskSchema.id),
  userId: uuid('user_id').references(() => userSchema.id),
  completedAt: timestamp('completed_at').defaultNow()
})

export const tasksSchemaTypes = generateSchemaTypes(taskSchema)
export const taskProgressSchemaTypes = generateSchemaTypes(taskProgressSchema)