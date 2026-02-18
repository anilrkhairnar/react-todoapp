export default async function backfillV2(database) {
  await database.write(async () => {
    const todos = await database.get("todos").query().fetch();

    for (const todo of todos) {
      await todo.update((t) => {
        if (!t.updatedAt) {
          t.updatedAt = t.createdAt;
        }

        if (t.notes == null) {
          t.notes = "";
        }
      });
    }
  });
}
