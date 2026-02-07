import { useCallback } from "react";

import { useDatabase } from "@nozbe/watermelondb/react";

export const useTodosActions = () => {
  const database = useDatabase();

  const create = useCallback(
    (title, dueDate = null) => {
      if (!title || !title.trim()) {
        throw new Error("Todo title is required");
      }

      return database.write(async () =>
        database.get("todos").create((todo) => {
          todo.title = title.trim();
          todo.isCompleted = false;
          todo.createdAt = Date.now();
        }),
      );
    },
    [database],
  );

  const toggle = useCallback(
    (todo) => {
      if (!todo) {
        throw new Error("Todo todo is required");
      }

      return database.write(async () =>
        todo.update((todoItem) => {
          todoItem.isCompleted = !todoItem.isCompleted;
          // todoItem.updatedAt = Date.now();
        }),
      );
    },
    [database],
  );

  const update = useCallback(
    (todo, { title, dueDate }) => {
      if (!todo) {
        throw new Error("Todo is required");
      }

      return database.write(async () => {
        await todo.update((todoItem) => {
          if (title !== undefined) {
            todoItem.title = title.trim();
          }
          if (dueDate !== undefined) {
            todoItem.dueDate = dueDate;
          }

          // todoItem.updatedAt = Date.now();
        });
      });
    },
    [database],
  );

  const remove = useCallback(
    (todo) => {
      if (!todo) {
        throw new Error("Todo is required");
      }

      return database.write(async () => {
        await todo.markAsDeleted();
      });
    },
    [database],
  );

  const removePermanently = useCallback(
    (todo) => {
      if (!todo) {
        throw new Error("Todo is required");
      }

      return database.write(async () => {
        await todo.destroyPermanently();
      });
    },
    [database],
  );

  return {
    create,
    toggle,
    update,
    remove,
    removePermanently,
  };
};
