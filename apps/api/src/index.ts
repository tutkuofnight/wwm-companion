import { Hono } from "hono"
import { trpcServer } from "@hono/trpc-server"
import { appRouter } from "./trpc/routers"

const app = new Hono().basePath("/api")

app.use("/trpc/*", trpcServer({
  router: appRouter
}))

app.get("/healthcheck", (c) => c.json({ message: "Server is running Correctly!", status: 200 }))

export default app
