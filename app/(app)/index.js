import AddTaskInput from "@/src/components/AddTaskInput";
import EmptyState from "@/src/components/EmptyState";
import TaskDetailSheet from "@/src/components/TaskDetailSheet";
import TaskItem from "@/src/components/TaskItem";
import { Colors } from "@/src/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { MenuProvider } from "react-native-popup-menu";
import { SafeAreaView } from "react-native-safe-area-context";

// hooks import
import { useTasksByCompletion, useTodos, useTodosActions } from "@/src/hooks";

// MOCK DATA - Replace with WatermelonDB queries
const MOCK_TASKS = [
  {
    id: "1",
    title: "Buy groceries",
    notes: "Milk, eggs, bread",
    isCompleted: false,
    dueDate: new Date(),
  },
  {
    id: "2",
    title: "Finish project proposal",
    notes: "",
    isCompleted: false,
    dueDate: new Date(Date.now() + 86400000), // Tomorrow
  },
  {
    id: "3",
    title: "Call dentist",
    notes: "",
    isCompleted: true,
    dueDate: null,
  },
  {
    id: "4",
    title: "Review pull requests",
    notes: "Check PRs from team members",
    isCompleted: false,
    dueDate: null,
  },
];

export default function TasksScreen() {
  const [showCompleted, setShowCompleted] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);

  // Use custom hook to fetch todos from WatermelonDB
  const { todos } = useTodos();
  const { incompleteTasks, completedTasks } = useTasksByCompletion();
  const { toggle, create, remove, update } = useTodosActions();

  // TODO: Replace with WatermelonDB operations
  const handleAddTask = (title) => {
    create(title);
  };

  const handleToggleTask = (task) => {
    toggle(task);
  };

  const handleDeleteTask = (task) => {
    remove(task);
  };

  const handleSaveTask = (task, updates) => {
    const { title, dueDate } = updates;
    update(task, { title, dueDate });
  };

  // Filter tasks
  // const incompleteTasks = todos.filter((t) => !t.isCompleted);
  // const completedTasks = todos.filter((t) => t.isCompleted);
  const displayedIncompleteTasks = incompleteTasks;
  const displayedCompletedTasks = showCompleted ? completedTasks : [];

  return (
    <MenuProvider>
      <SafeAreaView edges={"top"} style={{ flex: 1 }}>
        <View style={styles.container}>
          <StatusBar
            barStyle="dark-content"
            backgroundColor={Colors.background}
          />
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>My Tasks</Text>
              <Text style={styles.headerSubtitle}>
                {incompleteTasks.length}
                {incompleteTasks.length === 1 ? " task" : " tasks"}
              </Text>
            </View>
            <View style={styles.headerActions}>
              <TouchableOpacity
                onPress={() => setShowCompleted(!showCompleted)}
                style={styles.iconButton}
              >
                <Ionicons
                  name={showCompleted ? "eye-outline" : "eye-off-outline"}
                  size={24}
                  color={Colors.textSecondary}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons
                  name="ellipsis-vertical"
                  size={24}
                  color={Colors.textSecondary}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Add Task Input */}
          <AddTaskInput onAdd={handleAddTask} />

          {/* Task List */}
          <FlatList
            data={[...displayedIncompleteTasks, ...displayedCompletedTasks]}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            extraData={todos.length}
            ListEmptyComponent={
              <EmptyState
                title="No tasks yet"
                subtitle="Add a task to get started"
              />
            }
            renderItem={({ item, index }) => {
              const isFirstCompleted =
                index === incompleteTasks.length &&
                completedTasks.length > 0 &&
                showCompleted;

              return (
                <>
                  {isFirstCompleted && (
                    <View style={styles.completedHeader}>
                      <Text style={styles.completedHeaderText}>
                        Completed ({completedTasks.length})
                      </Text>
                    </View>
                  )}
                  <TaskItem
                    key={item.id}
                    task={item}
                    onToggle={() => handleToggleTask(item)}
                    onPress={() => setSelectedTask(item)}
                    onDelete={() => handleDeleteTask(item)}
                  />
                </>
              );
            }}
          />

          {/* Task Detail Bottom Sheet */}
          {selectedTask && (
            <TaskDetailSheet
              task={selectedTask}
              onClose={() => setSelectedTask(null)}
              onSave={(updates) => {
                handleSaveTask(selectedTask, updates);
                setSelectedTask(null);
              }}
              onDelete={() => {
                handleDeleteTask(selectedTask);
                setSelectedTask(null);
              }}
            />
          )}
        </View>
      </SafeAreaView>
    </MenuProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    padding: 8,
  },
  listContent: {
    flexGrow: 1,
  },
  completedHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  completedHeaderText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
  },
});
