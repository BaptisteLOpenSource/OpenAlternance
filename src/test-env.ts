// Preloaded before every test file: bun shares one module cache across files,
// so api.ts/db.ts must see the test env whichever file imports them first.
const DB = process.env.TEST_DATABASE_URL ?? "sqlite://:memory:";
if (DB === process.env.DATABASE_URL) throw new Error("TEST_DATABASE_URL = DATABASE_URL: refuse de tester sur la prod");
process.env.DATABASE_URL = DB;
process.env.OPENALTERNANCE_PASSWORD = "mot-de-passe-de-test-ok";
