import { Database } from "@nozbe/watermelondb";
import SQLiteAdapter from "@nozbe/watermelondb/adapters/sqlite";

import { migrations } from "@/src/database/migrations";
import Profiles from "@/src/database/models/Profiles";
import Todo from "@/src/database/models/Todo";
import { schema } from "@/src/database/schema";

// import { runBackfills } from "@/src/database/backfill";

const adapter = new SQLiteAdapter({
  schema,
  migrations,
  dbName: "todoappdb",
  jsi: false,
  onSetUpError: (error) => {
    console.error("Database setup error:", error);
  },
});

const database = new Database({
  adapter,
  modelClasses: [Todo, Profiles],
});

// runBackfills(database, schema.version).catch(console.error);

export default database;

export const todosCollection = database.get("todos");
export const profilesCollection = database.get("profiles");
