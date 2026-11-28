import { inspect } from "node:util";
import mongoose from "mongoose";

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  retryAfter: number;
};

export class DatabaseUnavailableError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "DatabaseUnavailableError";
  }
}

const connectionErrorCodes = new Set([
  "ECONNREFUSED",
  "ECONNRESET",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ETIMEDOUT",
  "ESERVFAIL",
]);

/** Log server-side database details while ensuring credentials are never written. */
export function logDatabaseError(error: unknown, context: string): void {
  let details = inspect(error, {
    colors: false,
    depth: 6,
    maxArrayLength: 30,
    maxStringLength: 4000,
  });

  const uri = process.env.MONGODB_URI;
  if (uri) details = details.split(uri).join("[REDACTED_MONGODB_URI]");
  details = details.replace(
    /mongodb(?:\+srv)?:\/\/[^\s"'`]+/gi,
    "[REDACTED_MONGODB_URI]",
  );

  console.error(`[portfolio] MongoDB error while ${context}:\n${details}`);
}

export function isDatabaseUnavailableError(error: unknown): boolean {
  const pending = [error];
  const visited = new Set<unknown>();

  while (pending.length > 0) {
    const current = pending.pop();
    if (current instanceof DatabaseUnavailableError) return true;
    if (typeof current !== "object" || current === null || visited.has(current)) {
      continue;
    }

    visited.add(current);
    const candidate = current as {
      name?: unknown;
      code?: unknown;
      cause?: unknown;
      reason?: unknown;
      error?: unknown;
    };

    if (
      typeof candidate.name === "string" &&
      [
        "MongooseServerSelectionError",
        "MongoServerSelectionError",
        "MongoNetworkError",
        "MongoTopologyClosedError",
      ].includes(candidate.name)
    ) {
      return true;
    }
    if (
      typeof candidate.code === "string" &&
      connectionErrorCodes.has(candidate.code)
    ) {
      return true;
    }

    pending.push(candidate.cause, candidate.reason, candidate.error);
  }

  return false;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cache = (globalThis.mongooseCache ??= {
  connection: null,
  promise: null,
  retryAfter: 0,
});

export async function connectToDatabase() {
  if (cache.connection) {
    if (cache.connection.connection.readyState === 1) return cache.connection;
    cache.connection = null;
    cache.promise = null;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error(
      "[portfolio] MongoDB connection failed: MONGODB_URI is not configured in this deployment.",
    );
    throw new DatabaseUnavailableError("MONGODB_URI is not configured.");
  }

  if (Date.now() < cache.retryAfter) {
    throw new DatabaseUnavailableError("MongoDB is temporarily unavailable.");
  }

  if (!cache.promise) {
    const options = process.env.MONGODB_DB
      ? {
          dbName: process.env.MONGODB_DB,
          serverSelectionTimeoutMS: 10000,
        }
      : { serverSelectionTimeoutMS: 10000 };
    cache.promise = mongoose
      .connect(uri, options)
      .then((connection) => {
        cache.retryAfter = 0;
        return connection;
      })
      .catch((error: unknown) => {
        logDatabaseError(error, "connecting to MongoDB");
        cache.promise = null;
        cache.connection = null;
        cache.retryAfter = Date.now() + 30000;
        throw new DatabaseUnavailableError("MongoDB connection failed.", {
          cause: error,
        });
      });
  }

  cache.connection = await cache.promise;
  return cache.connection;
}
