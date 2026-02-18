import { schemaMigrations } from "@nozbe/watermelondb/Schema/migrations";

export const migrations = schemaMigrations({
  migrations: [],
});

// export const migrations = schemaMigrations({
//   migrations: [
//     {
//       toVersion: 2,
//       steps: [
//         {
//           type: "add_columns",
//           table: "todos",
//           columns: [
//             { name: "notes", type: "string", isOptional: true },
//             { name: "due_date", type: "string", isOptional: true },
//             { name: "updated_at", type: "number" },
//           ],
//         },
//       ],
//     },
//   ],
// });
