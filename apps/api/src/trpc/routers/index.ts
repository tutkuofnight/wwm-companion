import { router } from '../init'
import { buildsRouter } from './builds'

export const appRouter = router({
  builds: buildsRouter
})

export type AppRouter = typeof appRouter
