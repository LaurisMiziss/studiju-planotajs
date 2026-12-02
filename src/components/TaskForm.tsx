import { useState } from "react";
import DatePicker from "./DataPicker";

import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Switch,
} from "react-native";

type FormValues = {
  title: string;
  dueDate: string | null;
  isDone: boolean;
};

type Props = {
  initialTitle?: string;
  initialDueDate?: string | null;
  initialIsDone?: boolean;
  showStatus?: boolean;
  submitLabel: string;
  onSubmit: (values: FormValues) => void;
};

export default function TaskForm({
  initialTitle = "",
  initialDueDate = null,
  initialIsDone = false,
  showStatus = false,
  submitLabel,
  onSubmit,
}: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [dueDate, setDueDate] = useState(initialDueDate || "");
  const [isDone, setIsDone] = useState(initialIsDone);
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!title.trim()) {
      setError("Lūdzu, ievadi uzdevuma nosaukumu!");
      return;
    }

    const date = dueDate.trim();

    if (date) {
      const parsedDate = new Date(date + "T00:00:00Z");

      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== date
      ) {
        setError("Ievadi derīgu datumu formātā YYYY-MM-DD.");
        return;
      }
    }

    try {
      onSubmit({
        title: title.trim(),
        dueDate: date || null,
        isDone,
      });

      setError("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Neizdevās saglabāt uzdevumu."
      );
    }
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Uzdevuma nosaukums *</Text>

      <TextInput
        style={styles.input}
        value={title}
        placeholder="Piemēram, React projekts"
        placeholderTextColor="#94A3B8"
        onChangeText={setTitle}
      />


        <Text style={styles.label}>Izpildes termiņš</Text>

        <DatePicker
            value={dueDate}
            onChange={setDueDate}
        />

      {showStatus && (
        <View style={styles.statusRow}>
          <Text style={styles.label}>Uzdevums izpildīts</Text>

          <Switch
            value={isDone}
            onValueChange={setIsDone}
            trackColor={{ true: "#86EFAC" }}
            thumbColor={isDone ? "#16A34A" : "#CBD5E1"}
          />
        </View>
      )}

      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>{submitLabel}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F1F5F9",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#334155",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 20,
    color: "#1E293B",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  error: {
    color: "#DC2626",
    marginBottom: 15,
  },
});