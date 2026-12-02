import { useState } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { useRouter } from "expo-router";
import { useTasks } from "../context/TaskContext";
import TaskItem from "../components/TaskItem";

type Filter = "all" | "active" | "completed";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Visi" },
  { value: "active", label: "Aktīvie" },
  { value: "completed", label: "Izpildītie" },
];

export default function HomeScreen() {
  const router = useRouter();
  const { tasks, toggleTask, loading, error } = useTasks();

  const [filter, setFilter] = useState<Filter>("all");

  const completedTasks = tasks.filter(
    (task) => task.isDone
  ).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.isDone;
    }

    if (filter === "completed") {
      return task.isDone;
    }

    return true;
  });

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mani uzdevumi</Text>

      {/* Progresa sadaļa */}
      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>
          Studiju progress
        </Text>

        <Text style={styles.progressNumber}>
          {progress}%
        </Text>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%` },
            ]}
          />
        </View>

        <Text style={styles.subtitle}>
          Izpildīti {completedTasks} no {tasks.length} uzdevumiem
        </Text>
      </View>

      {/* Filtrēšanas pogas */}
      <View style={styles.filters}>
        {filters.map((item) => (
          <TouchableOpacity
            key={item.value}
            onPress={() => setFilter(item.value)}
            style={[
              styles.filterButton,
              filter === item.value && styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                filter === item.value &&
                  styles.activeFilterText,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {error && (
        <Text style={styles.error}>{error}</Text>
      )}

      {/* Uzdevumu saraksts */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => toggleTask(item.id)}
            onEdit={() =>
              router.push({
                pathname: "/edit/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>
              Nav uzdevumu
            </Text>

            <Text style={styles.subtitle}>
              {filter === "all"
                ? "Pievieno savu pirmo studiju uzdevumu!"
                : "Šajā kategorijā nav uzdevumu."}
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/add")}
      >
        <Text style={styles.buttonText}>
          + Jauns uzdevums
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F1F5F9",
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 16,
  },
  progressCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#64748B",
  },
  progressNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2563EB",
    marginVertical: 8,
  },
  progressTrack: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 5,
  },
  filters: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  filterButton: {
    flex: 1,
    backgroundColor: "#E2E8F0",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  activeFilter: {
    backgroundColor: "#2563EB",
  },
  filterText: {
    color: "#475569",
    fontWeight: "600",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  empty: {
    alignItems: "center",
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#475569",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  error: {
    color: "#DC2626",
    marginBottom: 12,
  },
});