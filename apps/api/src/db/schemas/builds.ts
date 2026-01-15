import { pgTable, text, timestamp, uuid, integer, jsonb, boolean } from 'drizzle-orm/pg-core'
import generateSchemaTypes from 'src/lib/generate-schema-types'

import { userSchema } from './user'

export const buildSchema = pgTable('builds', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  authorId: uuid('author_id').references(() => userSchema.id),
  isPublic: boolean('is_public').default(false),
  primaryWeapon: integer('primary_weapon').notNull(),
  secondaryWeapon: integer('secondary_weapon').notNull(),
  martialArts: jsonb().$type<string[]>(),
  innerWays: jsonb().$type<string[]>(),
  voteCount: integer('vote_count').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updatet_at').defaultNow()
})

export const buildSchemaTypes = generateSchemaTypes(buildSchema)