import { Colors } from "@/src/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from "react-native-popup-menu";

const { width, height } = Dimensions.get("window");

export default function TaskItem({
  task,
  onToggle,
  onPress,
  onDelete,
  indent = 0,
}) {
  const isOverdue =
    task.dueDate && !task.isCompleted && new Date(task.dueDate) < new Date();

  return (
    <View style={[styles.container, { paddingLeft: 16 + indent * 32 }]}>
      {/* Checkbox */}
      <TouchableOpacity onPress={onToggle} style={styles.checkbox}>
        <Ionicons
          name={task.isCompleted ? "checkmark-circle" : "ellipse-outline"}
          size={24}
          color={task.isCompleted ? Colors.primary : Colors.textTertiary}
        />
      </TouchableOpacity>

      {/* Task Content */}
      <TouchableOpacity
        style={styles.content}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text
          style={[styles.title, task.isCompleted && styles.titleCompleted]}
          numberOfLines={2}
        >
          {task.title}
        </Text>

        {task.notes && !task.isCompleted && (
          <Text style={styles.notes} numberOfLines={1}>
            {task.notes}
          </Text>
        )}

        {task.dueDate && !task.isCompleted && (
          <View style={styles.dateContainer}>
            <Ionicons
              name="calendar-outline"
              size={12}
              color={isOverdue ? Colors.error : Colors.primary}
            />
            <Text style={[styles.dueDate, isOverdue && styles.overdue]}>
              {formatDate(task.dueDate)}
            </Text>
          </View>
        )}

        {task.subtasks && task.subtasks.length > 0 && (
          <Text style={styles.subtaskCount}>
            {task.subtasks.filter((s) => s.isCompleted).length}/
            {task.subtasks.length} completed
          </Text>
        )}
      </TouchableOpacity>

      {/* <PopupMenu
        trigger={
          <Ionicons
            name="ellipsis-vertical"
            size={20}
            color={Colors.textTertiary}
          />
        }
        items={[
          {
            label: "Delete",
            icon: "trash-outline",
            onPress: onDelete,
            destructive: true,
          },
        ]}
      /> */}

      <Menu placement="left">
        <MenuTrigger>
          <Ionicons
            name="ellipsis-vertical"
            size={20}
            color={Colors.textTertiary}
          />
        </MenuTrigger>
        <MenuOptions
          customStyles={{
            optionsContainer: styles.popupMenu,
            optionWrapper: styles.menuItem,
            optionText: styles.menuText,
          }}
        >
          <MenuOption onSelect={() => onDelete(task.id)}>
            <Ionicons name="trash-outline" size={18} color={Colors.error} />
            <Text style={[styles.menuText, { color: Colors.error }]}>
              Delete Task
            </Text>
          </MenuOption>
        </MenuOptions>
      </Menu>
    </View>
  );
}

function formatDate(date) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const dateObj = new Date(date);

  if (dateObj.toDateString() === today.toDateString()) {
    return "Today";
  } else if (dateObj.toDateString() === tomorrow.toDateString()) {
    return "Tomorrow";
  } else {
    return dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 16,
    paddingRight: 16,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    gap: 12,
  },
  checkbox: {
    paddingTop: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    color: Colors.completed,
  },
  notes: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 4,
  },
  dueDate: {
    fontSize: 13,
    color: Colors.primary,
  },
  overdue: {
    color: Colors.error,
    fontWeight: "500",
  },
  subtaskCount: {
    fontSize: 13,
    color: Colors.textTertiary,
    marginTop: 6,
  },
  deleteButton: {
    padding: 4,
    marginTop: 2,
  },
  popupMenu: {
    minWidth: 0,
    width: "auto",
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 8,
    elevation: 4, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 8,
    borderRadius: 12,
  },
  menuText: {
    fontSize: 14,
    fontWeight: "500",
  },

  modalOverlay: {
    height: height,
    width: width,
    position: "absolute",
    top: -height,
    left: 0,
    zIndex: 999,

    // flex: 1,
    backgroundColor: "red", // Clicking here closes the menu
    // justifyContent: "center", // Center it, or use absolute positioning
    // alignItems: "center",
  },
});
