import { appSchema, tableSchema } from "@nozbe/watermelondb";

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: "todos",
      columns: [
        { name: "title", type: "string" },
        { name: "notes", type: "string", isOptional: true },
        { name: "is_completed", type: "boolean" },
        { name: "due_date", type: "number", isOptional: true },

        { name: "created_at", type: "number" },
        { name: "updated_at", type: "number" },
      ],
    }),
    tableSchema({
      name: "profiles",
      columns: [
        { name: "user_id", type: "string", isIndexed: true },
        { name: "email", type: "string", isOptional: true },
        { name: "full_name", type: "string", isOptional: true },
        { name: "avatar_url", type: "string", isOptional: true },
        { name: "created_at", type: "number" },
        { name: "updated_at", type: "number" },
      ],
    }),
  ],
});
