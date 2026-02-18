import { todosCollection } from "@/src/database";
import { Q } from "@nozbe/watermelondb";
import { useEffect, useState } from "react";

export const useTodos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    // Observe ALL tasks - this is the key!
    const subscription = todosCollection
      .query(Q.sortBy("created_at", Q.desc))
      .observeWithColumns(["is_completed", "title"]) // ✅ This makes the ENTIRE list reactive
      .subscribe({
        next: (todos) => {
          setTodos(todos);
        },
        error: (error) => {
          console.error("Error observing todos:", error);
        },
      });

    return () => subscription.unsubscribe();
  }, []);

  return { todos };
};

// Separate hooks for filtered tasks
// export const useIncompleteTasks = () => {
//   const [tasks, setTodos] = useState([]);

//   useEffect(() => {
//     const subscription = todoCollection
//       .query(Q.where("is_completed", false), Q.sortBy("position", Q.asc))
//       .observe()
//       .subscribe(setTodos);

//     return () => subscription.unsubscribe();
//   }, []);

//   return tasks;
// }

// export const useCompletedTasks = () => {
//   const [tasks, setTodos] = useState([]);

//   useEffect(() => {
//     const subscription = todoCollection
//       .query(Q.where("is_completed", true), Q.sortBy("completed_at", Q.desc))
//       .observe()
//       .subscribe(setTodos);

//     return () => subscription.unsubscribe();
//   }, []);

//   return tasks;
// }

// // Combined hook (alternative approach)
export const useTasksByCompletion = () => {
  const [incompleteTasks, setIncompleteTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to both queries
    const incompleteSub = todosCollection
      .query(Q.where("is_completed", false), Q.sortBy("created_at", Q.desc))
      .observe()
      .subscribe(setIncompleteTasks);

    const completedSub = todosCollection
      .query(Q.where("is_completed", true), Q.sortBy("updated_at", Q.desc))
      .observe()
      .subscribe(setCompletedTasks);

    setLoading(false);

    // Cleanup both subscriptions
    return () => {
      incompleteSub.unsubscribe();
      completedSub.unsubscribe();
    };
  }, []);

  return { incompleteTasks, completedTasks, loading };
};
