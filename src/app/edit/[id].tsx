import { useState } from "react";
import {
  useLocalSearchParams,
  useRouter,
} from "expo-router";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { useTasks } from "../../context/TaskContext";
import TaskForm from "../../components/TaskForm";

export default function EditTaskScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { tasks, updateTask, deleteTask, loading } = useTasks();

  const [confirmDelete, setConfirmDelete] = useState(false);

  const task = tasks.find((item) => item.id === id);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Uzdevums nav atrasts.</Text>

        <TouchableOpacity onPress={() => router.replace("/")}>
          <Text style={styles.link}>Atgriezties sākumlapā</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    deleteTask(id);
    router.replace("/");
  }

  return (
    <View style={styles.container}>
      <TaskForm
        key={task.id}
        initialTitle={task.title}
        initialDueDate={task.dueDate}
        initialIsDone={task.isDone}
        showStatus={true}
        submitLabel="Saglabāt izmaiņas"
        onSubmit={(values) => {
          updateTask({
            ...task,
            ...values,
          });

          router.replace("/");
        }}
      />

      <View style={styles.deleteContainer}>
        {confirmDelete && (
          <Text style={styles.warning}>
            Vai tiešām vēlies dzēst šo uzdevumu?
          </Text>
        )}

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
        >
          <Text style={styles.deleteText}>
            {confirmDelete
              ? "Apstiprināt dzēšanu"
              : "Dzēst uzdevumu"}
          </Text>
        </TouchableOpacity>

        {confirmDelete && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setConfirmDelete(false)}
          >
            <Text style={styles.cancelText}>Atcelt</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  message: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
    color: "#475569",
  },
  link: {
    textAlign: "center",
    color: "#2563EB",
    marginTop: 15,
  },
  deleteContainer: {
    padding: 20,
  },
  deleteButton: {
    backgroundColor: "#FEE2E2",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  deleteText: {
    color: "#B91C1C",
    fontSize: 16,
    fontWeight: "bold",
  },
  warning: {
    color: "#B91C1C",
    marginBottom: 12,
    textAlign: "center",
  },
  cancelButton: {
    padding: 15,
    alignItems: "center",
  },
  cancelText: {
    color: "#475569",
    fontSize: 16,
  },
});