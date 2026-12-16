import postgres from "postgres";

let client: ReturnType<typeof postgres> | undefined;

export function newsletterDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Newsletter database is not configured.");
  }

  client ??= postgres(connectionString, {
    max: 1,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false,
  });

  return client;
}
