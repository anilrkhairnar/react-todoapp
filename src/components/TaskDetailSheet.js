import { Colors } from "@/src/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";

import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { SafeAreaView } from "react-native-safe-area-context";

const SCREEN_HEIGHT = Dimensions.get("window").height;

export default function TaskDetailSheet({ task, onClose, onSave, onDelete }) {
  const [title, setTitle] = useState(task?.title || "");
  const [notes, setNotes] = useState(task?.notes || "");
  const [dueDate, setDueDate] = useState(task?.dueDate || null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    onSave({ title, notes, dueDate });
    onClose();
  };

  const translateY = useSharedValue(SCREEN_HEIGHT);

  // 4. Update the style to use the shared value
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  useEffect(() => {
    translateY.value = withTiming(0, {
      duration: 300, // ms
    });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Pressable onPress={onClose} style={styles.blurContainer}></Pressable>
        <KeyboardAvoidingView style={{ flex: 1 }}>
          <Animated.View
            onClose={onClose}
            style={[styles.modal, animatedStyle]}
            pointerEvents="auto"
          >
            <View style={styles.header}>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={24} color={Colors.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Task Details</Text>
              <TouchableOpacity onPress={handleSave}>
                <Text style={styles.saveButton}>Save</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              keyboardShouldPersistTaps="handled"
              onStartShouldSetResponderCapture={() => false}
              contentContainerStyle={{ paddingBottom: 0 }}
            >
              <View style={[styles.content]}>
                {/* Title */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Ionicons
                      name="checkbox-outline"
                      size={20}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.sectionTitle}>Task</Text>
                  </View>
                  <TextInput
                    style={styles.titleInput}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Enter task title"
                    placeholderTextColor={Colors.textTertiary}
                    multiline
                    // autoFocus
                  />
                </View>

                {/* Notes */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Ionicons
                      name="document-text-outline"
                      size={20}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.sectionTitle}>Details</Text>
                  </View>
                  <TextInput
                    style={styles.notesInput}
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="Add details"
                    placeholderTextColor={Colors.textTertiary}
                    multiline
                  />
                </View>

                {/* Due Date */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Ionicons
                      name="calendar-outline"
                      size={20}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.sectionTitle}>Due Date</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.dateButton}
                    onPress={() => setShowDatePicker(true)}
                  >
                    <Text style={styles.dateText}>
                      {dueDate
                        ? new Date(dueDate).toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })
                        : "Set due date"}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={Colors.textTertiary}
                    />
                  </TouchableOpacity>

                  {dueDate && (
                    <TouchableOpacity
                      style={styles.clearDateButton}
                      onPress={() => setDueDate(null)}
                    >
                      <Text style={styles.clearDateText}>Clear due date</Text>
                    </TouchableOpacity>
                  )}
                </View>

                {showDatePicker && (
                  <DateTimePicker
                    value={dueDate ? new Date(dueDate) : new Date()}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    onChange={(event, selectedDate) => {
                      setShowDatePicker(Platform.OS === "ios");
                      if (selectedDate) {
                        setDueDate(selectedDate);
                      }
                    }}
                  />
                )}

                {/* Subtasks Section (UI only) */}
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Ionicons
                      name="list-outline"
                      size={20}
                      color={Colors.textSecondary}
                    />
                    <Text style={styles.sectionTitle}>Subtasks</Text>
                  </View>
                  <TouchableOpacity style={styles.addSubtaskButton}>
                    <Ionicons
                      name="add-circle-outline"
                      size={20}
                      color={Colors.primary}
                    />
                    <Text style={styles.addSubtaskText}>Add subtask</Text>
                  </TouchableOpacity>
                </View>

                {/* Delete Button */}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={onDelete}
                >
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    color={Colors.error}
                  />
                  <Text style={styles.deleteText}>Delete task</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  blurContainer: {
    flex: 1,
  },
  modal: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,

    height: SCREEN_HEIGHT * 0.8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,

    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    borderWidth: 1,
    borderColor: Colors.divider,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.textPrimary,
  },
  saveButton: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: "500",
  },
  titleInput: {
    fontSize: 18,
    color: Colors.textPrimary,
    minHeight: 60,
  },
  notesInput: {
    fontSize: 16,
    color: Colors.textPrimary,
    minHeight: 100,
  },
  dateButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: Colors.surface,
    borderRadius: 8,
  },
  dateText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  clearDateButton: {
    marginTop: 12,
    padding: 8,
  },
  clearDateText: {
    fontSize: 14,
    color: Colors.primary,
  },
  addSubtaskButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
  },
  addSubtaskText: {
    fontSize: 16,
    color: Colors.primary,
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 16,
    marginTop: 24,
  },
  deleteText: {
    fontSize: 16,
    color: Colors.error,
  },
});
