import { pgTable, uuid, text, integer, boolean, jsonb } from 'drizzle-orm/pg-core';
import { userSchema } from './user'

import generateSchemaTypes from 'src/lib/generate-schema-types';

export const comboSchema = pgTable('combos', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description'),
  authorId: uuid('author_id').references(() => userSchema.id),
  chain: jsonb().$type<{
    skillName: string,
    icon: string,
    skillType: "inner_way" | "martial_art",
    orger: number
  }>(),
  isPublic: boolean('is_public').default(false),
  voteCount: integer('vote_count').default(0)
})

export const comboSchemaTypes = generateSchemaTypes(comboSchema)