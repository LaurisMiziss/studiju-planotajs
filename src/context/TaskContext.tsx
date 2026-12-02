import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import { Task } from "../types/Task";
import { loadTasks, saveTasks } from "../services/taskStorage";

type TaskContextType = {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (title: string, dueDate: string | null) => void;
  toggleTask: (id: string) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [storageReady, setStorageReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Nolasa datus, palaižot lietotni
  useEffect(() => {
    loadTasks()
      .then((data) => {
        setTasks(data);
        setStorageReady(true);
      })
      .catch(() => {
        setError("Neizdevās ielādēt uzdevumus.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Saglabā datus pēc uzdevumu izmaiņām
  useEffect(() => {
    if (!storageReady) return;

    saveTasks(tasks)
      .then(() => setError(null))
      .catch(() => {
        setError("Neizdevās saglabāt uzdevumus.");
      });
  }, [tasks, storageReady]);

  // Pievieno jaunu uzdevumu
  function addTask(title: string, dueDate: string | null) {
    if (!storageReady) {
      throw new Error("Datu glabātuve nav pieejama.");
    }

    if (!title.trim()) {
      throw new Error("Uzdevuma nosaukums ir obligāts.");
    }

    const newTask: Task = {
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      title: title.trim(),
      dueDate,
      isDone: false,
    };

    setTasks((previous) => [...previous, newTask]);
  }

  // Maina uzdevuma izpildes statusu
  function toggleTask(id: string) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, isDone: !task.isDone }
          : task
      )
    );
  }

  // Atjaunina uzdevuma informāciju
  function updateTask(updatedTask: Task) {
    if (!updatedTask.title.trim()) {
      throw new Error("Uzdevuma nosaukums ir obligāts.");
    }

    setTasks((previous) =>
      previous.map((task) =>
        task.id === updatedTask.id
          ? { ...updatedTask, title: updatedTask.title.trim() }
          : task
      )
    );
  }

  // Dzēš uzdevumu
  function deleteTask(id: string) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        addTask,
        toggleTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks jāizmanto TaskProvider ietvaros.");
  }

  return context;
}