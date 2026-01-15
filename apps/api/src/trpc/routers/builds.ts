import { router, publicProcedure } from "../init";
import { buildSchema, buildSchemaTypes } from "@/schemas";
import { db } from "@/db";
import type { TRPCResponse } from 'src/types'

export const buildsRouter = router({
  fetchAll: publicProcedure.query(async () => {
    const builds = await db.select().from(buildSchema);
    return builds;
  }),
  save: publicProcedure.input(buildSchemaTypes.insert).mutation(async ({ input }) => {
    try {
      await db.insert(buildSchema).values(input)
      return {
        status: 200,
        message: "Build Saved Successfully!"
      } satisfies TRPCResponse
    } catch (error) {
      return {
        status: 400,
        error
      } satisfies TRPCResponse
    }
  }),
  get: publicProcedure.input(buildSchemaTypes.select).query(async ({ input }) => {
    const builds = await db.select().from(buildSchema)
    const findedBuild = builds.find(b => b.name.includes(input.id))
    return findedBuild
  })
});
