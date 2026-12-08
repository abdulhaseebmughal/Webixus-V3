// Server only: imported from route handlers and server actions, never from a client component.
import { MongoClient, type Db } from "mongodb";

/**
 * One MongoDB connection for the whole server (reused across requests and hot reloads).
 * MONGODB_URI and MONGODB_DB live in .env.local. Without them every save is skipped quietly, so the site still works.
 *
 * Collections
 * - growth_checks: finished Free Growth Checks (contact details, answers, the written growth check)
 * - walkthroughs: what visitors told the Auto Walkthrough and where it sent them
 */

const g = globalThis as unknown as { __mongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  g.__mongo ??= new MongoClient(uri, { serverSelectionTimeoutMS: 10_000, maxPoolSize: 5 }).connect().catch((e) => {
    g.__mongo = undefined;
    throw e;
  });
  const client = await g.__mongo;
  return client.db(process.env.MONGODB_DB || "webixus");
}

/** Saves one document; never throws, so a database problem can never break what the visitor is doing */
export async function save(collection: string, doc: Record<string, unknown>): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) return false;
    await db.collection(collection).insertOne({ ...doc, createdAt: new Date() });
    return true;
  } catch (e) {
    console.error(`[mongo] ${collection} save failed:`, (e as Error).message);
    return false;
  }
}
