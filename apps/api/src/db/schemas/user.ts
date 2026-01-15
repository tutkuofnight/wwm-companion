import { pgTable, text, uuid, timestamp, boolean, varchar, integer } from "drizzle-orm/pg-core";
import generateSchemaTypes from "src/lib/generate-schema-types";

export const userSchema = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  email: varchar('email', { length: 80 }).notNull().unique(),
  emailVerified: boolean().default(false),
  avatar: text('avatar'),
  role: text('role').default('user'), // user | admin
  title: text('title'),
  guildName: text('guild_name'),
  guildId: text('guild_id'),
  characterId: integer('character_id').unique(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const userSchemaTypes = generateSchemaTypes(userSchema)