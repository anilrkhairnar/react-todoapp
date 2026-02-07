import database from "@/src/database";
import { Q } from "@nozbe/watermelondb";
import { useEffect, useState } from "react";

export function useTodos() {
  const todosCollection = database.get("todos");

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
}

// Separate hooks for filtered tasks
// export function useIncompleteTasks() {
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

// export function useCompletedTasks() {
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
// export function useTasksByCompletion() {
//   const [incompleteTasks, setIncompleteTasks] = useState([]);
//   const [completedTasks, setCompletedTasks] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Subscribe to both queries
//     const incompleteSub = todoCollection
//       .query(Q.where("is_completed", false), Q.sortBy("position", Q.asc))
//       .observe()
//       .subscribe(setIncompleteTasks);

//     const completedSub = todoCollection
//       .query(Q.where("is_completed", true), Q.sortBy("completed_at", Q.desc))
//       .observe()
//       .subscribe(setCompletedTasks);

//     setLoading(false);

//     // Cleanup both subscriptions
//     return () => {
//       incompleteSub.unsubscribe();
//       completedSub.unsubscribe();
//     };
//   }, []);

//   return { incompleteTasks, completedTasks, loading };
// }
