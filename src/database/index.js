import { Database } from "@nozbe/watermelondb";
import SQLiteAdapter from "@nozbe/watermelondb/adapters/sqlite";

import { migrations } from "@/src/database/migrations";
import Todo from "@/src/database/models/Todo";
import { schema } from "@/src/database/schema";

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
  modelClasses: [Todo],
});

export default database;
