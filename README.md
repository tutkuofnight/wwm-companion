# Where Winds Meet Game Community & Guide Project

### Tech-Stack
- Bun ~ Runtime, Package Manager and Monorepo
- React ~ React Router
- Shadcn/ui ~ TailwindCSS
- Hono
- Drizzle ORM ~ PostgreSQL ~ Zod
- tRPC

### Project Setup

1. Install dependencies:

```bash
bun install
```

2. Create **.env** file in project root

```
DATABASE_URL=your-postgresql-database-url
```

3. And run:

```
bun run db:generate
```

4. Start the project on localhost:3000

```bash
bun dev
```

This project was created using `bun init` in bun v1.3.5. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
