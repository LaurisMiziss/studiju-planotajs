import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { Task } from "../types/Task";
import { isTaskOverdue } from "../utils/dateUtils";

type Props = {
  task: Task;
  onToggle: () => void;
  onEdit: () => void;
};

export default function TaskItem({
  task,
  onToggle,
  onEdit,
}: Props) {
  const overdue = isTaskOverdue(
    task.dueDate,
    task.isDone
  );

  return (
    <View
      style={[
        styles.card,
        overdue && styles.overdueCard,
      ]}
    >
      <Text
        style={[
          styles.title,
          task.isDone && styles.completedTitle,
        ]}
      >
        {task.title}
      </Text>

      <Text
        style={[
          styles.date,
          overdue && styles.overdueDate,
        ]}
      >
        Termiņš: {task.dueDate || "Nav norādīts"}
      </Text>

      {overdue && (
        <Text style={styles.overdueWarning}>
          ⚠ Uzdevuma termiņš ir nokavēts!
        </Text>
      )}

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={onToggle}
          style={[
            styles.status,
            {
              backgroundColor: task.isDone
                ? "#DCFCE7"
                : overdue
                  ? "#FECACA"
                  : "#FEF3C7",
            },
          ]}
        >
          <Text
            style={{
              color: task.isDone
                ? "#166534"
                : overdue
                  ? "#B91C1C"
                  : "#92400E",
              fontWeight: "600",
            }}
          >
            {task.isDone
              ? "✓ Izpildīts"
              : overdue
                ? "⚠ Nokavēts"
                : "○ Neizpildīts"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.editButton}
          onPress={onEdit}
        >
          <Text style={styles.editText}>
            Rediģēt
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  overdueCard: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FCA5A5",
    borderLeftWidth: 4,
    borderLeftColor: "#DC2626",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#64748B",
  },
  date: {
    marginTop: 6,
    marginBottom: 12,
    color: "#64748B",
  },
  overdueDate: {
    color: "#B91C1C",
    fontWeight: "600",
  },
  overdueWarning: {
    color: "#DC2626",
    fontSize: 13,
    marginBottom: 12,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  status: {
    padding: 10,
    borderRadius: 8,
  },
  editButton: {
    backgroundColor: "#DBEAFE",
    padding: 10,
    borderRadius: 8,
  },
  editText: {
    color: "#1D4ED8",
    fontWeight: "600",
  },
});