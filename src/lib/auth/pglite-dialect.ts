import type { PGlite } from "@electric-sql/pglite";
import {
  PostgresAdapter,
  PostgresIntrospector,
  PostgresQueryCompiler,
  type DatabaseConnection,
  type Driver,
  type QueryResult,
  type TransactionSettings,
} from "kysely";
import type { CompiledQuery, Dialect, Kysely } from "kysely";
import { getPglite } from "../db";

class PgliteConnection implements DatabaseConnection {
  constructor(private readonly db: PGlite) {}

  async executeQuery<R>(compiledQuery: CompiledQuery): Promise<QueryResult<R>> {
    const result = await this.db.query<R>(compiledQuery.sql, [...compiledQuery.parameters] as any[]);
    return { rows: result.rows };
  }

  async *streamQuery<R>(compiledQuery: CompiledQuery): AsyncIterableIterator<QueryResult<R>> {
    yield await this.executeQuery<R>(compiledQuery);
  }
}

class PgliteDriver implements Driver {
  private connection?: PgliteConnection;

  async init(): Promise<void> {
    this.connection = new PgliteConnection(await getPglite());
  }

  async acquireConnection(): Promise<PgliteConnection> {
    if (!this.connection) await this.init();
    return this.connection!;
  }

  async beginTransaction(connection: PgliteConnection, _settings: TransactionSettings): Promise<void> {
    await connection.executeQuery({ sql: "begin", parameters: [], query: {}, queryId: "begin" } as any);
  }

  async commitTransaction(connection: PgliteConnection): Promise<void> {
    await connection.executeQuery({ sql: "commit", parameters: [], query: {}, queryId: "commit" } as any);
  }

  async rollbackTransaction(connection: PgliteConnection): Promise<void> {
    await connection.executeQuery({ sql: "rollback", parameters: [], query: {}, queryId: "rollback" } as any);
  }

  async releaseConnection(): Promise<void> {}
  async destroy(): Promise<void> {}
}

export function pgliteDialect(): Dialect {
  return {
    createAdapter: () => new PostgresAdapter(),
    createDriver: () => new PgliteDriver(),
    createIntrospector: (db: Kysely<unknown>) => new PostgresIntrospector(db),
    createQueryCompiler: () => new PostgresQueryCompiler(),
  };
}
