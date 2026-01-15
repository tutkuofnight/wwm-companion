import { createInsertSchema, createSelectSchema, createUpdateSchema } from 'drizzle-zod'
import type { PgTable } from 'drizzle-orm/pg-core'
import { z } from 'zod'

export default function generateSchemaTypes<T extends PgTable>(schema: T) {
  const select = createSelectSchema(schema)
  const insert = createInsertSchema(schema)
  const update = createUpdateSchema(schema)
  
  return {
    select,
    insert,
    update,
    types: {} as {
      selet: z.infer<typeof select>,
      insert: z.infer<typeof insert>,
      update: z.infer<typeof update>
    }
  } as const
}